import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    useDisclosure,
} from "@heroui/react";
import { useChat } from '@/hooks/useChat';
import { parseSSEData } from "@/utils";
import { useUser } from '@/stores';
import { Img } from '@/components/common';
import { debounce } from "lodash";
import useKeyboardOffset from '@/hooks/useKeyboardOffset';
import KeyboardInputBar from "./KeyboardInputBar";
export type ChildRefRobot = {
    myOnOpenChange: () => void;
    myOnClose: () => void
};
type Props = {
    previousPageRobotChat: () => void
};
const RobotChat = forwardRef<ChildRefRobot, Props>(({ previousPageRobotChat }, ref) => {
    const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
    const { answer, sendMessage } = useChat();
    const [question, setQuestion] = useState("")
    const bottomRef = useRef<HTMLDivElement>(null);
    const { userInfo } = useUser();
    const keyboardOffset = useKeyboardOffset();
    const [chatList, setChatList] = useState<any>([]);
    const [hovered, setHovered] = useState(false);
    const [feijIcon, setFeijIcon] = useState("/robot/feij.svg");
    const [emailIcon, setEmailIcon] = useState("/robot/email.svg");
    const [frequency, setFrequency] = useState<string>("");
    const appInfo = localStorage.getItem('getAppInfoData') ? JSON.parse(localStorage.getItem('getAppInfoData') || '{}') : {};
    const isSendingRef = useRef(false);
    useImperativeHandle(ref, () => ({
        myOnOpenChange() {
            onOpen();
        },
        myOnClose() {
            onClose();
        }
    }));

   
    const _handleSend = async (inputQuestion?: string) => {
        if(frequency)  return;
         let q: string | undefined;
        if (typeof inputQuestion === 'string' && inputQuestion.trim()) {
            q = inputQuestion.trim();
        } else if (typeof question === 'string' && question.trim()) {
            q = question.trim();
        }
        if (!q) {
            isSendingRef.current = false; 
            return;
        }
        setChatList(prev => [
            ...prev,
            {
                question: q,
                answer: null,
                isUser: true
            }
        ]);
        setQuestion("");
        try {
            const res:any = await sendMessage(q);
            const data = parseSSEData(res);
            setChatList(prev => {
                const newList = [...prev];
                newList[newList.length - 1].answer = data;
                return newList;
            });
        } catch (error) {
            const errorMsg = typeof error === 'string' ? error : 'Request failed';
            const finalText = errorMsg.replace(/^.*?\/api\/.*?\s/, ''); 
            // setChatList(prev => {
            //     const newList = [...prev];
            //     newList[newList.length - 1].answer = `${finalText || 'Something went wrong.'}`;
            //     return newList;
            // });
            setFrequency(finalText) 
        } finally {
           isSendingRef.current = false; 
        }
    };

 const handleSend = useMemo(() => {
  return debounce((inputQuestion?: string) => {
    if (isSendingRef.current) return;
    isSendingRef.current = true;
    _handleSend(inputQuestion);
  }, 800, { leading: true, trailing: false });
}, [_handleSend]);

    const askQuestionFn = (question: string) => {
          setQuestion(question);
          handleSend(question);
    }
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatList]);
    
    return (
        <div>
            <Drawer
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                size={"lg"}
                placement="left"
                backdrop="transparent"
                className="
                !p-0 bg-[#0E0E12] absolute top-1/2 -translate-y-1/2 
                  lg:w-[370px]   lg:left-[40px] rounded-xl border 
                 border-[#2A2A2E]   left-[0px] h-[82vh] "
                hideCloseButton={true}
            >
                <DrawerContent>
                    {(onClose) => (
                        <>
                            <style>{`
                                @keyframes gentleBounce {
                                0%, 100% {
                                    transform: translateY(3px);
                                }
                                50% {
                                    transform: translateY(-3px);
                                }
                                }
                                .gentle-bounce {
                                   animation: gentleBounce 1.4s infinite;
                                }
                            `}</style>
                            <DrawerHeader className="flex flex-col !gap-0 text-[20px] !py-[0] !px-0 mt-[14px]"    >
                                <div className="flex justify-between items-center border-b border-white/10  pt-[2px] pb-[14px]">
                                    <div className="flex  items-center">
                                        <div className="ml-[20px]" onClick={previousPageRobotChat}><img src="/robot/frame.svg" alt="" className="w-[16px] h-[16px]" /></div>
                                        <div className="ml-3"><img src="/robot/mask.png" alt="" className="w-[48px] h-[48px]" /></div>
                                        <div className="ml-3">
                                            <div className="text-[14px] font-[600] text-[#fff]">NebAI</div>
                                            <div className="text-[12px] text-white/60">Ask me anything</div>
                                        </div>
                                    </div>
                                    <div className="mr-[20px] cursor-pointer" onClick={onClose}>
                                        <img src="/robot/close.svg" alt="" />
                                    </div>
                                </div>
                            </DrawerHeader>
                            <DrawerBody className="!py-0 !px-0 relative">
                                <div className="mt-[30px] px-[20px] flex items-start justify-left ">
                                    <div className="bg-[#121217]   rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center shrink-0">
                                        <img
                                            src="/robot/mask.png"
                                            alt="avatar"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className=" bg-[#39393E] leading-7 ml-[20px] px-[10px] rounded-tl-none py-[10px] rounded-[20px]  text-white/80 text-[14px] leading-[1.4] max-w-[85%]">
                                        {appInfo?.prologue  ? appInfo?.prologue : "Welcome to Nebulai. I’m NebAI, here to help you explore Nebulai."}
                                    </div>
                                </div>

                              <div className="px-[20px] flex items-start justify-left ">
                                    <div className="   rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center shrink-0">
                                       
                                    </div>
                                    <div onClick={()=>{
                                        askQuestionFn("What is Open Compute?")
                                    }} className=" bg-[rgba(39,230,255,0.06)] hover:bg-[rgba(39,230,255,0.16)] rounded-tr-[0px] w-full  flex items-center  cursor-pointer bg-opacity-70   leading-7 ml-[20px] px-[8px] py-[10px] rounded-[20px]  text-[#27E6FF] text-[13px] leading-[1.4] max-w-[85%]">
                                          <img src="/robot/query2.png" alt=""  className="w-[24px] h-[24px] mr-[5px]"/> What is Open Compute?
                                    </div>
                                </div>
                                 <div className="px-[20px] flex items-start justify-left ">
                                    <div className="rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center shrink-0">
                                       
                                    </div>
                                    <div onClick={()=>{
                                        askQuestionFn("Why are my loops and NEB stuck at 0?")
                                    }} className="bg-[rgba(39,230,255,0.06)] hover:bg-[rgba(39,230,255,0.16)] rounded-tr-[0px] w-full  flex items-center cursor-pointer  bg-opacity-6     leading-7 ml-[20px] px-[6px] py-[10px] rounded-[20px]  text-[#27E6FF] text-[13px] leading-[1.4] max-w-[85%]">
                                         <img src="/robot/query1.png" alt="" className="w-[24px] h-[24px] mr-[5px]"/> Why are my loops and NEB stuck at 0?
                                    </div>
                                </div>
                                 <div className="px-[20px] flex items-start justify-left ">
                                    <div className="rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center shrink-0">
                                       
                                    </div>
                                    <div onClick={()=>{
                                        askQuestionFn("How long will the Liftoff Program run?")
                                    }} className=" bg-[rgba(39,230,255,0.06)] hover:bg-[rgba(39,230,255,0.16)] rounded-tr-[0px]  w-full   flex items-center  cursor-pointer  bg-opacity-6   leading-7 ml-[20px] px-[8px] py-[10px] rounded-[20px]  text-[#27E6FF] text-[13px] leading-[1.4] max-w-[85%]">
                                        <img src="/robot/query3.png" alt="" className="w-[24px] h-[24px] mr-[5px]" />  How long will the Liftoff Program run?
                                    </div>
                                </div>
                                  

                                {
                                    chatList.length > 0 && chatList
                                        .filter((item: any, index: number) => {
                                        if (frequency && !item.answer) return false
                                           return true
                                        })
                                        .map((item: any, index: number) => (
                                        <div key={index}>
                                            <div
                                                className="mt-[20px] px-[20px] flex justify-end items-start"
                                            >
                                                <div className="bg-[#202025] ml-[20px] px-[10px] py-[10px] rounded-[20px] rounded-tr-none text-white/80 text-[14px] leading-[1.4] max-w-[85%]">
                                                    {item.question}
                                                </div>
                                            </div>
                                             <div className="mt-[20px] px-[20px] flex items-start justify-left">
                                                <div className="bg-[#121217] rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center shrink-0">
                                                    <img
                                                        src="/robot/mask.png"
                                                        alt="avatar"
                                                        className="w-full h-full object-over"
                                                    />
                                                </div>
                                                <div className="ml-[20px] max-w-[85%] relative">
                                                    {
                                                        !item.answer && !frequency  &&  <div className="flex space-x-[6px] bg-[#39393E] px-2 py-2 rounded-[20px] rounded-tl-none  text-white/80 text-[16px]">
                                                            <span className="gentle-bounce" style={{ animationDelay: '0s' }}>.</span>
                                                            <span className="gentle-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                                                            <span className="gentle-bounce" style={{ animationDelay: '0.4s' }}>.</span>
                                                        </div>
                                                    }
                                                    {
                                                        item.answer && <div className="bg-[#39393E] px-[10px] rounded-tl-none py-[10px] rounded-[20px] text-white/80 text-[14px] leading-[1.4] animate-fade-in">
                                                            {item.answer}
                                                        </div>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                                <div ref={bottomRef} />
                               {
                               frequency &&  <div className="mt-[20px] px-[20px] flex items-start justify-left">
                                    <div className="bg-[#121217] rounded-full w-[40px] h-[40px] overflow-hidden flex items-center justify-center shrink-0">
                                        <img
                                        src="/robot/mask.png"
                                        alt="avatar"
                                        className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className=" bg-[#39393E] ml-[20px] px-[10px] py-[10px] rounded-[20px] rounded-tl-none    text-[14px] leading-[1.4] max-w-[85%]">
                                     <div className="text-[#FF9E27] ">{frequency}</div>
                                     <div className="mt-[4px]">Need assistance? Reach out to</div>
                                     <div className="flex items-center gap-3 mt-[8px]">
                                          <img  src={feijIcon}  alt=""  className="cursor-pointer" 
                                          onClick={() => window.open("https://t.me/Nebulai_HQ", "_blank")}
                                           onMouseEnter={() => setFeijIcon("/robot/feij1.svg")} 
                                           onMouseLeave={() => setFeijIcon("/robot/feij.svg")}      
                                          />  
                                          <img  src={emailIcon}  alt=""  className="cursor-pointer " 
                                          onClick={() => window.open("https://discord.com/invite/kyVHRQSFyg", "_blank")}
                                            onMouseEnter={() => setEmailIcon("/robot/email1.svg")} 
                                            onMouseLeave={() => setEmailIcon("/robot/email.svg")}   
                                          />
                                     </div>
                                    </div>
                                </div>
                               }
                                <div className="mb-[70px]"></div>
                                 <KeyboardInputBar
                                    value={question}
                                    onChange={setQuestion}
                                    onSend={handleSend}
                                    placeholder="Ask Anything"
                                />
                            </DrawerBody>
                        </>
                    )}
                </DrawerContent>
            </Drawer>
        </div>
    );
});
export default RobotChat;

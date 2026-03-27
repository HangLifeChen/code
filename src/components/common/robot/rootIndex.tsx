import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  useDisclosure,
} from "@heroui/react";
import Spline from '@splinetool/react-spline'
import { Button } from "@/components/common";
 import { resourceLinks } from '@/utils';
import {
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import { useRouter } from "next/navigation";

export type ChildRef = {
  myOnOpenChange: () => void;
  myOnClose: () => void;

};
type Props = {
  onNewChat?: () => void; 
  helpImproveFn?: () => void
};
const RootIndex = forwardRef<ChildRef, Props>(({ onNewChat,helpImproveFn }, ref) => {
  const { isOpen, onOpen, onClose,onOpenChange } = useDisclosure();
  const router = useRouter();
  useImperativeHandle(ref, () => ({
    myOnOpenChange() { 
      onOpen(); 
    },
    myOnClose() {
      onClose();
    }
  }));

  const renderDiscordIcon = () => {
    return (
      <svg
        className="mr-[12px]"
        xmlns="http://www.w3.org/2000/svg"
        width="21"
        height="21"
        viewBox="0 0 21 21"
        fill="none"
      >
        <path
          fill="currentColor"
          d="M13.0488 3.59201C13.7871 2.75022 15.0664 2.66623 15.9082 3.40451C16.75 4.1428 16.834 5.42209 16.0957 6.26389C16.0234 6.34787 15.9434 6.42405 15.8574 6.49436L14.4707 7.88108L11.6055 5.01389L13.0391 3.5803L13.0488 3.59201ZM7.30664 15.0432V15.0451H4.44141V12.178H4.44336L10.8906 5.73069L13.7559 8.59787L7.30664 15.0432ZM3.42773 16.0725H17.6113C18.1699 16.0725 18.625 16.5256 18.625 17.0862C18.625 17.6447 18.1719 18.0998 17.6113 18.0998H3.42773C2.86914 18.0998 2.41406 17.6467 2.41406 17.0862C2.41406 16.5256 2.86719 16.0725 3.42773 16.0725Z"
        />
      </svg>
    );
  };
const jumpToChat = () => {
     router.push(resourceLinks.question);
}
  return (
    <div>
      <Drawer
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size={"lg"}
        placement="left"
        hideCloseButton={true}
        backdrop="transparent"
        className="p-0 bg-[#0E0E12] absolute top-1/2 -translate-y-1/2 
                lg:h-[82vh] lg:w-[370px]   lg:left-[40px] rounded-xl border 
                 border-[#2A2A2E]   left-[0px] h-[93vh]
        "
      >
        <DrawerContent >
          {(onClose) => (
            <>
              <DrawerHeader className="flex flex-col gap-1 text-[20px]  ">
                <div className="flex justify-between items-center   pt-[2px] pb-[14px]">
                    <div className="flex  items-center">
                        <div className="text-[20px] font-[600] text-[#fff] ">NebAI</div>
                    </div>
                    <div className=" cursor-pointer" onClick={onClose}>
                        <img src="/robot/close.svg" alt="" />
                    </div>
                </div>
              </DrawerHeader>
              <DrawerBody className="!py-0 !px-0  overflow-x-hidden ">
                <div className="relative w-full h-full  ">
                  <div className="lg:mt-[3%] relative w-[100%] h-[250px] ">
                    <Spline
                        scene="/spline/scene (10).splinecode"
                        className="!w-full !h-full !absolute !top-0 !left-50px  scale-[1.3]"
                    />
                  </div>
                  <div className=" text-center ">Chat with NebAI</div>
                  <div className="mt-[85px] text-center  ">
                    <Button type="hoverPrimary" onClick={()=>{
                          onClose();      
                          onNewChat?.();  
                    }}>
                      {renderDiscordIcon()}
                      New Chat
                    </Button>
                  </div>
                  <div className="absolute bottom-[5%] right-[5%] text-white  text-[12px] ">
                    <span 
                        onClick={()=>{
                          onClose();      
                          helpImproveFn?.();  
                       }}
                      className=" hover:[color:#27E6FF] hover:[text-decoration-color:#27E6FF] mr-[10px] underline underline-offset-2 decoration-white decoration-[1px] cursor-pointer">
                      Help us improve
                    </span>
                    <span onClick={jumpToChat} className=" hover:[color:#27E6FF] hover:[text-decoration-color:#27E6FF] underline underline-offset-2 decoration-white decoration-[1px] cursor-pointer">
                      FAQ
                    </span>
                  </div>
                </div>
              </DrawerBody>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
});

export default RootIndex;

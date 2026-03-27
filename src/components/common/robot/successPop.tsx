import { forwardRef, useImperativeHandle } from "react";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    useDisclosure,
} from "@heroui/react";
export type SuccessRef = {
    myOnOpenChange: () => void;
    myOnClose: () => void
};  

type Props = {
     previousPage?: () => void
};

const successPop = forwardRef<SuccessRef, Props>(({previousPage}, ref) => {
    const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
    useImperativeHandle(ref, () => ({
        myOnOpenChange() {
            onOpen();
        },
        myOnClose() {
            onClose();
        }
    }));
    return (
        <div>
            <Drawer
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                size={"lg"}
                placement="left"
                backdrop="transparent"
                className="!p-0 bg-[#0E0E12]  absolute top-1/2 -translate-y-1/2  h-[80vh] lg:w-[370px]  
                left-[40px] rounded-xl border border-[#2A2A2E]  left-[0px]"
                hideCloseButton={true}
            >
                <DrawerContent>
                    {(onClose) => (
                        <>
                            <DrawerHeader className="flex flex-col gap-1 text-[20px] !py-[0] !px-0 mt-[14px]"   >
                                <div className="flex justify-between items-center   pt-[2px] pb-[14px]">
                                    <div className="flex  items-center">
                                           <div className="ml-[20px]" onClick={previousPage}><img src="/robot/frame.svg" alt="" className="w-[16px] h-[16px]"/></div>
                                           <div className="text-[18px] font-[600] text-[#fff] ml-5">Help us improve</div>
                                    </div>
                                    <div className="mr-[20px] cursor-pointer" onClick={onClose}>
                                         <img src="/robot/close.svg" alt="" />
                                    </div>
                                </div>
                            </DrawerHeader>
                            <DrawerBody className="!py-0 !px-0 relative">
                                <div className="w-full h-[211px] mt-[100px] ">
                                   <img src="/robot/success-img.png" alt=""  className="w-full h-full object-cover"/>
                                </div>
                                <div className="text-[20px] font-[600] text-[#fff] text-center mt-[20px] w-[212px] mx-auto">
                                    Thanks for improving Nebulai!
                                </div>
                            </DrawerBody>
                        </>
                    )}
                </DrawerContent>
            </Drawer>
        </div>
    );
});
export default successPop;

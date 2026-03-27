import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    useDisclosure,
} from "@heroui/react";
import { Button } from "@/components/common";
import { FileManage ,request} from '@/utils';

export type ChildRefHelpUsImprove = {
    myOnOpenChange: () => void;
    myOnClose: () => void;
    
};  
type Props = {
     creatFn: (photoFile: string,uploaData: string) => void;
     previousPageHelpUsImprove: () => void;
    
};
const HelpUsImprove = forwardRef<ChildRefHelpUsImprove, Props>(({creatFn,previousPageHelpUsImprove}, ref) => {
    const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
    const [photoFile, setPhotoFile] = useState<File[]>([]);
    const [uploaData, setUploaData] = useState<any>(null);
    const [hashFile, setHashFile] = useState<any>([]);
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
    const [uploadStatusList, setUploadStatusList] = useState<string[]>([]);
    const [isHovered, setIsHovered] = useState(false);
    useImperativeHandle(ref, () => ({
        myOnOpenChange() {
            onOpen();
        },
        myOnClose() {
            onClose();
        }
    }));
    const uploadFiles = async (e: React.ChangeEvent<HTMLInputElement>)=>{
        e.preventDefault();
        const files = e.target.files;
        if (!files || files.length === 0) return;
        if (photoFile?.length >= 3) {
            return;
        }
        const file = files[0];
        const newPhotoFiles = [...photoFile, file];
        if (newPhotoFiles.length > 3) {
            return;
        }
        setUploadStatus('uploading');
        setUploadStatusList  (prev => [...prev, 'uploading']);
       try {
            setPhotoFile(newPhotoFiles);
            const res = await FileManage.uploadAws(file);
            setHashFile(prev => [...prev, res]);
            setUploadStatus('success');
            setUploadStatusList(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = 'success';
            return updated;
            });
        } catch (error) {
            console.error("上传失败", error);
            setUploadStatus('error');
            setUploadStatusList(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = 'error';
            return updated;
           });
        }
   }


   const deleteFile = (index: number) => {
    console.log(index);
        const newPhotoFiles = [...photoFile];
        newPhotoFiles.splice(index, 1);
        setPhotoFile(newPhotoFiles);
        const newHashFile = [...hashFile];
        newHashFile.splice(index, 1);
        setHashFile(newHashFile);
   }
    return (
        <div>
            <Drawer
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                size={"lg"}
                 placement="left"
                backdrop="transparent"
                className="!p-0 bg-[#0E0E12]  absolute top-1/2 -translate-y-1/2  h-[80vh]  lg:w-[370px]  lg:left-[40px] 
                rounded-xl border border-[#2A2A2E] left-[0px] 
                "
                hideCloseButton={true}
            >
                <DrawerContent>
                    {(onClose) => (
                        <>
                            <DrawerHeader className="flex flex-col gap-1 text-[20px] !py-[0] !px-0 mt-[14px]"   >
                                <div className="flex justify-between items-center   pt-[2px] pb-[14px]">
                                    <div className="flex  items-center">
                                           <div className="ml-[20px]" onClick={previousPageHelpUsImprove}><img src="/robot/frame.svg" alt="" className="w-[16px] h-[16px]"/></div>
                                           <div className="text-[18px] font-[600] text-[#fff] ml-5">Help us improve</div>
                                    </div>
                                    <div className="mr-[20px] cursor-pointer" onClick={onClose}>
                                         <img src="/robot/close.svg" alt="" />
                                    </div>
                                </div>
                            </DrawerHeader>
                            <DrawerBody className="!py-0 !px-0 relative">
                              <div className="mx-auto ">
                                    <img src="/robot/Cooking.svg" alt="" />
                              </div>
                               <div className="w-full mx-auto justify-center flex flex-col ">
                                 <textarea  
                                cols={30}
                                rows={10}
                                onChange={(e) => setUploaData(e.target.value.slice(0, 300))}
                                value={uploaData ? uploaData : ""}
                                placeholder="Report a bug or share your ideas"
                                className="placeholder-white/40 mt-[-12px] mx-auto px-[16px] py-[18px] bg-[#121217]
                                            rounded-[10px] text-[14px] leading-[1.4] max-w-[89%] w-full 
                                            h-[140px] text-white/40  border border-white/20 resize-none
                                            focus:outline-none focus:border-[white/40]"
                                ></textarea>
                               </div>

                                 <div className="text-[14px] font-[600] text-[#fff] ml-5 mb-[10px] mt-[10px]">Image</div>
                                <div className="w-[95%]  flex justify-start align-center  ">
                                 {photoFile.length > 0 &&
                                    photoFile.map((item, index) => {
                                        const isUploading = uploadStatusList[index] === 'uploading';
                                        const isError = uploadStatusList[index] === 'error';

                                        return (
                                        <div
                                            key={index}
                                            className="relative flex-1 ml-[16px]  mb-[20px] bg-[#121217]  h-[102px] border border-white/20 rounded-[10px]"
                                        >
                                            <img
                                            onClick={() => deleteFile(index)}
                                            src="/robot/close.svg"
                                            alt=""
                                            className="w-[12px] h-[12px] cursor-pointer absolute top-[10px] right-[10px] z-10"
                                            />

                                            <div className="w-full h-full flex justify-center items-center relative">
                                            {isUploading && (
                                                <div className="absolute z-1 flex items-center justify-center w-full h-full bg-black/60 rounded-[10px]">
                                                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                </div>
                                            )}

                                            <img
                                                src={URL.createObjectURL(item)}
                                                alt=""
                                                className={`w-full h-full object-cover rounded-[10px] ${
                                                isUploading ? 'opacity-50' : ''
                                                }`}
                                            />
                                            </div>
                                        </div>
                                        );
                                    })}

                                   {
                                    photoFile.length < 3 && <div   
                                             className="cursor-pointer flex-1 ml-[16px] mb-[20px] flex justify-center items-center bg-[#121217]  h-[102px] border border-white/20 rounded-[10px]">
                                       <div className="relative group "  onMouseEnter={() => setIsHovered(true)}
                                           onMouseLeave={() => setIsHovered(false)}>
                                         <input className=" absolute top-0 left-0  w-full h-full opacity-0"  type="file" accept="image/*"  
                                             onChange={(e) => {
                                               uploadFiles(e)
                                            }} />
                                         
                                          <div><img  src={isHovered ? '/robot/upndate1.svg' : '/robot/upndate.svg'}  
                                          
                                            alt="" className="cursor-pointer text-center mx-auto w-[30px] h-[30px]" 
                                           
                                            />
                                            </div>
                                          <div className="text-[14px] text-white/40 group-hover:[color:#27E6FF]  cursor-pointer ">upload</div>
                                       </div>
                                   </div>
                                   }
                                </div>
                               <div className="fixed bottom-[20px] right-[20%] z-9999 ">
                                   <Button
                                    type="hoverPrimary"
                                    onClick={() => creatFn(hashFile, uploaData)}
                                    disabled={uploadStatus === 'uploading'}
                                    className="w-[211px] h-[50px]"
                                    >
                                    {uploadStatus === 'uploading' ? (
                                        <div className="flex items-center text-center gap-2">
                                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                            Uploading...
                                        </div>
                                    ) : (
                                        'Create'
                                    )}
                                    </Button>
                               </div>
                            </DrawerBody>
                        </>
                    )}
                </DrawerContent>
            </Drawer>
        </div>
    );
});
export default HelpUsImprove;

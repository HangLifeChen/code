'use client';
import { memo } from 'react';
import { motion } from "motion/react";
import { Button } from '@/components/common';
import Galaxy from "@/components/ui/galaxy";
import { useRouter } from "next/navigation";
export const Module4 = memo(() => {
    const router = useRouter()
    const jumFn = () => {
        //  router.push("/opencompute/dashboard")
    }
    return (
        <div className='w-[100vw] mx-auto lg:h-[55vh] h-[60vh] bg-[#000000]   pt-[10px] lg:pt-[0]'>
            <div style={{ width: '100%', height: '436px', position: 'relative' }}>
                <div className=' '>
                    <div className=' h-[436px] border-t lg:border-b border-[rgba(255,255,255,0.1)]   bg-[url(/home/newImg/light.png)] bg-[length:100%_100%]  bg-no-repeat bg-contain bg-center '>
                        <Galaxy
                            mouseRepulsion={true}
                            mouseInteraction={true}
                            density={0.5}
                            glowIntensity={0.1}
                            saturation={0.2}
                            hueShift={220}
                            twinkleIntensity={0.5}
                            rotationSpeed={0}
                            repulsionStrength={3.5}
                            autoCenterRepulsion={20}
                            starSpeed={0.3}
                        // animationSpeed = {1.7}
                        >
                            <motion.div
                                initial={{ opacity: 0.0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: 0.3,
                                    duration: 0.8,
                                    ease: "easeInOut",

                                }}
                                className="  h-[436px] flex flex-col gap-4 items-center justify-center px-4 absolute top-0 left-0 right-0 bottom-0 mx-auto"
                            >
                                <div className='lg:text-[35px] text-[22px] font-bold  w-full text-center '>Ready to power the future of AI?</div>
                                <div className='lg:text-[18px] text-[15px] text-[rgba(255,255,255,0.4)]'>
                                    Run nodes. Earn rewards. Redefine compute.
                                </div>
                                <div className='mt-[38px]'>

                                    <Button onClick={jumFn} type="hoverPrimary" className={` w-[232px] h-[51px] `}
                                    >
                                        Explore Now
                                        <img src="/home/newImg/jiantou.png" alt="" className='w-[17px] ml-[5px] h-[13px]' />
                                    </Button>
                                </div>
                            </motion.div>
                        </Galaxy>
                    </div>
                </div>
            </div>
        </div>
    )
})


'use client';
import { memo, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/common';
import { motion } from "motion/react";
import React from "react";
import { SparklesCore } from "../ui/sparklesCore";
import { useRouter } from "next/navigation";

export const Module1 = memo(() => {
    const router = useRouter()
    const jumpFn = () => {
        // router.push("/opencompute/dashboard")
    }
    const jumpDocFn = () => {
        window.open("https://docs.nebulai.network/");
    }

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [useFallback, setUseFallback] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        video
            .play()
            .catch(() => {
                setUseFallback(true);
            });
        const handleError = () => setUseFallback(true);
        video.addEventListener("error", handleError);
        return () => {
            video.removeEventListener("error", handleError);
        };
    }, []);

    return (

        <div className=' flex flex-col w-full  relative  lg:h-[100vh] '>
            <div className="absolute top-0 left-0 w-full h-[100vh] object-cover -z-10 bg-[#000000]">
                {!useFallback ? (
                    <video
                        ref={videoRef}
                        className="absolute top-0 left-0 w-full h-[80vh] object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                        webkit-playsinline="true"
                        x5-playsinline="true"
                        x5-video-player-type="h5"
                    >
                        <source src="/home/newImg/videos/start.webm" type="video/webm" />
                    </video>
                ) : (
                    <img
                        src="/home/newImg/videos/bg1.png"
                        alt="fallback"
                        className="w-full h-[auto] "
                    />
                )}
            </div>

            <motion.div
                initial={{ opacity: 0.0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 0.3,
                    duration: 0.8,
                    ease: "easeInOut",

                }}
                className=""
            >
                <div className='lg:w-[1200px] mt-[50vh] mt-[150px] px-[16px] w-full relative z-10  mx-auto  
                         bg-[length:100%_100%]  bg-no-repeat bg-contain bg-center '>
                    <div className='lg:w-[700px]  w-full   text-center mx-auto     '>

                        <div className='relative'>

                            <div className='absolute top-0 left-[100px] lg:w-[500px] lg:h-[160px] '>
                                <SparklesCore
                                    background="transparent"
                                    minSize={0.4}
                                    maxSize={1}
                                    particleDensity={100}
                                    className="w-full h-full"
                                    particleColor="#FFFFFF"
                                />
                            </div>

                            <h1 className='font-bold lg:text-[62px] text-[29px] text-white'>OpenCompute Infrastructure for AI</h1>
                            <p className=' lg:text-[20px] text-[12px] text-[rgba(255,255,255,0.6)] lg:w-[550px] w-full text-center mx-auto '>  Nebulai is an open network for AI compute collaboration.  Start contributing compute in one click. </p>

                        </div>

                        <div className='lg:w-[500px]  w-full lg:flex  items-center justify-center mt-[60px]  mx-auto'>
                            <div>
                                <Button onClick={jumpFn} type="hoverPrimary" className={` text-[18px] lg:!w-[232px]  lg:!h-[51px] lg:mr-[20px]  w-[253px] h-[44px]`}
                                >
                                    Earn Now
                                </Button>
                            </div>
                            <div>
                                <Button onClick={jumpDocFn} type="border" className={` 
                                 text-[18px]  !bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                                   lg:!w-[232px]  lg:!h-[51px] lg:ml-[20px]  w-[253px] h-[44px] mt-[20px] lg:mt-0`}
                                >
                                    Learn More
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
});

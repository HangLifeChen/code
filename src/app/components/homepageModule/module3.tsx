'use client';
import { memo } from 'react';
import { motion } from "motion/react";
export const Module3 = memo(() => {



    const Card = ({ bgImg, videoSrc, title, desc, textPos, idx }: any) => {
        return (
            <motion.div
                key={idx}
                style={{ backgroundImage: `url(${bgImg})` }}
                className="relative lg:w-[384px] h-[447px] bg-[length:100%_100%] bg-no-repeat bg-contain bg-center group"
                initial={{ opacity: 0, x: -50, y: 0 }}
                whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    transition: {
                        opacity: { duration: 1.2, delay: idx * 0.2, ease: "easeOut" },
                        x: { duration: 1.2, delay: idx * 0.2, ease: "easeOut" },
                        y: { duration: 0.1, ease: "easeOut" },
                    },
                }}
                viewport={{ once: true }}
                whileHover={{
                    y: -20,
                    transition: { duration: 0.1, ease: "easeOut" },
                }}
            >
                <div className="group relative px-[26px]">
                    <video
                        className="absolute top-0 left-0 z-10 w-[384px] h-[447px] transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                        autoPlay
                        loop
                        muted
                        playsInline
                    >
                        <source src={videoSrc} type="video/webm" />
                    </video>
                    <div
                        className={`absolute z-20 lg:w-full w-[80vw] ${textPos}`}
                    >
                        <div className="lg:text-[25px] text-[22px] font-[600] w-[80vw] lg:w-[350px] mt-[38px] ">
                            {title}
                        </div>
                        <div className="lg:text-[15px] text-[13px] text-[rgba(255,255,255,0.4)] w-[80vw] lg:w-[350px]">
                            {desc}
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    };
    return (
        <div className='bg-[#000000] w-[100vw] lg:h-[100vh]  relative' style={{ overflow: 'scroll' }}>
            <div className='lg:w-[1200px] mx-auto lg:h-[96vh]   '>
                <motion.div
                    initial={{ opacity: 0.0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.3,
                        duration: 0.8,
                        ease: "easeInOut",

                    }}
                    className="relative flex flex-col gap-4 items-center justify-center px-4"
                >
                    <div className='pt-[93px]'>
                        <div className='pb-[93px]'>
                            <div className='lg:text-[35px] text-[22px] font-bold  w-full text-center'>Contribute Compute in One Click</div>
                        </div>
                        <div className="lg:flex items-center justify-between gap-6">
                            <Card
                                bgImg="/home/newImg/run1.png"
                                videoSrc="/home/newImg/videos/run1.webm"
                                title="Run Nodes"
                                desc="Power the network as a Worker, Verifier, or Delegator."
                                textPos="top-[0px] left-[26px]"
                                idx={0}
                            />
                            <Card
                                bgImg="/home/newImg/run2.png"
                                videoSrc="/home/newImg/videos/run2.webm"
                                title="Fuel AI"
                                desc="Provide developers and agents with scalable, decentralized compute."
                                textPos="top-[300px] left-[26px]"
                                idx={1}
                            />
                            <Card
                                bgImg="/home/newImg/run3.png"
                                videoSrc="/home/newImg/videos/run3.webm"
                                title="Earn Rewards"
                                desc="Earn $NEB based on your contribution and performance."
                                textPos="top-[0px] left-[26px]"
                                idx={2}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
})
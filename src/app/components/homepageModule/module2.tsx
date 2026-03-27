


'use client';
import { memo, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import React from "react";
import Earth from '@/components/business/earth';
// import { CountUp } from '@/app/opencompute/components/countUp';
import { request } from '@/utils';
export const Module2 = memo(() => {
    const [rawValue, setRawValue] = useState(-300);
    const motionValue = useMotionValue(rawValue);
    const [cities, setCities] = useState({
        active_city_num: 0,
        contributor_num: 0
    });
    const [points, setPoints] = useState({
        contributor_num: 0,
    });
    const [systemInfo, setSystemInfo] = useState({
        total_avg_loops: 0,
        total_node_count: 0,
        total_use_loops: 0,
    })
    const smoothValue = useSpring(motionValue, {
        stiffness: 25,
        damping: 80,
        mass: 1.2,
    });

    const getSystemInfoFunc = async () => {
        const { code, data } = await request.get('/open_compute/get/system_info')
        if (code == 0) {
            setSystemInfo(data ?? [])
        }
    }


    const getCities = async () => {
        const { code, data } = await request.get('/open_compute/get/device_country_distribution')
        if (code == 0) {
            setCities(data ?? 0)
        }
    }

    useEffect(() => {
        // getCities()
        // getSystemInfoFunc()
    }, [])

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            const y = window.scrollY;
            setRawValue((prev) => {
                let next = prev;
                if (y >= 800 && y <= 1400 && e.deltaY > 0) {
                    next = Math.max(-500, prev - 1);
                }
                if (y >= 300 && y <= 1400 && e.deltaY < 0) {
                    next = Math.min(-300, prev + 1);
                }
                return next;
            });
        };
        window.addEventListener("wheel", handleWheel, { passive: true });
        return () => window.removeEventListener("wheel", handleWheel);
    }, []);

    useEffect(() => {
        motionValue.set(rawValue);
    }, [rawValue, motionValue]);
    return (
        <div className=' flex flex-col relative w-full h-full  '>
            <div className='w-full h-[30vh] bg-[transparent]  absolute bottom-[0%] left-[0%] z-40'> </div>
            <div className='w-full h-[30vh] bg-[transparent]  absolute top-[0%] left-[0%] z-40'> </div>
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
                <div className="absolute top-[0%] left-[0%] w-full h-full z-20 ">
                    <Earth positionValue={rawValue} />
                </div>

                <div className=' px-[16px] w-full  mx-auto h-[100px]   absolute top-[3%] left-[0%] w-full z-30 
                      '>
                    <div className='text-center mx-auto      '>
                        <div className=' w-full'>
                            <div className='lg:text-[35px] lg:mt-[30px] mt-[80px] text-[22px] font-bold  w-full text-center'>OpenCompute Global View</div>
                        </div>
                    </div>
                </div>
            </motion.div>
            <div className='absolute lg:bottom-[15%] lg:right-[5%] z-30  lg:w-[140px] lg:block 
                        bottom-[13%] right-[16px] flex items-center justify-between w-[90vw] 
                        '>
                <div className='mt-[40px] lg:mt-[0px]'>
                    <div className='lg:text-[15px] text-[11px] text-center text-[rgba(255,255,255,0.4)] '>Worker Nodes</div>
                    <div className='flex items-center justify-center w-full lg:w-[140px]'>
                        {/* <CountUp
                            className='lg:text-[22px] text-[21px] text-[#2BE5FF] font-bold mt-[5px]'
                            value={systemInfo.total_node_count}
                        /> */}
                    </div>
                </div>

                <div className='mt-[40px]'>
                    <div className='text-[15px] text-[11px] text-center text-[rgba(255,255,255,0.4)]'>Global Contributors</div>
                    <div className='flex items-center justify-center'>
                        {/* <CountUp
                            className='lg:text-[22px] text-[21px] text-[#2BE5FF] font-bold  mt-[5px]'
                            value={cities?.contributor_num}
                        /> */}
                    </div>
                </div>
                <div className='mt-[40px]'>
                    <div className='text-[15px] text-[11px] text-center text-[rgba(255,255,255,0.4)]'>Active Cities</div>
                    <div className='flex items-center justify-center'>
                        {/* <CountUp
                            className='lg:text-[22px] text-[21px] text-[#2BE5FF] font-bold mt-[5px]'
                            value={cities.active_city_num}
                        /> */}
                    </div>
                </div>
            </div>
        </div>
    );
});

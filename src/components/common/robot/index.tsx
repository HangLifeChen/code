
import { useEffect, useRef } from "react";
import RobotChat, { ChildRefRobot } from "./robotChat";
import RootIndex, { ChildRef } from "./rootIndex";
import SuccessPop, { SuccessRef } from "./successPop";
import Spline from '@splinetool/react-spline'
import HelpUsImprove, { ChildRefHelpUsImprove } from "./HelpUsImprove";
import { seedFeedback } from "@/lib/requests";
import { request } from "@/utils";
import useFollowMouseRotation from "@/utils/algorithmSpline";
import { useChat } from '@/hooks/useChat';

export default function Robot() {
  const childRef = useRef<ChildRef>(null);
  const childRefRobot = useRef<ChildRefRobot>(null);
  const childRefHelpUsImprove = useRef<ChildRefHelpUsImprove>(null);
  const childRefSuccess = useRef<SuccessRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<any>(null)
  const objectRef = useRef<any>(null)
  const { getAppChatOpenInit } = useChat();
  useFollowMouseRotation(objectRef, containerRef);
  const fetchOpenComputeToken = async () => {
    const res = await request.post('/open_compute/login/token', {}, { ignoreErrorMsg: true });
    const { jwt } = res.data || {};
    localStorage.setItem('openComputeToken', jwt);
  }


  const onOpen = () => {
    childRef.current?.myOnOpenChange();
  }

  const handleNewChat = async () => {
    childRef.current?.myOnClose()
    childRefRobot.current?.myOnOpenChange()
    await getAppChatOpenInit();
  };


  const helpImproveFn = () => {
    childRef.current?.myOnClose()
    childRefHelpUsImprove.current?.myOnOpenChange()
  }


  const creatFn = async (hash: string, value: string) => {
    if (!hash && !value) return;
    await fetchOpenComputeToken();
    await changSeedFeedback(hash, value);
    childRefHelpUsImprove.current?.myOnClose()
    childRefSuccess.current?.myOnOpenChange()
  }



  const previousPageRobotChat = () => {
    childRefRobot.current?.myOnClose()
    childRef.current?.myOnOpenChange()
  }


  const previousPageHelpUsImprove = () => {
    childRefHelpUsImprove.current?.myOnClose()
    childRef.current?.myOnOpenChange()
  }


  const previousPage = () => {
    childRefSuccess.current?.myOnClose()
    childRefHelpUsImprove.current?.myOnOpenChange()
  }

  const changSeedFeedback = async (hash: string, value: string) => {
    const params = {
      type: "1",
      description: `${hash},${value}`
    }
    const res = await seedFeedback(params);
  }
  return (
    <div className="flex items-center justify-center h-full w-full relative cursor-pointer">
      <div className="w-full h-full " ref={containerRef}>
        <Spline
          ref={splineRef}
          scene="/spline/scene (13).splinecode"
          className="w-full h-full"
          onLoad={(splineApp) => {
            const obj = splineApp.findObjectByName("1")
            if (obj) {
              objectRef.current = obj
              const isMobile = window.innerWidth < 768;
              const scale = isMobile ? 0.2 : 0.3;
              obj.scale.x = scale;
              obj.scale.y = scale;
              obj.scale.z = scale;
            }
            splineApp.controls.enableZoom = false;
            splineApp.controls.enablePan = false;
            splineApp.controls.enableRotate = false;
          }}
        />
        <div
          className="absolute inset-0 z-50"
          style={{ pointerEvents: 'auto' }}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerMove={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          onClick={onOpen}
        />
        <div className="absolute lg:bottom-[0px] bottom-[30px] left-1/2 -translate-x-[calc(50%)] 
              text-[#27E6FF] text-[12px] w-[58px] h-[24px] 
              bg-[rgba(39,230,255,0.14)] border border-[rgba(39,230,255,0.3)] 
              rounded-[21px] flex items-center justify-center cursor-pointer ">
          NebAI
        </div>
      </div>

      <RootIndex ref={childRef} onNewChat={handleNewChat} helpImproveFn={helpImproveFn} />
      <RobotChat ref={childRefRobot} previousPageRobotChat={previousPageRobotChat} />
      <HelpUsImprove
        ref={childRefHelpUsImprove}
        creatFn={creatFn}
        previousPageHelpUsImprove={previousPageHelpUsImprove}
      />
      <SuccessPop ref={childRefSuccess} previousPage={previousPage} />
    </div>
  );
}
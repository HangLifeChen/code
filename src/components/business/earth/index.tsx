"use client"

import { Canvas } from '@react-three/fiber'
import IndexScene from "@/lib/three/index-scene";

interface Props {
  positionValue?: number
}
const Earth = ({ positionValue = -244 }: Props) => {
  return (
    <div className="lg:h-screen h-[100dvh] flex flex-col bg-[url('/earth/bg.png')] bg-no-repeat bg-cover ">
      <div className="h-screen">
        <Canvas
          className="w-full lg:h-screen h-[80dvh]"
        >
          <IndexScene positionValue={positionValue} />
        </Canvas>
      </div>
    </div>
  )
};

export default Earth;
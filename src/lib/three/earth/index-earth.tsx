"use client"

import { useEffect, useRef, useState } from 'react'
import { Mesh, TextureLoader } from 'three'
import OrbitFlow from './orbit-flow'
import { useFrame, useLoader } from '@react-three/fiber'
import EarthParticles from './land-particles'
import EarthGlow from './glow-circle'
import InnerGlowBillboard from './glow-inner'
import { folder, useControls } from 'leva'
// import { folder, useControls } from 'leva'
// import WaveRippleInstanced from "./wave-circle"
import { useOpenCompute } from '@/stores'
import { isMobile } from '@/utils'
import IndexPoint from './index-point'



const EarthIndex = ({ position }: any) => {

  const earthMesh = useRef<Mesh>(null)
  const [isPaused, setIsPaused] = useState(false)

  // const {
  //   skipGuide,
  //   tempSkip
  // } = useOpenCompute();

  useFrame(() => {
    if (earthMesh.current && !isPaused) {
      earthMesh.current.rotation.y += 0.003
    }
  })

  // useEffect(() => {
  //   if (isMobile()) {
  //     setIsPaused(false)
  //     return
  //   }
  //   if (skipGuide || tempSkip) {
  //     setIsPaused(false)
  //   }

  // }, [tempSkip, skipGuide])

  return (
    <>
      <group position={position}>
        <group ref={earthMesh}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[80, 80, 80]} />
            <meshStandardMaterial

              color={"#009c9c"}
              roughness={0.58}
              metalness={0.60}
            />
          </mesh>

          <EarthParticles />

          <IndexPoint
            radius={80}
            onHoverStart={() => {
              setIsPaused(true);
            }}
            onHoverEnd={() => {
              setIsPaused(false);
            }}
          />

        </group>

        <group rotation={[0, -Math.PI / 2, 0]}>
          <OrbitFlow earthRadius={80} height={10} dropletColor="#6FF9FA" dropletScale={1} rotation={[-Math.PI / 6, 0, 0]} orbitRotationDuration={5} planetOrbitDuration={3} />
          <OrbitFlow earthRadius={80} height={10} dropletColor="#6FF9FA" dropletScale={1} rotation={[Math.PI / 6, 0, 0]} orbitRotationDuration={6} planetOrbitDuration={4} />
        </group>

        <OrbitFlow earthRadius={80} height={10} dropletColor="#6FF9FA" dropletScale={1} rotation={[Math.PI / 2, 0, 0]} orbitRotationDuration={7} planetOrbitDuration={5} />


        <InnerGlowBillboard radius={80} />

        <EarthGlow radius={80} />

      </group>
    </>

  )
};

export default EarthIndex;

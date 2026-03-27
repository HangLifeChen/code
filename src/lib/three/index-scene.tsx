"use client"

import { Suspense, useRef } from "react";
import CustomCamera from "./camera";
import ThreeController from "./controller";
import { Group } from "three";
// import { folder, useControls } from 'leva'
// import { Environment, useHelper } from '@react-three/drei'
// import { SpotLightHelper, DirectionalLightHelper, PointLightHelper } from 'three'
import EarthIndex from "./earth/index-earth";
// import { folder, useControls } from 'leva'
// import { useHelper } from '@react-three/drei'
import { useMediaQuery } from 'react-responsive'

interface Props {
  positionValue?:number
}

const IndexScene = ({positionValue = -244 }: Props) => {
  const earthGrounpRef = useRef<Group>(null)
  const spotLightRef = useRef<any>(null)
  const pointLightRef = useRef<any>(null)
  const isMobile = useMediaQuery({ maxWidth: 1024 })


  // const spotlightProps = useControls({
  //   "spotlight": folder({
  //     showHelper: {
  //       value: false,
  //     },
  //     intensity: {
  //       value: 26,
  //       min: 0,
  //       max: 40,
  //     },
  //     color: {
  //       value: '#0ebfde',
  //     },
  //     position: {
  //       value: [-14, 253, -3],
  //     },
  //     angle: {
  //       value: 0.22,
  //       min: 0,
  //       max: 1,
  //     },
  //     penumbra: {
  //       value: 0.19,
  //       min: 0,
  //       max: 1,
  //     },
  //     distance: {
  //       value: 400,
  //       min: 0,
  //       max: 1800,
  //     },
  //     decay: {
  //       value: 0.34,
  //       min: 0,
  //       max: 2,
  //     },
  //   }),
  // })

  // const ambitionProps = useControls({
  //   "envlight": folder({
  //     intensity: {
  //       value: 0.98,
  //       min: 0,
  //       max: 2,
  //     },
  //     color: {
  //       value: '#00acc3',
  //     }
  //   }),
  // })


  // const cameraControls = useControls({
  //   camera: folder({
  //     position: {
  //       value: [-48, 55, -244],
  //       step: 1,
  //     },
  //     fov: {
  //       value: 47,
  //       min: 10,
  //       max: 120,
  //     },
  //     near: {
  //       value: 1,
  //       min: 0.1,
  //       max: 100,
  //     },
  //     far: {
  //       value: 100000,
  //       min: 100,
  //       max: 200000,
  //     },
  //   })
  // });


  //@ts-ignore
  // useHelper(spotLightRef, spotlightProps.showHelper ? SpotLightHelper : null)
  return (
    <>
      <CustomCamera
        // position={cameraControls.position}
        // fov={cameraControls.fov}
        // near={cameraControls.near}
        // far={cameraControls.far}
        position={[-48, 55, positionValue ]}
        fov={47}
        near={1}
        far={100000}
        name={'per-camera'}
      >
        {/* <spotLight
          castShadow
          ref={spotLightRef}
          {...spotlightProps}
        >
        </spotLight> */}

        <spotLight
          castShadow
          ref={spotLightRef}
          intensity={26}
          color={'#0ebfde'}
          position={[-14, 253, -3]}
          angle={0.22}
          penumbra={0.19}
          distance={400}
          decay={0.34}
        >
        </spotLight>

      </CustomCamera>
      <ambientLight intensity={0.98} color={'#00acc3'}></ambientLight>
      {/* <ambientLight intensity={ambitionProps.intensity} color={ambitionProps.color}></ambientLight> */}
      <Suspense fallback={null}>
        <group ref={earthGrounpRef} scale={isMobile ? 0.7 : 1}>
          <EarthIndex position={[0, 0, 0]} />
        </group>
      </Suspense>
      <ThreeController />
    </>
  )
};

export default IndexScene;
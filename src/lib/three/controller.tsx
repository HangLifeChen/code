// "use client"

// import { extend, useThree } from '@react-three/fiber'
// import { useEffect, useRef } from 'react';
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

// extend({ OrbitControls })

// const ThreeController = (props: any) => {
//   const controls = useRef<OrbitControls>(null)
//   const { camera, gl } = useThree()

//   useEffect(() => {
//     const id = requestAnimationFrame(() => {
//       if (controls.current) {
//         controls.current.enableZoom = false
//         controls.current.enablePan = false
//         controls.current.enableRotate = true
//       }
//     })
//     return () => cancelAnimationFrame(id)
//   }, [])


//   return (
//     // @ts-ignore
//     <orbitControls ref={controls} args={[camera, gl.domElement]} />
//   )
// };

// export default ThreeController;

import { OrbitControls } from '@react-three/drei'

const ThreeController = () => {
  return (
    <OrbitControls enableZoom={false} enablePan={false} enableRotate={true} />
  )
}

export default ThreeController
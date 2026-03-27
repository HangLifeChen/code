// 'use client'

// import * as THREE from 'three'
// import { useFrame } from '@react-three/fiber'
// import { useRef, useMemo } from 'react'
// import { Trail } from '@react-three/drei'

// function Droplet({
//   position,
//   scale = 1,
//   color = '#00ffff',
//   rotationQuat,
//   opacity = 1,
//   emissiveStrength = 2,
// }: {
//   position: THREE.Vector3
//   scale?: number
//   color?: string
//   rotationQuat?: THREE.Quaternion
//   opacity?: number
//   emissiveStrength?: number
// }) {
//   const shape = useMemo(() => {
//     const points: THREE.Vector2[] = []
//     for (let i = 0; i <= 10; i++) {
//       const t = i / 10
//       const x = Math.sin(Math.PI * t) * 0.5
//       const y = t * 1.2
//       points.push(new THREE.Vector2(x, y))
//     }
//     return new THREE.LatheGeometry(points, 32)
//   }, [])

//   return (
//     <group position={position} scale={[scale, scale, scale]} quaternion={rotationQuat}>
//       <mesh geometry={shape}>
//         <meshStandardMaterial
//           color={color}
//           emissive={color}
//           emissiveIntensity={emissiveStrength}
//           transparent
//           opacity={opacity}
//         />
//       </mesh>
//     </group>
//   )
// }

// function MovingPlanet({
//   curve,
//   speed = 0.2,
//   color,
//   scale = 1,
// }: {
//   curve: THREE.CatmullRomCurve3
//   speed?: number
//   color?: string
//   scale?: number
// }) {
//   const ref = useRef<THREE.Group>(null)
//   const progress = useRef(0)

//   useFrame((_, delta) => {
//     // progress.current = (progress.current + speed * 0.01) % 1
//     progress.current = (progress.current + speed * delta) % 1
//     const point = curve.getPointAt(progress.current)
//     const tangent = curve.getTangentAt(progress.current)

//     if (ref.current) {
//       ref.current.position.copy(point)

//       const up = new THREE.Vector3(0, 1, 0)
//       const quat = new THREE.Quaternion().setFromUnitVectors(up, tangent.clone().normalize())
//       ref.current.quaternion.copy(quat)
//     }
//   })

//   return (
//     <Trail width={22} length={6} color={color} attenuation={t => t * t}>
//       <group ref={ref}>
//         <Droplet
//           position={new THREE.Vector3(0, 0, 0)}
//           color={color}
//           scale={scale}
//           emissiveStrength={2}
//         />
//       </group>
//     </Trail>
//   )
// }

// export default function OrbitTrack({
//   earthRadius = 80,
//   height = 10,
//   dropletColor = '#00ffff',
//   dropletScale = 1,
//   speed = 0.5,
//   rotation = [0, 0, 0],
//   orbitSpeed = 0.01
// }: {
//   earthRadius?: number
//   height?: number
//   dropletColor?: string
//   dropletScale?: number
//   speed?: number
//   rotation?: [number, number, number]
//   orbitSpeed?: number
// }) {
//   const radius = earthRadius + height
//   const orbitRotationRef = useRef<THREE.Group>(null)

//   const curve = useMemo(() => {
//     const points: THREE.Vector3[] = []
//     for (let i = 0; i <= 360; i += 2) {
//       const theta = (i * Math.PI) / 180
//       points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0))
//     }
//     return new THREE.CatmullRomCurve3(points, true)
//   }, [radius])

//   const visibleArc = useMemo(() => {
//     const arcPoints: THREE.Vector3[] = []
//     for (let i = 0; i <= 320; i += 2) {
//       const theta = (i * Math.PI) / 180
//       arcPoints.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0))
//     }
//     return new THREE.CatmullRomCurve3(arcPoints, false)
//   }, [radius])

//   const orbitGeometry = useMemo(() => {
//     return new THREE.TubeGeometry(visibleArc, 100, 0.2, 16, false)
//   }, [visibleArc])

//   useFrame((_, delta) => {
//     if (orbitRotationRef.current) {
//       orbitRotationRef.current.rotation.z += orbitSpeed
//       // orbitRotationRef.current.rotation.z += orbitSpeed * delta
//     }
//   })

//   return (
//     <group rotation={rotation}>
//       <group ref={orbitRotationRef}>
//         <mesh geometry={orbitGeometry}>
//           <meshBasicMaterial color="#00ffff" opacity={0.3} transparent />
//         </mesh>
//       </group>

//       <MovingPlanet
//         curve={curve}
//         speed={speed}
//         color={dropletColor}
//         scale={dropletScale}
//       />
//     </group>
//   )
// }

'use client'

import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import { Trail } from '@react-three/drei'

function Droplet({
  position,
  scale = 1,
  color = '#00ffff',
  rotationQuat,
  opacity = 1,
  emissiveStrength = 2,
}: {
  position: THREE.Vector3
  scale?: number
  color?: string
  rotationQuat?: THREE.Quaternion
  opacity?: number
  emissiveStrength?: number
}) {
  const shape = useMemo(() => {
    const points: THREE.Vector2[] = []
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      const x = Math.sin(Math.PI * t) * 0.5
      const y = t * 1.2
      points.push(new THREE.Vector2(x, y))
    }
    return new THREE.LatheGeometry(points, 32)
  }, [])

  return (
    <group position={position} scale={[scale, scale, scale]} quaternion={rotationQuat}>
      <mesh geometry={shape}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveStrength}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  )
}

function MovingPlanet({
  curve,
  orbitDuration = 5,
  color,
  scale = 1,
}: {
  curve: THREE.CatmullRomCurve3
  orbitDuration?: number
  color?: string
  scale?: number
}) {
  const ref = useRef<THREE.Group>(null)
  const progress = useRef(0)

  const curveLength = useMemo(() => curve.getLength(), [curve])

  useFrame((_, delta) => {
    const distancePerSecond = curveLength / orbitDuration
    const deltaProgress = (distancePerSecond * delta) / curveLength
    progress.current = (progress.current + deltaProgress) % 1

    const point = curve.getPointAt(progress.current)
    const tangent = curve.getTangentAt(progress.current)

    if (ref.current) {
      ref.current.position.copy(point)
      const up = new THREE.Vector3(0, 1, 0)
      const quat = new THREE.Quaternion().setFromUnitVectors(up, tangent.clone().normalize())
      ref.current.quaternion.copy(quat)
    }
  })

  return (
    <Trail width={22} length={6} color={color} attenuation={t => t * t}>
      <group ref={ref}>
        <Droplet
          position={new THREE.Vector3(0, 0, 0)}
          color={color}
          scale={scale}
          emissiveStrength={2}
        />
      </group>
    </Trail>
  )
}

export default function OrbitTrack({
  earthRadius = 80,
  height = 10,
  dropletColor = '#00ffff',
  dropletScale = 1,
  orbitRotationDuration = 7,
  planetOrbitDuration = 5,
  rotation = [0, 0, 0],
}: {
  earthRadius?: number
  height?: number
  dropletColor?: string
  dropletScale?: number
  orbitRotationDuration?: number
  planetOrbitDuration?: number
  rotation?: [number, number, number]
}) {
  const radius = earthRadius + height
  const orbitRotationRef = useRef<THREE.Group>(null)

  const curve = useMemo(() => {
    const points: THREE.Vector3[] = []
    for (let i = 0; i <= 360; i += 2) {
      const theta = (i * Math.PI) / 180
      points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0))
    }
    return new THREE.CatmullRomCurve3(points, true)
  }, [radius])

  const visibleArc = useMemo(() => {
    const arcPoints: THREE.Vector3[] = []
    for (let i = 0; i <= 320; i += 2) {
      const theta = (i * Math.PI) / 180
      arcPoints.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0))
    }
    return new THREE.CatmullRomCurve3(arcPoints, false)
  }, [radius])

  const orbitGeometry = useMemo(() => {
    return new THREE.TubeGeometry(visibleArc, 100, 0.2, 16, false)
  }, [visibleArc])

  useFrame((_, delta) => {
    if (orbitRotationRef.current && orbitRotationDuration > 0) {
      const angularSpeed = (2 * Math.PI) / orbitRotationDuration // 弧度/秒
      orbitRotationRef.current.rotation.z += angularSpeed * delta
    }
  })

  return (
    <group rotation={rotation}>
      <group ref={orbitRotationRef}>
        <mesh geometry={orbitGeometry}>
          <meshBasicMaterial color="#00ffff" opacity={0.3} transparent />
        </mesh>
      </group>

      <MovingPlanet
        curve={curve}
        orbitDuration={planetOrbitDuration}
        color={dropletColor}
        scale={dropletScale}
      />
    </group>
  )
}


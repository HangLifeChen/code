// 'use client'

// import * as THREE from 'three'
// import { useEffect, useRef, useState } from 'react'
// import { useFrame, useLoader } from '@react-three/fiber'
// import { TextureLoader } from 'three'

// const radius = 80
// const dotCount = 250


// function isLand(earthImage: ImageData, c: number, f: number): boolean {
//   const x = Math.floor(earthImage.width * c)
//   const y = Math.floor(earthImage.height * f)
//   const index = (y * earthImage.width + x) * 4
//   const r = earthImage.data[index]
//   return r < 128
// }

// const EarthParticles = () => {
//   const pointsRef = useRef<THREE.Points>(null)
//   const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null)

//   const texture = useLoader(TextureLoader, '/earth.png')
//   const dotTexture = useLoader(TextureLoader, '/dot.png')


//   useEffect(() => {
//     const image = new Image()
//     image.src = '/earth.png'
//     image.crossOrigin = 'anonymous'

//     image.onload = () => {
//       const canvas = document.createElement('canvas')
//       canvas.width = image.width
//       canvas.height = image.height
//       const ctx = canvas.getContext('2d')!
//       ctx.drawImage(image, 0, 0)
//       const imageData = ctx.getImageData(0, 0, image.width, image.height)

//       const positions: number[] = []
//       const spherical = new THREE.Spherical(radius, 0, 0)

//       for (let i = 0; i < dotCount; i++) {
//         const step = dotCount
//         const latFactor = step * (1 - Math.sin(i / step * Math.PI)) / step + 0.5

//         for (let j = 0; j < step; j += latFactor) {
//           const c = j / step
//           const f = i / step

//           if (isLand(imageData, c, f)) {
//             spherical.theta = c * Math.PI * 2 - Math.PI / 2
//             spherical.phi = f * Math.PI
//             const vec = new THREE.Vector3().setFromSpherical(spherical)
//             positions.push(vec.x, vec.y, vec.z)
//           }
//         }
//       }

//       const positionArray = new Float32Array(positions)
//       const geo = new THREE.BufferGeometry()
//       geo.setAttribute('position', new THREE.BufferAttribute(positionArray, 3))
//       geo.computeBoundingSphere()
//       geo.boundingSphere!.radius = radius * 1.2

//       setGeometry(geo)
//     }
//   }, [])

//   const shaderMaterial = new THREE.ShaderMaterial({
//     uniforms: {
//       uColor: { value: new THREE.Color(0x85EFFF) },
//       uSize: { value: 6.0 },
//       uOpacity: { value: 0.4 }
//     },
//     vertexShader: `
//       uniform float uSize;
//       void main() {
//         gl_PointSize = uSize;
//         gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//       }
//     `,
//     fragmentShader: `
//       uniform vec3 uColor;
//       uniform float uOpacity;
//       void main() {
//         vec2 coord = gl_PointCoord - vec2(0.5);
//         if (length(coord) > 0.5) discard;
//         gl_FragColor = vec4(uColor, uOpacity);
//       }
//     `,
//     transparent: true,
//     depthWrite: false,
//     blending: THREE.AdditiveBlending
//   })

//   return geometry ? (
//     <points ref={pointsRef} geometry={geometry} material={shaderMaterial} frustumCulled={false} />
//   ) : null
// }

// export default EarthParticles
'use client'

import * as THREE from 'three'
import { useEffect, useRef, useState } from 'react'
import { useLoader } from '@react-three/fiber'
import { Vector3 } from 'three'

const radius = 80
// const dotCount = 250

// const lon2xyz = (R: number, lon: number, lat: number): Vector3 => {
//   let radLon = lon * Math.PI / 180;
//   const radLat = lat * Math.PI / 180;
//   radLon = -radLon;

//   const x = R * Math.cos(radLat) * Math.cos(radLon);
//   const y = R * Math.sin(radLat);
//   const z = R * Math.cos(radLat) * Math.sin(radLon);
//   return new Vector3(x, y, z);
// };

export const lon2xyz = (
  R: number,
  lon: number,
  lat: number,
  lonOffset = 11
): Vector3 => {
  let radLon = -(lon + lonOffset) * Math.PI / 180
  const radLat = lat * Math.PI / 180

  const x = R * Math.cos(radLat) * Math.cos(radLon)
  const y = R * Math.sin(radLat)
  const z = R * Math.cos(radLat) * Math.sin(radLon)
  return new Vector3(x, y, z)
}


function isLand(imageData: ImageData, c: number, f: number): boolean {
  const x = Math.floor(imageData.width * c)
  const y = Math.floor(imageData.height * f)
  const index = (y * imageData.width + x) * 4
  const r = imageData.data[index]
  return r < 128
}

const EarthParticles = () => {
  const pointsRef = useRef<THREE.Points>(null)
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null)

  const earthImage = useLoader(THREE.TextureLoader, '/earth/earth.png')
  const dotTexture = useLoader(THREE.TextureLoader, '/earth/dot.png')

  // useEffect(() => {
  //   const canvas = document.createElement('canvas')
  //   canvas.width = earthImage.image.width
  //   canvas.height = earthImage.image.height
  //   const ctx = canvas.getContext('2d')!
  //   ctx.drawImage(earthImage.image, 0, 0)
  //   const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

  //   const positions: number[] = []
  //   const spherical = new THREE.Spherical(radius, 0, 0)

  //   for (let i = 0; i < dotCount; i++) {
  //     const step = dotCount
  //     const latFactor = step * (1 - Math.sin(i / step * Math.PI)) / step + 0.5

  //     for (let j = 0; j < step; j += latFactor) {
  //       const c = j / step
  //       const f = i / step

  //       if (isLand(imageData, c, f)) {
  //         spherical.theta = c * Math.PI * 2 - Math.PI / 2
  //         spherical.phi = f * Math.PI
  //         const vec = new THREE.Vector3().setFromSpherical(spherical)
  //         positions.push(vec.x, vec.y, vec.z)
  //       }
  //     }
  //   }

  //   const positionArray = new Float32Array(positions)
  //   const geo = new THREE.BufferGeometry()
  //   geo.setAttribute('position', new THREE.BufferAttribute(positionArray, 3))
  //   geo.computeBoundingSphere()
  //   geo.boundingSphere!.radius = radius * 1.2

  //   setGeometry(geo)
  // }, [earthImage])

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = earthImage.image.width
    canvas.height = earthImage.image.height
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(earthImage.image, 0, 0)
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

    const positions: number[] = []

    const step = 1
    for (let lat = -90; lat <= 90; lat += step) {
      for (let lon = -180; lon <= 180; lon += step) {
        const u = (lon + 180) / 360
        const v = (90 - lat) / 180

        const x = Math.floor(u * imageData.width)
        const y = Math.floor(v * imageData.height)

        const index = (y * imageData.width + x) * 4
        const r = imageData.data[index]

        if (r < 128) {
          const vec = lon2xyz(radius, lon, lat)
          positions.push(vec.x, vec.y, vec.z)
        }
      }
    }

    const positionArray = new Float32Array(positions)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positionArray, 3))
    geo.computeBoundingSphere()
    geo.boundingSphere!.radius = radius * 1.2

    setGeometry(geo)
  }, [earthImage])


  const pointMaterial = new THREE.PointsMaterial({
    map: dotTexture,
    color: new THREE.Color(0x85EFFF),
    size: 3,
    sizeAttenuation: true,
    transparent: true,
    depthWrite: false,
    opacity: 0.4,
    // blending: THREE.AdditiveBlending,
    blending: THREE.NormalBlending,
    alphaTest: 0.1,
  })

  return geometry ? (
    <points ref={pointsRef} geometry={geometry} material={pointMaterial} frustumCulled={false} />
  ) : null
}

export default EarthParticles


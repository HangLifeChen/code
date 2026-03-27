// "use client";
// import {
//   useLoader,
//   useFrame
// } from "@react-three/fiber";
// import {
//   TextureLoader,
//   Vector3,
//   Quaternion,
//   Object3D,
//   Color,
//   InstancedMesh
// } from "three";
// import { useEffect, useMemo, useRef, useState } from "react";
// import { useOpenCompute } from "@/stores";
// import { request } from "@/utils";


// export const lon2xyz = (R: number, lon: number, lat: number): Vector3 => {
//   let radLon = lon * Math.PI / 180;
//   const radLat = lat * Math.PI / 180;
//   radLon = -radLon;
//   const x = R * Math.cos(radLat) * Math.cos(radLon);
//   const y = R * Math.sin(radLat);
//   const z = R * Math.cos(radLat) * Math.sin(radLon);
//   return new Vector3(x, y, z);
// };

// interface INode {
//   geo_country_name: string;
//   geo_country_code: string;
//   latitude: number;
//   longitude: number;
//   num: number;
// }

// interface WaveRippleInstancedProps {
//   radius: number;
//   sizeScale?: number;
//   onHoverStart?: () => void;
//   onHoverEnd?: () => void;
//   // startFetchData: boolean
// }

// const WaveCircle = ({
//   radius,
//   sizeScale = 0.8,
//   onHoverStart,
//   onHoverEnd,
//   // startFetchData
// }: WaveRippleInstancedProps) => {

//   const circleTex = useLoader(TextureLoader, "/earth/circle.png");
//   const rippleTex = useLoader(TextureLoader, "/earth/wave.png");

//   const [animationStarted, setAnimationStarted] = useState(false);

//   const circleRef = useRef<InstancedMesh>(null);
//   const rippleRef = useRef<InstancedMesh>(null);
//   const tempObj = useMemo(() => new Object3D(), []);
//   const size = sizeScale ?? 1;
//   const baseSize = radius * 0.08 * size;

//   // const [hoverIndex, setHoverIndex] = useState<number | null>(null);
//   const [isClicked, setIsClicked] = useState(false);
//   const scales = useRef<Float32Array>(new Float32Array(0));

//   const [points, setPoints] = useState<INode[]>([])

//   const {
//     changeCountryClick,
//     skipGuide,
//     tempSkip,
//     curCountry
//   } = useOpenCompute();

//   const getPoints = async () => {
//     const { code, data } = await request.get('/open_compute/verifier/device/country_distribution')
//     // const { code, data } = await request.get('/open_compute/get/device_country_distribution')
//     if (code == 0) {
//       setPoints(data.active_countrys ?? [])
//     }
//   }

//   useEffect(() => {
//     if (skipGuide || tempSkip) {
//       getPoints()
//     }

//   }, [tempSkip, skipGuide])

//   useEffect(() => {
//     if (curCountry.isclose) {
//       setIsClicked(false)
//       onHoverEnd?.();
//     }
//   }, [curCountry]);

//   useEffect(() => {
//     if (!circleRef.current || !rippleRef.current || points.length === 0) return;

//     const meshCircle = circleRef.current;
//     const meshRipple = rippleRef.current;

//     points.forEach((p, i) => {
//       const pos = lon2xyz(radius * 1.001, p.longitude, p.latitude);
//       const quat = new Quaternion().setFromUnitVectors(
//         new Vector3(0, 0, 1),
//         pos.clone().normalize()
//       );

//       tempObj.position.copy(pos);
//       tempObj.quaternion.copy(quat);
//       tempObj.scale.set(baseSize, baseSize, baseSize);
//       tempObj.updateMatrix();

//       meshCircle.setMatrixAt(i, tempObj.matrix);
//       meshRipple.setMatrixAt(i, tempObj.matrix);
//     });

//     meshCircle.instanceMatrix.needsUpdate = true;
//     meshRipple.instanceMatrix.needsUpdate = true;

//     const newScales = new Float32Array(points.length);
//     for (let i = 0; i < points.length; i++) {
//       newScales[i] = 1 + Math.random();
//     }
//     scales.current = newScales;

//     setAnimationStarted(true);
//   }, [points, radius, baseSize]);

//   useFrame(() => {
//     const mesh = rippleRef.current;
//     if (!mesh || points.length === 0 || !animationStarted) return;

//     for (let i = 0; i < points.length; i++) {
//       let s = scales.current[i];
//       s += 0.007;
//       if (s > 1.5) s = 1;
//       scales.current[i] = s;

//       const pos = lon2xyz(radius * 1.001, points[i].longitude, points[i].latitude);
//       const quat = new Quaternion().setFromUnitVectors(
//         new Vector3(0, 0, 1),
//         pos.clone().normalize()
//       );

//       const factor = baseSize * s;
//       tempObj.position.copy(pos);
//       tempObj.quaternion.copy(quat);
//       tempObj.scale.set(factor, factor, factor);
//       tempObj.updateMatrix();

//       mesh.setMatrixAt(i, tempObj.matrix);
//     }

//     mesh.instanceMatrix.needsUpdate = true;
//   });

//   return (
//     <>
//       <instancedMesh
//         ref={circleRef}
//         args={[undefined, undefined, points.length]}
//         frustumCulled={false}
//       >
//         <circleGeometry args={[0.28, 32]} />
//         <meshBasicMaterial
//           map={circleTex}
//           transparent
//           color={new Color(0x3DFFFF)}
//           depthWrite={false}
//         />
//       </instancedMesh>

//       <instancedMesh
//         ref={rippleRef}
//         args={[undefined, undefined, points.length]}
//       >
//         <planeGeometry args={[0.8, 0.8]} />
//         <meshBasicMaterial
//           map={rippleTex}
//           transparent
//           depthWrite={false}
//           color={new Color(0x3DFFFF)}
//           side={2}
//         />
//       </instancedMesh>

//       {points.map((p, i) => {
//         const pos = lon2xyz(radius * 1.001, p.longitude, p.latitude);
//         const quat = new Quaternion().setFromUnitVectors(
//           new Vector3(0, 0, 1),
//           pos.clone().normalize()
//         );

//         return (
//           <mesh
//             key={`hover-${i}`}
//             position={pos}
//             quaternion={quat}
//             scale={[baseSize, baseSize, baseSize]}
//             onPointerDown={(e) => {
//               e.stopPropagation();
//               setIsClicked(true);
//               // onHoverStart?.();
//               changeCountryClick(p.geo_country_name, p.geo_country_code)
//             }}
//             onPointerOver={(e) => {
//               e.stopPropagation();
//               // if (hoverTimeout.current) {
//               //   clearTimeout(hoverTimeout.current);
//               //   hoverTimeout.current = null;
//               // }
//               // setHoverIndex(i);
//               onHoverStart?.();
//               document.body.style.cursor = "pointer";
//             }}
//             onPointerOut={(e) => {
//               e.stopPropagation();
//               // setHoverIndex(null);
//               // hoverTimeout.current = setTimeout(() => {
//               //   setHoverIndex(null);
//               // }, 300);
//               !isClicked && onHoverEnd?.();
//               document.body.style.cursor = "default";
//             }}
//           >
//             <planeGeometry args={[1, 1]} />
//             <meshBasicMaterial transparent opacity={0} />
//           </mesh>
//         );
//       })}
//     </>
//   );
// }

// export default WaveCircle

"use client";
import {
  useLoader,
  useFrame
} from "@react-three/fiber";
import {
  TextureLoader,
  Vector3,
  Quaternion,
  Object3D,
  Color,
  InstancedMesh
} from "three";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOpenCompute } from "@/stores";
import { isMobile, request } from "@/utils";

export const lon2xyz = (R: number, lon: number, lat: number): Vector3 => {
  let radLon = lon * Math.PI / 180;
  const radLat = lat * Math.PI / 180;
  radLon = -radLon;
  const x = R * Math.cos(radLat) * Math.cos(radLon);
  const y = R * Math.sin(radLat);
  const z = R * Math.cos(radLat) * Math.sin(radLon);
  return new Vector3(x, y, z);
};

interface INode {
  geo_country_name: string;
  geo_country_code: string;
  latitude: number;
  longitude: number;
  num: number;
}

interface WaveRippleInstancedProps {
  radius: number;
  sizeScale?: number;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}

const MAX_POINTS = 220;

const WaveCircle = ({
  radius,
  sizeScale = 0.8,
  onHoverStart,
  onHoverEnd,
}: WaveRippleInstancedProps) => {
  const circleTex = useLoader(TextureLoader, "/earth/circle.png");
  const rippleTex = useLoader(TextureLoader, "/earth/wave.png");

  const [animationStarted, setAnimationStarted] = useState(false);

  const circleRef = useRef<InstancedMesh>(null);
  const rippleRef = useRef<InstancedMesh>(null);
  const tempObj = useMemo(() => new Object3D(), []);
  const size = sizeScale ?? 1;
  const baseSize = radius * 0.08 * size;

  const [isClicked, setIsClicked] = useState(false);
  const scales = useRef<Float32Array>(new Float32Array(MAX_POINTS));

  const [points, setPoints] = useState<INode[]>([]);

  const {
    changeCountryClick,
    skipGuide,
    tempSkip,
    curCountry
  } = useOpenCompute();

  const getPoints = async () => {
    const { code, data } = await request.get('/open_compute/verifier/device/country_distribution');
    if (code == 0) {
      setPoints(data.active_countrys ?? []);
    }
  }

  useEffect(() => {
    if (isMobile()) {
      getPoints();
      return
    }
    if (skipGuide || tempSkip) {
      getPoints();
    }
  }, [tempSkip, skipGuide]);

  useEffect(() => {
    if (curCountry.isclose) {
      setIsClicked(false);
      onHoverEnd?.();
    }
  }, [curCountry]);

  useEffect(() => {
    if (!circleRef.current || !rippleRef.current || points.length === 0) return;

    const meshCircle = circleRef.current;
    const meshRipple = rippleRef.current;

    points.forEach((p, i) => {
      const pos = lon2xyz(radius * 1.001, p.longitude, p.latitude);
      const quat = new Quaternion().setFromUnitVectors(
        new Vector3(0, 0, 1),
        pos.clone().normalize()
      );

      tempObj.position.copy(pos);
      tempObj.quaternion.copy(quat);
      tempObj.scale.set(baseSize, baseSize, baseSize);
      tempObj.updateMatrix();

      meshCircle.setMatrixAt(i, tempObj.matrix);
      meshRipple.setMatrixAt(i, tempObj.matrix);
    });

    for (let i = points.length; i < MAX_POINTS; i++) {
      tempObj.position.set(0, 0, 0);
      tempObj.scale.set(0, 0, 0);
      tempObj.updateMatrix();
      meshCircle.setMatrixAt(i, tempObj.matrix);
      meshRipple.setMatrixAt(i, tempObj.matrix);
    }

    meshCircle.instanceMatrix.needsUpdate = true;
    meshRipple.instanceMatrix.needsUpdate = true;

    const newScales = new Float32Array(MAX_POINTS);
    for (let i = 0; i < points.length; i++) {
      newScales[i] = 1 + Math.random() * 0.2;
    }
    scales.current = newScales;

    setAnimationStarted(true);
  }, [points, radius, baseSize]);

  useFrame(() => {
    const mesh = rippleRef.current;
    if (!mesh || points.length === 0 || !animationStarted) return;

    for (let i = 0; i < points.length; i++) {
      let s = scales.current[i];
      s += 0.007;
      if (s > 1.5) s = 1;
      scales.current[i] = s;

      const pos = lon2xyz(radius * 1.001, points[i].longitude, points[i].latitude);
      const quat = new Quaternion().setFromUnitVectors(
        new Vector3(0, 0, 1),
        pos.clone().normalize()
      );

      const factor = baseSize * s;
      tempObj.position.copy(pos);
      tempObj.quaternion.copy(quat);
      tempObj.scale.set(factor, factor, factor);
      tempObj.updateMatrix();

      mesh.setMatrixAt(i, tempObj.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh
        ref={circleRef}
        args={[undefined, undefined, MAX_POINTS]}
        frustumCulled={false}
      >
        <circleGeometry args={[0.28, 32]} />
        <meshBasicMaterial
          map={circleTex}
          transparent
          color={new Color(0x3DFFFF)}
          depthWrite={false}
        />
      </instancedMesh>

      <instancedMesh
        ref={rippleRef}
        args={[undefined, undefined, MAX_POINTS]}
      >
        <planeGeometry args={[0.8, 0.8]} />
        <meshBasicMaterial
          map={rippleTex}
          transparent
          depthWrite={false}
          color={new Color(0x3DFFFF)}
          side={2}
        />
      </instancedMesh>

      {points.map((p, i) => {
        const pos = lon2xyz(radius * 1.001, p.longitude, p.latitude);
        const quat = new Quaternion().setFromUnitVectors(
          new Vector3(0, 0, 1),
          pos.clone().normalize()
        );

        return (
          <mesh
            key={`hover-${i}`}
            position={pos}
            quaternion={quat}
            scale={[baseSize, baseSize, baseSize]}
            onPointerDown={(e) => {
              e.stopPropagation();
              setIsClicked(true);
              changeCountryClick(p.geo_country_name, p.geo_country_code);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverStart?.();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              !isClicked && onHoverEnd?.();
              document.body.style.cursor = "default";
            }}
          >
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        );
      })}
    </>
  );
}

export default WaveCircle;

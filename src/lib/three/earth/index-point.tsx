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
import { Html } from "@react-three/drei";
import { request } from "@/utils";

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

const IndexPoint = ({
  radius,
  sizeScale = 0.8,
  onHoverStart,
  onHoverEnd
}: WaveRippleInstancedProps) => {

  const circleTex = useLoader(TextureLoader, "/earth/circle.png");
  const rippleTex = useLoader(TextureLoader, "/earth/wave.png");

  const [animationStarted, setAnimationStarted] = useState(false);

  const circleRef = useRef<InstancedMesh>(null);
  const rippleRef = useRef<InstancedMesh>(null);
  const tempObj = useMemo(() => new Object3D(), []);
  const size = sizeScale ?? 1;
  const baseSize = radius * 0.08 * size;

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const scales = useRef<Float32Array>(new Float32Array(0));

  const [points, setPoints] = useState<INode[]>([])

  const getPoints = async () => {
    const { code, data } = await request.get('/open_compute/get/device_country_distribution')
    if (code == 0) {
      setPoints(data.active_countrys ?? [])
    }
  }

  useEffect(() => {
    // getPoints()
  }, [])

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

    meshCircle.instanceMatrix.needsUpdate = true;
    meshRipple.instanceMatrix.needsUpdate = true;

    const newScales = new Float32Array(points.length);
    for (let i = 0; i < points.length; i++) {
      newScales[i] = 1 + Math.random();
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
        args={[undefined, undefined, points.length]}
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
        args={[undefined, undefined, points.length]}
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
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoverIndex(i);
              onHoverStart?.();
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHoverIndex(null);
              onHoverEnd?.();
              document.body.style.cursor = "default";
            }}
          >
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        );
      })}

      {points.map((p, i) => {
        if (hoverIndex !== i) return null;
        const pos = lon2xyz(radius * 1.001, p.longitude, p.latitude);

        return (
          <Html
            key={`info-${i}`}
            position={[pos.x, pos.y, pos.z]}
            style={{
              pointerEvents: "none",
              transition: "opacity 0.2s"
            }}
          >
            <div className="translate-x-4 translate-y-4">
              <div className="earth-card">
                <div className="earth-card-header">Country/Region</div>
                <div className="earth-card-location">{p.geo_country_name}</div>
                <div className="earth-card-header">Active Nodes</div>
                <div className="earth-card-nodes">{p.num}</div>
              </div>
            </div>
          </Html>
        );
      })}
    </>
  );
}

export default IndexPoint
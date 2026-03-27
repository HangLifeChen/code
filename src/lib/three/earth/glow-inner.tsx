import { useLoader } from '@react-three/fiber';
import { AdditiveBlending, TextureLoader } from 'three';
import { Billboard } from '@react-three/drei';
import { useControls } from 'leva';
// import { useControls } from 'leva';

interface InnerGlowProps {
  radius: number;
}

export default function InnerGlowBillboard({ radius }: InnerGlowProps) {
  const texture = useLoader(TextureLoader, '/earth/inner.png');

  // const { opacity, scale, color } = useControls('innerLight', {
  //   opacity: { value: 0.69, min: 0, max: 1, step: 0.01 },
  //   scale: { value: 2.74, min: 0.1, max: 5, step: 0.01 },
  //   color: { value: '#00bcff' },
  // });

  return (
    <Billboard position={[0, 0, 0.02]}>
      {/* <mesh scale={[radius * scale, radius * scale, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={opacity}
          depthWrite={false}
          depthTest={false}
          color={color}
          blending={AdditiveBlending}
        />
      </mesh> */}
      <mesh scale={[radius * 2.74, radius * 2.74, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.69}
          depthWrite={false}
          depthTest={false}
          color={'#00bcff'}
          blending={AdditiveBlending}
        />
      </mesh>
    </Billboard>
  );
}

import { useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import { Billboard } from '@react-three/drei';
import { useControls } from 'leva';
// import { useControls } from 'leva';

interface EarthGlowProps {
  radius: number;
}

export default function EarthGlow({ radius }: EarthGlowProps) {

  const texture = useLoader(TextureLoader, '/earth/glow1.png');

  // const { glowColor, glowOpacity, glowScale } = useControls('outerLight', {
  //   glowColor: { value: '#077ca6' },
  //   glowOpacity: { value: 0.36, min: 0, max: 1, step: 0.01 },
  //   glowScale: { value: 3.2, min: 2, max: 5, step: 0.1 },
  // });

  return (
    <Billboard>
      {/* <mesh scale={[radius * glowScale, radius * glowScale, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={texture}
          color={glowColor}
          transparent
          opacity={glowOpacity}
          depthWrite={false}
        />
      </mesh> */}

      <mesh scale={[radius * 3.2, radius * 3.2, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={texture}
          color={'#0984b0'}
          transparent
          opacity={0.57}
          depthWrite={false}
        />
      </mesh>
    </Billboard>
  );
}


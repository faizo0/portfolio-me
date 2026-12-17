import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SpaceEnvironment() {
  const starsRef = useRef<THREE.Points>(null);

  // Generate random starfield
  const starCount = 1500;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    const colorRed = new THREE.Color('#FF2020');
    const colorWhite = new THREE.Color('#FFFFFF');
    const colorGrey = new THREE.Color('#777777');

    for (let i = 0; i < starCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;

      const rand = Math.random();
      const chosenColor = rand > 0.8 ? colorRed : rand > 0.4 ? colorWhite : colorGrey;
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }
    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.03;
      starsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 20, 15]} intensity={1.5} color="#FF2020" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8B0000" />
      
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Grid Floor */}
      <gridHelper args={[60, 60, '#FF2020', '#111111']} position={[0, -5, 0]} />
    </>
  );
}

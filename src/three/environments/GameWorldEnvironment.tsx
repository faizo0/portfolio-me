import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function GameWorldEnvironment() {
  const gridRef = useRef<THREE.GridHelper>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (gridRef.current) {
      gridRef.current.position.z = (gridRef.current.position.z + delta * 2) % 2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 5, 35]} />

      {/* Cinematic Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[15, 25, 10]} intensity={2.0} color="#FF2020" castShadow />
      <pointLight position={[0, 10, -5]} intensity={3.5} color="#FF2020" distance={30} />
      <pointLight position={[-15, 5, 10]} intensity={1.5} color="#8B0000" distance={25} />
      <pointLight position={[15, 5, 10]} intensity={1.5} color="#8B0000" distance={25} />

      {/* Central Platform */}
      <group position={[0, -2, 0]}>
        {/* Main Circular Platform */}
        <mesh receiveShadow>
          <cylinderGeometry args={[8, 9, 1, 64]} />
          <meshStandardMaterial
            color="#0b0b0b"
            metalness={0.9}
            roughness={0.2}
            color-space="srgb"
          />
        </mesh>

        {/* Platform Glowing Rim */}
        <mesh position={[0, 0.51, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[7.8, 8, 64]} />
          <meshBasicMaterial color="#FF2020" side={THREE.DoubleSide} />
        </mesh>

        {/* Inner Tech Ring */}
        <group ref={ringRef} position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh>
            <ringGeometry args={[5, 5.2, 32]} />
            <meshBasicMaterial color="#8B0000" wireframe />
          </mesh>
        </group>
      </group>

      {/* Massive Black Metallic Architectural Monoliths (Pillars) */}
      <group>
        {/* Pillar 1 */}
        <mesh position={[-12, 5, -10]} castShadow receiveShadow>
          <boxGeometry args={[3, 20, 3]} />
          <meshStandardMaterial color="#080808" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Pillar 1 Neon Strip */}
        <mesh position={[-10.4, 5, -10]}>
          <boxGeometry args={[0.1, 18, 0.2]} />
          <meshBasicMaterial color="#FF2020" />
        </mesh>

        {/* Pillar 2 */}
        <mesh position={[12, 5, -10]} castShadow receiveShadow>
          <boxGeometry args={[3, 22, 3]} />
          <meshStandardMaterial color="#080808" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Pillar 2 Neon Strip */}
        <mesh position={[10.4, 5, -10]}>
          <boxGeometry args={[0.1, 20, 0.2]} />
          <meshBasicMaterial color="#FF2020" />
        </mesh>

        {/* Pillar 3 (Background Center) */}
        <mesh position={[0, 8, -18]} castShadow receiveShadow>
          <boxGeometry args={[6, 28, 4]} />
          <meshStandardMaterial color="#060606" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Pillar 3 Neon Core */}
        <mesh position={[0, 8, -15.9]}>
          <boxGeometry args={[0.4, 24, 0.2]} />
          <meshBasicMaterial color="#FF2020" />
        </mesh>
      </group>

      {/* Cyber Grid Floor */}
      <gridHelper
        ref={gridRef}
        args={[80, 80, '#FF2020', '#111111']}
        position={[0, -2, 0]}
      />
    </>
  );
}

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FaizanCharacter() {
  const groupRef = useRef<THREE.Group>(null);
  const visorRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Natural idle breathing and floating
      groupRef.current.position.y = -1 + Math.sin(time * 2) * 0.08;
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.05;
    }
    if (visorRef.current) {
      // Pulsing visor glow
      (visorRef.current.material as THREE.MeshBasicMaterial).opacity = 0.7 + Math.sin(time * 4) * 0.3;
    }
    if (coreRef.current) {
      coreRef.current.rotation.z += 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]} scale={[0.9, 0.9, 0.9]}>
      {/* Cybernetic Boots / Base */}
      <mesh position={[-0.3, 0.2, 0]} castShadow>
        <boxGeometry args={[0.35, 0.4, 0.5]} />
        <meshStandardMaterial color="#0b0b0b" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.3, 0.2, 0]} castShadow>
        <boxGeometry args={[0.35, 0.4, 0.5]} />
        <meshStandardMaterial color="#0b0b0b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Lower Torso / Suit */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.7, 0.8, 0.4]} />
        <meshStandardMaterial color="#111111" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Upper Torso & Chest Armor */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <boxGeometry args={[1.0, 1.0, 0.55]} />
        <meshStandardMaterial color="#080808" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Glowing Chest Core */}
      <mesh ref={coreRef} position={[0, 1.6, 0.29]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshBasicMaterial color="#FF2020" />
      </mesh>

      {/* Shoulders */}
      <mesh position={[-0.65, 1.9, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#151515" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.65, 1.9, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#151515" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Head / Helmet */}
      <mesh position={[0, 2.5, 0]} castShadow>
        <boxGeometry args={[0.6, 0.65, 0.6]} />
        <meshStandardMaterial color="#0e0e0e" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Neon Red Visor */}
      <mesh ref={visorRef} position={[0, 2.5, 0.31]}>
        <boxGeometry args={[0.45, 0.15, 0.05]} />
        <meshBasicMaterial color="#FF2020" transparent />
      </mesh>

      {/* Character Point Light */}
      <pointLight position={[0, 2, 0.5]} intensity={1.5} color="#FF2020" distance={5} />
    </group>
  );
}

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ContactZoneEnvironment() {
  const commHubRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (commHubRef.current) {
      commHubRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group position={[0, 0, -65]}>
      {/* Floor Grid */}
      <gridHelper args={[70, 70, '#FF2020', '#1a0505']} position={[0, -2, 0]} />

      {/* Central Holographic Communication Beacon */}
      <group ref={commHubRef} position={[0, 1, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[2.5, 3, 0.4, 32]} />
          <meshStandardMaterial color="#0b0b0b" metalness={0.95} roughness={0.1} />
        </mesh>
        
        {/* Floating Holographic Ring Beacons */}
        <mesh position={[0, 2.5, 0]}>
          <torusGeometry args={[2.2, 0.08, 16, 64]} />
          <meshBasicMaterial color="#FF2020" />
        </mesh>
        <mesh position={[0, 4.5, 0]}>
          <torusGeometry args={[1.5, 0.06, 16, 64]} />
          <meshBasicMaterial color="#FF2020" />
        </mesh>
      </group>

      {/* Massive Dark Monolith Walls */}
      <mesh position={[-14, 8, -5]} castShadow receiveShadow>
        <boxGeometry args={[4, 25, 12]} />
        <meshStandardMaterial color="#060606" metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[14, 8, -5]} castShadow receiveShadow>
        <boxGeometry args={[4, 25, 12]} />
        <meshStandardMaterial color="#060606" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Cinematic Lighting */}
      <pointLight position={[0, 8, 0]} intensity={4.5} color="#FF2020" distance={30} />
      <pointLight position={[-10, 6, -5]} intensity={2.0} color="#8B0000" distance={20} />
      <pointLight position={[10, 6, -5]} intensity={2.0} color="#8B0000" distance={20} />
    </group>
  );
}

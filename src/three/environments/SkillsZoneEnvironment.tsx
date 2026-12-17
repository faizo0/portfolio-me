import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SkillsZoneEnvironment() {
  const holoRingRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (holoRingRef.current) {
      holoRingRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group position={[0, 0, -28]}>
      {/* Chamber Floor Grid */}
      <gridHelper args={[50, 50, '#FF2020', '#1a0505']} position={[0, -2, 0]} />

      {/* Dark Metallic Server Towers (Left & Right) */}
      <mesh position={[-10, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 20, 4]} />
        <meshStandardMaterial color="#080808" metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[10, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 20, 4]} />
        <meshStandardMaterial color="#080808" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Holographic Projection Base */}
      <group position={[0, -1.9, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <ringGeometry args={[4, 4.5, 32]} />
          <meshBasicMaterial color="#FF2020" side={THREE.DoubleSide} />
        </mesh>
        
        {/* Rotating Holographic Ring */}
        <group ref={holoRingRef} position={[0, 0.5, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.5, 0.08, 16, 64]} />
            <meshBasicMaterial color="#FF2020" wireframe />
          </mesh>
        </group>
      </group>

      {/* Overhead Tech Gantry */}
      <mesh position={[0, 14, 0]}>
        <boxGeometry args={[24, 1, 6]} />
        <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Point lights for tech chamber illumination */}
      <pointLight position={[0, 8, 0]} intensity={3.0} color="#FF2020" distance={20} />
      <pointLight position={[-8, 4, 0]} intensity={1.5} color="#8B0000" distance={15} />
      <pointLight position={[8, 4, 0]} intensity={1.5} color="#8B0000" distance={15} />
    </group>
  );
}

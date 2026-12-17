import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ProjectsZoneEnvironment() {
  const portalFramesRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (portalFramesRef.current) {
      portalFramesRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group position={[0, 0, -45]}>
      {/* Floor Grid */}
      <gridHelper args={[60, 60, '#FF2020', '#1a0505']} position={[0, -2, 0]} />

      {/* Massive Overhead Portal Gantry */}
      <mesh position={[0, 16, 0]}>
        <boxGeometry args={[30, 1.5, 8]} />
        <meshStandardMaterial color="#050505" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* 4 Futuristic Project Portal Arches */}
      <group ref={portalFramesRef}>
        {[-9, -3, 3, 9].map((xOffset, i) => (
          <group key={i} position={[xOffset, 4, 0]}>
            {/* Metallic Arch Frame */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[4.5, 8, 0.8]} />
              <meshStandardMaterial color="#0d0d0d" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Glowing Red Neon Border */}
            <mesh position={[0, 0, 0.42]}>
              <boxGeometry args={[4.2, 7.7, 0.05]} />
              <meshBasicMaterial color="#FF2020" wireframe />
            </mesh>
          </group>
        ))}
      </group>

      {/* Cinematic Lighting */}
      <pointLight position={[0, 10, -5]} intensity={4.0} color="#FF2020" distance={25} />
      <pointLight position={[-12, 5, 0]} intensity={2.0} color="#8B0000" distance={20} />
      <pointLight position={[12, 5, 0]} intensity={2.0} color="#8B0000" distance={20} />
    </group>
  );
}

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FloatingSkillObjects() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 2, -28]}>
      {/* Orbiting Tech Nodes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 6;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
          <group key={i} position={[x, Math.sin(i) * 2, z]}>
            <mesh>
              <icosahedronGeometry args={[0.6, 0]} />
              <meshStandardMaterial
                color="#0f0f0f"
                emissive="#FF2020"
                emissiveIntensity={0.5}
                metalness={0.9}
                roughness={0.1}
                wireframe
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

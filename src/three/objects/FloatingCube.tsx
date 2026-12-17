import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FloatingCube() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x += delta * 0.4;
      wireframeRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Inner Glowing Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#050505"
          emissive="#FF2020"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Outer Wireframe Cage */}
      <lineSegments ref={wireframeRef}>
        <icosahedronGeometry args={[2.3, 1]} />
        <lineBasicMaterial color="#FF2020" linewidth={2} />
      </lineSegments>
    </group>
  );
}

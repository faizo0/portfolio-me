import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FloatingStructures() {
  const groupRef = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);

  // Floating geometric crystals/objects
  const crystalData = useMemo(() => {
    return Array.from({ length: 12 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 24,
        Math.random() * 8 + 1,
        (Math.random() - 0.5) * 20 - 4
      ] as [number, number, number],
      rotationSpeed: [
        (Math.random() - 0.5) * 1,
        (Math.random() - 0.5) * 1,
        (Math.random() - 0.5) * 1
      ] as [number, number, number],
      scale: Math.random() * 0.8 + 0.4,
      type: Math.random() > 0.5 ? 'octahedron' : 'box'
    }));
  }, []);

  // Ambient Floating Dust / Red Particles
  const dustCount = 800;
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = Math.random() * 15 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const data = crystalData[i];
        if (data) {
          child.rotation.x += data.rotationSpeed[0] * delta;
          child.rotation.y += data.rotationSpeed[1] * delta;
          child.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
        }
      });
    }

    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <>
      {/* Floating Geometric Structures */}
      <group ref={groupRef}>
        {crystalData.map((data, index) => (
          <mesh key={index} position={data.position} scale={data.scale} castShadow>
            {data.type === 'octahedron' ? (
              <octahedronGeometry args={[1, 0]} />
            ) : (
              <boxGeometry args={[1.2, 1.2, 1.2]} />
            )}
            <meshStandardMaterial
              color="#0d0d0d"
              emissive="#FF2020"
              emissiveIntensity={0.25}
              metalness={0.9}
              roughness={0.2}
              wireframe={Math.random() > 0.6}
            />
          </mesh>
        ))}
      </group>

      {/* Ambient Red Floating Dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#FF2020"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

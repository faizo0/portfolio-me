import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function EnergyPortal() {
  const portalRingRef = useRef<THREE.Mesh>(null);
  const innerVortexRef = useRef<THREE.Points>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  // Generate swirling vortex particles
  const particleCount = 600;
  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const sca = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = Math.sin(theta) * radius;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1;
      sca[i] = Math.random() * 0.08 + 0.02;
    }
    return [pos, sca];
  }, []);

  useFrame((_, delta) => {
    if (portalRingRef.current) {
      portalRingRef.current.rotation.z -= delta * 0.5;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.3;
    }
    if (innerVortexRef.current) {
      innerVortexRef.current.rotation.z += delta * 1.2;
    }
  });

  return (
    <group position={[0, 3, -8]}>
      {/* Outer Metallic Ring Frame */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[4.2, 0.3, 16, 64]} />
        <meshStandardMaterial
          color="#151515"
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* Glowing Neon Red Portal Torus */}
      <mesh ref={portalRingRef}>
        <torusGeometry args={[3.8, 0.15, 16, 64]} />
        <meshBasicMaterial color="#FF2020" />
      </mesh>

      {/* Inner Energy Vortex Disc */}
      <mesh>
        <circleGeometry args={[3.7, 32]} />
        <meshBasicMaterial color="#8B0000" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Swirling Red Energy Particles */}
      <points ref={innerVortexRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#FF2020"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Portal Core Point Light */}
      <pointLight intensity={5} distance={15} color="#FF2020" />
    </group>
  );
}

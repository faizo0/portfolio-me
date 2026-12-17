import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { GameWorldEnvironment } from '../../three/environments/GameWorldEnvironment';
import { EnergyPortal } from '../../three/objects/EnergyPortal';
import { FloatingStructures } from '../../three/objects/FloatingStructures';
import { TacticalPlayerCharacter } from '../../three/objects/TacticalPlayerCharacter';
import { SkillsZoneEnvironment } from '../../three/environments/SkillsZoneEnvironment';
import { FloatingSkillObjects } from '../../three/objects/FloatingSkillObjects';
import { ProjectsZoneEnvironment } from '../../three/environments/ProjectsZoneEnvironment';
import { ContactZoneEnvironment } from '../../three/environments/ContactZoneEnvironment';
import { useMousePosition } from '../../hooks/useMousePosition';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

function HybridCameraRig({ playerPos }: { playerPos: THREE.Vector3 }) {
  const { camera } = useThree();
  const { normalizedX, normalizedY } = useMousePosition();
  const scrollProgress = useRef(0);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: '#app-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5,
      onUpdate: (self) => {
        scrollProgress.current = self.progress;
      }
    });

    return () => {
      st.kill();
    };
  }, []);

  useFrame((_, delta) => {
    const p = scrollProgress.current;
    const basePos = new THREE.Vector3();
    const baseLook = new THREE.Vector3();

    if (p < 0.25) {
      // Waypoint 1: Hero View
      const t = p * 4;
      basePos.lerpVectors(
        new THREE.Vector3(playerPos.x, playerPos.y + 3.0, playerPos.z + 7.5),
        new THREE.Vector3(0, 4, -10),
        t
      );
      baseLook.lerpVectors(
        playerPos.clone().add(new THREE.Vector3(0, 1.5, 0)),
        new THREE.Vector3(0, 2, -18),
        t
      );
    } else if (p < 0.5) {
      // Waypoint 2: Skills Zone
      const t = (p - 0.25) * 4;
      basePos.lerpVectors(
        new THREE.Vector3(0, 4, -10),
        new THREE.Vector3(0, 5, -24),
        t
      );
      baseLook.lerpVectors(
        new THREE.Vector3(0, 2, -18),
        new THREE.Vector3(0, 2, -28),
        t
      );
    } else if (p < 0.75) {
      // Waypoint 3: Projects Zone
      const t = (p - 0.5) * 4;
      basePos.lerpVectors(
        new THREE.Vector3(0, 5, -24),
        new THREE.Vector3(0, 6, -42),
        t
      );
      baseLook.lerpVectors(
        new THREE.Vector3(0, 2, -28),
        new THREE.Vector3(0, 3, -45),
        t
      );
    } else {
      // Waypoint 4: Contact Zone
      const t = (p - 0.75) * 4;
      basePos.lerpVectors(
        new THREE.Vector3(0, 6, -42),
        new THREE.Vector3(0, 5, -60),
        Math.min(t, 1)
      );
      baseLook.lerpVectors(
        new THREE.Vector3(0, 3, -45),
        new THREE.Vector3(0, 2, -65),
        Math.min(t, 1)
      );
    }

    const offsetX = normalizedX * 1.5;
    const offsetY = normalizedY * 0.8;

    const targetCameraPos = new THREE.Vector3(
      basePos.x + offsetX,
      basePos.y + offsetY,
      basePos.z
    );

    camera.position.lerp(targetCameraPos, delta * 4);
    camera.lookAt(baseLook);
  });

  return null;
}

export function SceneCanvas() {
  const [playerPosition, setPlayerPosition] = useState(new THREE.Vector3(0, 0, 0));

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 3.5, 7.5], fov: 60 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <HybridCameraRig playerPos={playerPosition} />
        <GameWorldEnvironment />
        <EnergyPortal />
        <FloatingStructures />
        <SkillsZoneEnvironment />
        <FloatingSkillObjects />
        <ProjectsZoneEnvironment />
        <ContactZoneEnvironment />
        <TacticalPlayerCharacter onPositionUpdate={setPlayerPosition} />
      </Canvas>
    </div>
  );
}

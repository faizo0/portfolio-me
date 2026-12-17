import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

interface TacticalPlayerCharacterProps {
  onPositionUpdate?: (pos: THREE.Vector3) => void;
}

const SOLDIER_URL = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Soldier.glb';

export function TacticalPlayerCharacter({ onPositionUpdate }: TacticalPlayerCharacterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(SOLDIER_URL);
  const { actions } = useAnimations(animations, groupRef);

  const positionRef = useRef(new THREE.Vector3(0, -1, 0));
  const rotationRef = useRef(0);
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const [currentAnim, setCurrentAnim] = useState<string>('Idle');

  useEffect(() => {
    // Complete removal of any red or black shades.
    // Apply pure cream white, light beige, khaki, olive green, and natural brown.
    let meshIndex = 0;
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          
          // Clear any baked textures that might carry red/dark tints
          mat.map = null;
          mat.emissive = new THREE.Color(0x000000);
          mat.emissiveIntensity = 0;

          if (meshIndex === 0) {
            // Head / Skin
            mat.color.set('#f5d6c6'); // Natural bright skin tone
            mat.roughness = 0.5;
            mat.metalness = 0.0;
          } else if (meshIndex === 1 || meshIndex === 2) {
            // Jacket (Cream White / Light Beige)
            mat.color.set('#f4ebd0'); 
            mat.roughness = 0.7;
            mat.metalness = 0.05;
          } else if (meshIndex === 3 || meshIndex === 4) {
            // Tactical Vest (Olive Green)
            mat.color.set('#6b705c'); 
            mat.roughness = 0.8;
            mat.metalness = 0.1;
          } else if (meshIndex === 5) {
            // Cargo Trousers (Khaki)
            mat.color.set('#d4a373'); 
            mat.roughness = 0.85;
            mat.metalness = 0.05;
          } else {
            // Boots & Gloves (Natural Brown)
            mat.color.set('#7f5539'); 
            mat.roughness = 0.6;
            mat.metalness = 0.1;
          }

          mesh.material = mat;
          meshIndex++;
        }
      }
    });
  }, [scene]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    const action = actions[currentAnim];
    if (action) {
      action.reset().fadeIn(0.2).play();
      return () => {
        action.fadeOut(0.2);
      };
    }
  }, [actions, currentAnim]);

  useFrame((_, delta) => {
    const speed = 5;
    const rotSpeed = 4;
    const moveDir = new THREE.Vector3();

    if (keysPressed.current['w'] || keysPressed.current['arrowup']) moveDir.z -= 1;
    if (keysPressed.current['s'] || keysPressed.current['arrowdown']) moveDir.z += 1;
    if (keysPressed.current['a'] || keysPressed.current['arrowleft']) moveDir.x -= 1;
    if (keysPressed.current['d'] || keysPressed.current['arrowright']) moveDir.x += 1;

    const isMoving = moveDir.lengthSq() > 0;
    const desiredAnim = isMoving ? 'Run' : 'Idle';

    if (currentAnim !== desiredAnim) {
      setCurrentAnim(desiredAnim);
    }

    if (isMoving) {
      moveDir.normalize();
      const targetRotation = Math.atan2(moveDir.x, moveDir.z);
      rotationRef.current = THREE.MathUtils.lerp(rotationRef.current, targetRotation, rotSpeed * delta);

      const velocity = moveDir.multiplyScalar(speed * delta);
      positionRef.current.add(velocity);

      positionRef.current.x = THREE.MathUtils.clamp(positionRef.current.x, -10, 10);
      positionRef.current.z = THREE.MathUtils.clamp(positionRef.current.z, -10, 10);
    }

    if (groupRef.current) {
      groupRef.current.position.copy(positionRef.current);
      groupRef.current.rotation.y = rotationRef.current;

      if (onPositionUpdate) {
        onPositionUpdate(positionRef.current);
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]} scale={[1.7, 1.7, 1.7]}>
      <primitive object={scene} />
      {/* Dedicated Neutral White Fill Light to prevent environment red tint */}
      <pointLight position={[0, 2.5, 1.5]} intensity={3.0} color="#ffffff" distance={6} />
    </group>
  );
}

useGLTF.preload(SOLDIER_URL);

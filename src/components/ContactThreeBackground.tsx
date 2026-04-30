/ / @ts-nocheck
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Scene({ mouse }: { mouse: { x: number; y: number } }) {
  const group = useRef<THREE.Group | null>(null);
  const glow = useRef<THREE.Mesh | null>(null);
  const wire = useRef<THREE.Mesh | null>(null);

  const positions = useMemo(() => {
    const count = 2200;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = THREE.MathUtils.randFloat(2.6, 8.8);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(THREE.MathUtils.randFloatSpread(2));
      arr[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (group.current) {
      group.current.rotation.y += delta * 0.08;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.y * 0.18 + Math.sin(t * 0.18) * 0.06,
        0.05
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        mouse.x * 0.16,
        0.05
      );
    }

    // Subtle camera parallax for depth
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouse.x * 0.55,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      mouse.y * 0.42,
      0.04
    );
    state.camera.lookAt(0, 0, 0);

    if (glow.current) {
      glow.current.scale.setScalar(1.08 + Math.sin(t * 0.9) * 0.015);
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.06;
    }
  });

  return (
    <group ref={group}>
      <Points positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#60A5FA"
          size={0.018}
          depthWrite={false}
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      <mesh ref={glow} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.35, 2]} />
        <meshPhysicalMaterial
          color="#0B1220"
          roughness={0.15}
          metalness={0.35}
          transmission={0.25}
          thickness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.22}
          emissive="#3B82F6"
          emissiveIntensity={0.55}
        />
      </mesh>

      <mesh ref={wire} position={[0, 0, 0]} scale={1.02}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={0.55}
          transparent
          opacity={0.18}
          wireframe
        />
      </mesh>

      <ambientLight intensity={0.6} />
      <pointLight position={[6, 4, 4]} intensity={16} color="#60A5FA" />
      <pointLight position={[-6, -2, 5]} intensity={10} color="#8B5CF6" />
    </group>
  );
}

export function ContactThreeBackground() {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 8], fov: 42, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onPointerMove={(e) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          mouse.current.x = nx;
          mouse.current.y = -ny;
        }}
      >
        <color attach="background" args={["#0A0A0F"]} />
        <fog attach="fog" args={["#0A0A0F", 7, 16]} />
        <Scene mouse={mouse.current} />
      </Canvas>
    </div>
  );
}


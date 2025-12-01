"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cn } from "@/lib/utils";
import { OrbitControls } from "@react-three/drei";


export interface AbstractModShadersProps extends React.HTMLAttributes<HTMLDivElement> {
  speed?: number;
  rotationSpeed?: number;
  lightIntensity?: number;
  fogDensity?: number;
}

function ShaderObject({
  speed = 1.0,
  rotationSpeed = 1.0,
}: Pick<AbstractModShadersProps, "speed" | "rotationSpeed">) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002 * rotationSpeed;
      meshRef.current.rotation.y += 0.003 * rotationSpeed;
    }
  });

  return (
    <>
    <mesh ref={meshRef}>
    
      <torusKnotGeometry args={[1, 0.2, 128, 32]} />
      <meshStandardMaterial
        color="#00ff88"
        emissive="#00ffcc"
        emissiveIntensity={speed * 1}
        metalness={1}
        roughness={0}
      />
    <OrbitControls />
    </mesh>
    </>
  );
}

export const AbstractModShaders = React.forwardRef<HTMLDivElement, AbstractModShadersProps>(
  (
    {
      className,
      speed = 1.0,
      rotationSpeed = 1.0,
      lightIntensity = 2.0,
      fogDensity = 0.5,
      ...props
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn("relative w-full h-full", className)} {...props}>
        <Canvas
          camera={{ position: [0, 0, 4], fov: 75 }}
          style={{ width: "100%", height: "100%" }}
        >
          <color attach="background" args={["#000000"]} />
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={lightIntensity} />
          <ShaderObject speed={speed} rotationSpeed={rotationSpeed} />
          <fog attach="fog" args={["#000", 1, 10 * fogDensity]} />
        </Canvas>
      </div>
    );
  }
);

AbstractModShaders.displayName = "AbstractModShaders";

export default AbstractModShaders;

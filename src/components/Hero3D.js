"use client";
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera, MeshWobbleMaterial } from '@react-three/drei';
import { useRef } from 'react';

function ArchitecturalModel() {
  const mesh = useRef();
  useFrame((state) => {
    mesh.current.rotation.y += 0.005;
  });

  return (
    <group ref={mesh}>
      {/* Central Glass Pillar */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 4, 1.5]} />
        <MeshDistortMaterial color="#C5A059" speed={2} distort={0.1} opacity={0.3} transparent />
      </mesh>
      {/* Floating Gold Frames */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0, i - 2, 0]} rotation={[0, i * 0.5, 0]}>
          <boxGeometry args={[2.5, 0.05, 2.5]} />
          <meshStandardMaterial color="#C5A059" metalness={1} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0 }}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#C5A059" />
        <ArchitecturalModel />
      </Canvas>
    </Box>
  );
}

import { Box } from '@mui/material';
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = ({ count = 200 }) => {
    const points = useMemo(() => {
        const p = new Array(count).fill(0).map(() => (Math.random() - 0.5) * 20);
        return new Float32Array(p);
    }, [count]);

    const ref = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        ref.current.rotation.y = time * 0.05;
        ref.current.rotation.x = time * 0.02;
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count / 3}
                    array={points}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial size={0.05} color="#ff3333" transparent opacity={0.4} sizeAttenuation />
        </points>
    );
};

const FluidShape = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = Math.sin(time / 4);
        meshRef.current.rotation.y = Math.sin(time / 2);
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere ref={meshRef} args={[1, 100, 100]} scale={2.4}>
                <MeshDistortMaterial
                    color="#0a0a0a"
                    speed={2}
                    distort={0.4}
                    roughness={0.1}
                    metalness={0.9}
                />
            </Sphere>
        </Float>
    );
};

const ShopBackground3D = () => {
    return (
        <div className="shop-3d-bg">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#ff3333" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                <FluidShape />
                <ParticleField count={1500} />
            </Canvas>
        </div>
    );
};

export default ShopBackground3D;

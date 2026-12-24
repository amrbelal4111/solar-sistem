import { Billboard, Html, Line, OrbitControls, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { Suspense, useMemo, useRef, useState } from "react";
import { planets, sun } from "../data/planets";

function OrbitRing({ radius }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return pts;
  }, [radius]);
  return <Line points={points} color="#6b7ca8" lineWidth={0.45} transparent opacity={0.24} />;
}

function Planet({ data, paused, speed, onSelect }) {
  const orbitRef = useRef();
  const planetRef = useRef();
  const [hovered, setHovered] = useState(false);
  const startAngle = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state, delta) => {
    if (!paused && orbitRef.current) orbitRef.current.rotation.y += data.speed * speed * delta * 10;
    if (!paused && planetRef.current) planetRef.current.rotation.y += data.rotationSpeed * speed * delta * 18;
  });

  return (
    <group rotation={[0, startAngle, 0]} ref={orbitRef}>
      <group position={[data.distance, 0, 0]}>
        <mesh
          ref={planetRef}
          rotation={[data.tilt || 0, 0, 0]}
          scale={hovered ? 1.12 : 1}
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
          onClick={(e) => { e.stopPropagation(); onSelect(data); }}
        >
          <sphereGeometry args={[data.radius, 64, 64]} />
          <meshStandardMaterial
            color={data.color}
            roughness={0.72}
            metalness={0.06}
            emissive={data.color}
            emissiveIntensity={hovered ? 0.14 : 0.03}
          />
          <mesh scale={1.006}>
            <sphereGeometry args={[data.radius, 48, 48]} />
            <meshStandardMaterial color={data.secondary} transparent opacity={0.16} wireframe />
          </mesh>
          {data.rings && (
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[data.radius * 1.35, data.radius * 2.15, 96]} />
              <meshBasicMaterial color={data.color} transparent opacity={0.5} side={THREE.DoubleSide} />
            </mesh>
          )}
        </mesh>

        {data.moon && (
          <MoonObject data={data.moon} paused={paused} speed={speed} />
        )}

        <Billboard position={[0, data.radius + 0.75, 0]}>
          <Html center distanceFactor={15} style={{ pointerEvents: "none" }}>
            <div className={`planet-label ${hovered ? "is-visible" : ""}`}>
              <span>{data.name}</span>
              <small>{data.distanceText}</small>
            </div>
          </Html>
        </Billboard>
      </group>
    </group>
  );
}

function MoonObject({ data, paused, speed }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!paused && ref.current) ref.current.rotation.y += data.speed * speed * delta * 20;
  });
  return (
    <group ref={ref}>
      <mesh position={[data.distance, 0, 0]}>
        <sphereGeometry args={[data.size, 24, 24]} />
        <meshStandardMaterial color={data.color} roughness={1} />
      </mesh>
    </group>
  );
}

function Sun({ paused, onSelect }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!paused && ref.current) ref.current.rotation.y += sun.rotationSpeed * delta * 20;
  });
  return (
    <group>
      <mesh ref={ref} onClick={(e) => { e.stopPropagation(); onSelect(sun); }}
        onPointerOver={() => document.body.style.cursor = "pointer"}
        onPointerOut={() => document.body.style.cursor = "default"}>
        <sphereGeometry args={[sun.radius, 72, 72]} />
        <meshBasicMaterial color="#ff9d28" />
      </mesh>
      <mesh scale={1.08}>
        <sphereGeometry args={[sun.radius, 48, 48]} />
        <meshBasicMaterial color="#ffbb46" transparent opacity={0.12} wireframe />
      </mesh>
      <pointLight intensity={680} distance={120} decay={1.8} color="#ffd2a1" />
      <Sparkles count={80} scale={8} size={3} speed={0.45} color="#ffb84d" />
    </group>
  );
}

function Scene({ paused, speed, onSelect }) {
  return (
    <>
      <color attach="background" args={["#02030a"]} />
      <fog attach="fog" args={["#02030a", 24, 85]} />
      <ambientLight intensity={0.12} />
      <Stars radius={95} depth={50} count={5000} factor={4} saturation={0.25} fade speed={0.35} />
      <Sparkles count={250} scale={[70, 28, 70]} size={1} speed={0.15} opacity={0.25} />
      <group rotation={[0.08, 0, 0]}>
        <Sun paused={paused} onSelect={onSelect} />
        {planets.map((planet) => <OrbitRing key={`orbit-${planet.id}`} radius={planet.distance} />)}
        {planets.map((planet) => <Planet key={planet.id} data={planet} paused={paused} speed={speed} onSelect={onSelect} />)}
      </group>
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={8}
        maxDistance={55}
        autoRotate={!paused}
        autoRotateSpeed={0.18 * speed}
        dampingFactor={0.045}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI - 0.35}
      />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.68} mipmapBlur intensity={1.1} />
        <Vignette eskil={false} offset={0.12} darkness={0.75} />
      </EffectComposer>
    </>
  );
}

export default function SolarScene(props) {
  return (
    <div className="absolute inset-0">
      <Canvas dpr={[1, 1.65]} camera={{ position: [0, 15, 29], fov: 48 }} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <Scene {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}

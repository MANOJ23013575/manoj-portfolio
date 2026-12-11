import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  MeshTransmissionMaterial,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import type { SkillCoreCategory, SkillNodeItem } from '../../config/skillsConfig';
import { getTechLogoTexture } from './techSvgTextures';

interface DeveloperCoreSceneProps {
  category: SkillCoreCategory;
  selectedSkillId: string | null;
  hoveredSkillId: string | null;
  isDark: boolean;
  isActive: boolean;
  reducedMotion: boolean;
  onSelectSkill: (skillId: string | null) => void;
  onHoverSkill: (skillId: string | null) => void;
}

/* ---------- WebGL Support Detection & Error Boundary ---------- */

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface CanvasErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

export class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/* ---------- Orbiting Technology Medallion Node ---------- */

interface TechNodeProps {
  skill: SkillNodeItem;
  index: number;
  total: number;
  categoryKey: string;
  isSelected: boolean;
  isHovered: boolean;
  hasAnySelection: boolean;
  isDark: boolean;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

function TechOrbitalNode({
  skill,
  index,
  total,
  categoryKey,
  isSelected,
  isHovered,
  hasAnySelection,
  isDark,
  reducedMotion,
  onSelect,
  onHover,
}: TechNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const faceRef = useRef<THREE.Mesh>(null);
  const rimRef = useRef<THREE.Mesh>(null);
  const frozenPhaseRef = useRef<number>(0);
  const entryProgressRef = useRef<number>(0);
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const cameraLocalPos = useMemo(() => new THREE.Vector3(), []);
  const { camera, invalidate } = useThree();

  const texture = useMemo(() => getTechLogoTexture(skill.logo, isDark), [skill.logo, isDark]);

  // Reset entry animation when category changes
  useEffect(() => {
    entryProgressRef.current = reducedMotion ? 1 : 0;
    invalidate();
  }, [categoryKey, reducedMotion, invalidate]);

  // Orbital parameters evenly distributed around the emerald glass core
  const orbitSpec = useMemo(() => {
    const angleOffset = (index / Math.max(total, 1)) * Math.PI * 2;
    const radius = 2.02 + (index % 3) * 0.24;
    const tilt = ((index % 2 === 0 ? 1 : -1) * (0.28 + (index % 3) * 0.16));
    const speed = 0.22 + (index % 3) * 0.045;
    const bobOffset = index * 1.37;
    return { angleOffset, radius, tilt, speed, bobOffset };
  }, [index, total]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);

    // Smooth category-switch entrance
    if (entryProgressRef.current < 1) {
      entryProgressRef.current = Math.min(1, entryProgressRef.current + dt * 2.4);
    }
    const easeEntry = 1 - Math.pow(1 - entryProgressRef.current, 3);

    // Advance orbital phase unless hovered or reduced motion
    if (!isHovered && !isSelected && !reducedMotion) {
      frozenPhaseRef.current += dt * orbitSpec.speed;
    }

    const phase = orbitSpec.angleOffset + frozenPhaseRef.current;
    const t = state.clock.elapsedTime;

    if (isSelected) {
      // Bring smoothly toward the camera in parent local space
      cameraLocalPos.copy(camera.position);
      if (group.parent) {
        group.parent.worldToLocal(cameraLocalPos);
      }
      targetVec.copy(cameraLocalPos).normalize().multiplyScalar(2.65);
      targetVec.y += 0.06;
    } else {
      const r = orbitSpec.radius * (0.45 + 0.55 * easeEntry);
      const x = Math.cos(phase) * r;
      const z = Math.sin(phase) * r * 0.86;
      const yBase = Math.sin(phase + orbitSpec.tilt) * 0.85;
      const yFloat = reducedMotion ? 0 : Math.sin(t * 1.4 + orbitSpec.bobOffset) * 0.09;
      targetVec.set(x, yBase + yFloat, z);
    }

    const posLerp = reducedMotion ? 1 : isSelected ? 0.12 : 0.085;
    group.position.lerp(targetVec, posLerp);

    // Scale: enlarge on hover/selection, subtly recede if another node is focused
    const targetScale = isSelected
      ? 1.34
      : isHovered
        ? 1.24
        : hasAnySelection
          ? 0.86 * easeEntry
          : 1.0 * easeEntry;
    const curScale = group.scale.x;
    const nextScale = THREE.MathUtils.lerp(curScale, targetScale, reducedMotion ? 1 : 0.14);
    group.scale.setScalar(nextScale);

    // Keep medallion readable by orienting smoothly toward camera
    group.quaternion.slerp(camera.quaternion, reducedMotion ? 1 : 0.18);

    // Rim glow highlight on hover/selection/dark mode
    if (rimRef.current) {
      const mat = rimRef.current.material as THREE.MeshStandardMaterial;
      const targetEmissive = isSelected ? 0.72 : isHovered ? 0.48 : isDark ? 0.22 : 0.04;
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 0.12);
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(skill.id);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(skill.id);
      }}
    >
      {/* Antique-gold metallic bezel ring */}
      <mesh ref={rimRef} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.042, 40]} />
        <meshStandardMaterial
          color="#C9A66B"
          metalness={0.92}
          roughness={0.2}
          emissive="#C9A66B"
          emissiveIntensity={isDark ? 0.22 : 0.04}
        />
      </mesh>

      {/* Official SVG technology logo medallion face */}
      <mesh ref={faceRef} position={[0, 0, 0.023]}>
        <circleGeometry args={[0.335, 40]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.22}
          metalness={0.08}
          clearcoat={0.92}
          clearcoatRoughness={0.12}
          reflectivity={0.85}
        />
      </mesh>

      {/* Back face so it looks finished from behind during fast drags */}
      <mesh position={[0, 0, -0.023]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.335, 40]} />
        <meshStandardMaterial
          color={isDark ? '#0b241a' : '#ead7c2'}
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>

      {/* Minimal floating label on hover or selection */}
      {(isHovered || isSelected) && (
        <Html
          position={[0, 0.49, 0]}
          center
          distanceFactor={7.5}
          style={{ pointerEvents: 'none' }}
        >
          <div className="core-node-tooltip" data-selected={isSelected ? 'true' : 'false'}>
            {skill.name}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------- Responsive Bounding-Sphere Camera Framer ---------- */

const SCULPTURE_BOUNDING_RADIUS = 2.58;

function ResponsiveCameraFramer() {
  const { camera, size, invalidate } = useThree();

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    if (size.width <= 0 || size.height <= 0) return;

    const vFovRad = THREE.MathUtils.degToRad(camera.fov);
    const aspect = size.width / size.height;
    const hFovHalf = Math.atan(Math.tan(vFovRad / 2) * aspect);

    const distV = SCULPTURE_BOUNDING_RADIUS / Math.sin(vFovRad / 2);
    const distH = SCULPTURE_BOUNDING_RADIUS / Math.sin(hFovHalf);
    const targetDist = Math.max(distV, distH) * 1.12;

    const dir = camera.position.clone();
    if (dir.lengthSq() < 0.0001) {
      dir.set(0, 0.12, 1);
    }
    dir.normalize().multiplyScalar(targetDist);
    camera.position.copy(dir);
    camera.near = 0.1;
    camera.far = 60;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, size.height, invalidate]);

  return null;
}

/* ---------- Central Emerald Glass Core & Three Gold Orbital Rings ---------- */

interface SculptureRigProps extends DeveloperCoreSceneProps {}

function SculptureRig({
  category,
  selectedSkillId,
  hoveredSkillId,
  isDark,
  reducedMotion,
  onSelectSkill,
  onHoverSkill,
}: SculptureRigProps) {
  const rigRef = useRef<THREE.Group>(null);
  const glassCoreRef = useRef<THREE.Mesh>(null);
  const innerNucleusRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const ringMat1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const ringMat2Ref = useRef<THREE.MeshStandardMaterial>(null);
  const ringMat3Ref = useRef<THREE.MeshStandardMaterial>(null);
  const nucleusMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Subtle cursor-responsive sculpture tilt
    if (rigRef.current) {
      const targetRotY = reducedMotion ? 0 : state.pointer.x * 0.16;
      const targetRotX = reducedMotion ? 0 : -state.pointer.y * 0.11;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        0.05
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        0.05
      );
    }

    // Slow rotation of glass sphere & inner nucleus
    if (!reducedMotion) {
      if (glassCoreRef.current) {
        glassCoreRef.current.rotation.y += dt * 0.14;
        glassCoreRef.current.rotation.z += dt * 0.04;
      }
      if (innerNucleusRef.current) {
        innerNucleusRef.current.rotation.y -= dt * 0.28;
        innerNucleusRef.current.rotation.x += dt * 0.18;
      }

      // Three metallic orbital rings rotating independently along different axes
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += dt * 0.24;
        ring1Ref.current.rotation.y += dt * 0.08;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.x -= dt * 0.19;
        ring2Ref.current.rotation.z += dt * 0.11;
      }
      if (ring3Ref.current) {
        ring3Ref.current.rotation.y -= dt * 0.16;
        ring3Ref.current.rotation.x += dt * 0.09;
      }

      // Subtle animated light reflection sweep
      if (rimLightRef.current) {
        rimLightRef.current.position.x = Math.cos(t * 0.45) * 4.2;
        rimLightRef.current.position.y = 1.8 + Math.sin(t * 0.6) * 0.9;
      }
    }

    // Smooth dark/light theme transitions on 3D materials & lights
    const targetRingEmissive = isDark ? 0.34 : 0.03;
    [ringMat1Ref.current, ringMat2Ref.current, ringMat3Ref.current].forEach((mat) => {
      if (mat) {
        mat.emissiveIntensity = THREE.MathUtils.lerp(
          mat.emissiveIntensity,
          targetRingEmissive,
          0.08
        );
      }
    });

    if (nucleusMatRef.current) {
      const targetNucleusEmissive = isDark ? 0.32 : 0.08;
      nucleusMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        nucleusMatRef.current.emissiveIntensity,
        targetNucleusEmissive,
        0.08
      );
    }

    if (coreLightRef.current) {
      const targetIntensity = isDark ? 1.65 : 0.75;
      coreLightRef.current.intensity = THREE.MathUtils.lerp(
        coreLightRef.current.intensity,
        targetIntensity,
        0.08
      );
    }
  });

  return (
    <>
      {/* Studio & Theme Lighting */}
      <ambientLight intensity={isDark ? 0.58 : 0.9} color={isDark ? '#d8d0c4' : '#F1E8DB'} />
      <directionalLight
        position={[4.5, 5.5, 4.5]}
        intensity={isDark ? 1.35 : 1.95}
        color="#F1E8DB"
      />
      <directionalLight
        position={[-4.5, -2.5, -3.5]}
        intensity={isDark ? 0.85 : 0.55}
        color={isDark ? '#B49A6C' : '#B9603C'}
      />
      <pointLight
        ref={rimLightRef}
        position={[3.8, 2.1, -2.8]}
        intensity={isDark ? 2.1 : 1.35}
        color="#B49A6C"
        distance={12}
      />

      <group ref={rigRef} position={[0, 0.04, 0]} scale={0.88}>
        {/* Subtle champagne-gold inner core visible through glass refraction */}
        <pointLight
          ref={coreLightRef}
          position={[0, 0, 0]}
          color="#B49A6C"
          intensity={isDark ? 1.65 : 0.75}
          distance={6}
        />

        <mesh ref={innerNucleusRef}>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshStandardMaterial
            ref={nucleusMatRef}
            color="#1a2420"
            emissive="#B49A6C"
            emissiveIntensity={isDark ? 0.32 : 0.08}
            metalness={0.65}
            roughness={0.25}
            wireframe={false}
          />
        </mesh>

        {/* Subtle golden geodesic lattice inside the core */}
        <mesh scale={0.62}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#C9A66B"
            metalness={0.9}
            roughness={0.25}
            wireframe
            transparent
            opacity={isDark ? 0.42 : 0.24}
          />
        </mesh>

        {/* Large Transparent Emerald-Green Glass Sphere */}
        <mesh
          ref={glassCoreRef}
          onClick={(e) => {
            e.stopPropagation();
            if (selectedSkillId) onSelectSkill(null);
          }}
        >
          <sphereGeometry args={[1.28, 64, 64]} />
          <MeshTransmissionMaterial
            samples={6}
            resolution={512}
            transmission={0.95}
            roughness={0.07}
            thickness={1.35}
            ior={1.52}
            chromaticAberration={0.04}
            anisotropy={0.18}
            distortion={0.06}
            distortionScale={0.22}
            temporalDistortion={reducedMotion ? 0 : 0.06}
            color={isDark ? '#18221d' : '#1b3127'}
            attenuationColor="#111713"
            attenuationDistance={1.9}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Three Thin Metallic Orbital Rings with Antique Gold Finish */}
        <mesh ref={ring1Ref} rotation={[0.42, 0.25, 0]}>
          <torusGeometry args={[1.86, 0.014, 16, 128]} />
          <meshStandardMaterial
            ref={ringMat1Ref}
            color="#C9A66B"
            metalness={0.94}
            roughness={0.18}
            emissive="#C9A66B"
            emissiveIntensity={isDark ? 0.34 : 0.03}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-0.58, 0.18, 0.45]}>
          <torusGeometry args={[2.16, 0.012, 16, 128]} />
          <meshStandardMaterial
            ref={ringMat2Ref}
            color="#C9A66B"
            metalness={0.94}
            roughness={0.2}
            emissive="#C9A66B"
            emissiveIntensity={isDark ? 0.34 : 0.03}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.2, -0.62, -0.34]}>
          <torusGeometry args={[2.46, 0.01, 16, 128]} />
          <meshStandardMaterial
            ref={ringMat3Ref}
            color="#C9A66B"
            metalness={0.94}
            roughness={0.22}
            emissive="#C9A66B"
            emissiveIntensity={isDark ? 0.34 : 0.03}
          />
        </mesh>

        {/* Floating Official 3D Technology Logos */}
        {category.skills.map((skill, idx) => (
          <TechOrbitalNode
            key={skill.id}
            skill={skill}
            index={idx}
            total={category.skills.length}
            categoryKey={category.id}
            isSelected={selectedSkillId === skill.id}
            isHovered={hoveredSkillId === skill.id}
            hasAnySelection={selectedSkillId !== null}
            isDark={isDark}
            reducedMotion={reducedMotion}
            onSelect={(id) => onSelectSkill(selectedSkillId === id ? null : id)}
            onHover={onHoverSkill}
          />
        ))}
      </group>

      {/* Soft Ambient Contact Shadow */}
      <ContactShadows
        position={[0, -2.55, 0]}
        opacity={isDark ? 0.55 : 0.28}
        scale={8.5}
        blur={2.4}
        far={4.5}
        color={isDark ? '#020b07' : '#082E20'}
      />

      {/* Procedural Studio Softbox Environment (Zero External Network HDRs) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={isDark ? 1.5 : 2.2}
            rotation-x={Math.PI / 2}
            position={[0, 5, -9]}
            scale={3.2}
            color="#F1E8DB"
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.9 : 1.3}
            rotation-y={Math.PI / 2}
            position={[-5, 1, -1]}
            scale={[10, 2, 1]}
            color="#B49A6C"
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.1 : 1.1}
            rotation-y={-Math.PI / 2}
            position={[8, 2, 2]}
            scale={[10, 3, 1]}
            color="#F1E8DB"
          />
          <Lightformer
            form="ring"
            intensity={isDark ? 0.9 : 0.65}
            rotation-y={Math.PI / 2}
            position={[0, -4, 0]}
            scale={6}
            color={isDark ? '#20382D' : '#B9603C'}
          />
        </group>
      </Environment>

      {/* Responsive Bounding-Sphere Camera Framing on Resize */}
      <ResponsiveCameraFramer />

      {/* Drag & Touch Orbit Interaction */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.62}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.75}
      />
    </>
  );
}

/* ---------- Main Canvas Wrapper with Offscreen Suspension ---------- */

export function DeveloperCoreScene(props: DeveloperCoreSceneProps) {
  const [frameloop, setFrameloop] = useState<'always' | 'demand'>('always');

  useEffect(() => {
    if (!props.isActive || props.reducedMotion) {
      setFrameloop('demand');
    } else {
      setFrameloop('always');
    }
  }, [props.isActive, props.reducedMotion]);

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={frameloop}
      camera={{ position: [0, 0.1, 8.6], fov: 38, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: props.isDark ? 1.12 : 1.04,
      }}
      onPointerMissed={() => {
        if (props.selectedSkillId) {
          props.onSelectSkill(null);
        }
      }}
      aria-label="Interactive 3D Developer Core sculpture"
    >
      <SculptureRig {...props} />
    </Canvas>
  );
}

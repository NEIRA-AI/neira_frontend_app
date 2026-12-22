/* eslint-disable react-hooks/immutability, react-hooks/purity -- three.js mutates its scene graph imperatively in every animation frame. */
import robotModelUrl from "../../assets/onboarding-robot.glb?url";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const MODEL_CENTER_Y = 0.22;
const CAMERA_DISTANCE = 3.3;
const ROBOT_SCALE = 0.62;
const EXPOSURE = 0.8;
const MAX_TURN_Y = 0.65;
const MAX_TURN_X = 0.35;
const EYE_SHIFT_X = 0.04;
const EYE_SHIFT_Y = 0.025;
const SMOOTHING = 4;
const TRACKING_RADIUS_PX = 420;
const IDLE_RESET_MS = 2500;
const BLINK_DURATION_S = 0.14;

interface PreparedRobot {
  scene: THREE.Group;
  eyes: THREE.Mesh[];
}

const prepareRobot = (scene: THREE.Group): PreparedRobot => {
  const eyes: THREE.Mesh[] = [];

  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const mesh = object as THREE.Mesh<
      THREE.BufferGeometry,
      THREE.MeshStandardMaterial
    >;

    if (!mesh.userData.prepared) {
      mesh.geometry.computeVertexNormals();

      if (mesh.name === "EyeL" || mesh.name === "EyeR") {
        mesh.geometry.computeBoundingBox();
        const center = new THREE.Vector3();
        mesh.geometry.boundingBox?.getCenter(center);
        mesh.geometry.translate(-center.x, -center.y, -center.z);
        mesh.position.copy(center);
        mesh.userData.basePosition = center.clone();
        mesh.material.emissiveIntensity = 1.6;
      }

      if (mesh.name === "Body" || mesh.name === "Collar") {
        mesh.material.envMapIntensity = 0.35;
      }

      if (mesh.name === "Screen" || mesh.name === "DomeCore") {
        mesh.material.envMapIntensity = 0.5;
      }

      if (mesh.name === "DomeGlass") {
        mesh.material.depthWrite = false;
        mesh.material.envMapIntensity = 0.9;
        mesh.renderOrder = 1;
      }

      mesh.userData.prepared = true;
    }

    if (mesh.name === "EyeL" || mesh.name === "EyeR") eyes.push(mesh);
  });

  return { scene, eyes };
};

const usePointerTarget = (canTrack: boolean) => {
  const domElement = useThree((state) => state.gl.domElement);
  const target = useRef({ x: 0, y: 0, lastMove: 0 });

  useEffect(() => {
    if (!canTrack) return;

    const onPointerMove = (event: PointerEvent) => {
      const rect = domElement.getBoundingClientRect();
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      target.current.x = clamp(
        (event.clientX - (rect.left + rect.width / 2)) / TRACKING_RADIUS_PX,
      );
      target.current.y = clamp(
        (event.clientY - (rect.top + rect.height / 2)) / TRACKING_RADIUS_PX,
      );
      target.current.lastMove = performance.now();
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [canTrack, domElement]);

  return target;
};

const Environment = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    return () => {
      scene.environment = null;
      environment.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
};

const Robot = ({
  canTrack,
  reducedMotion,
}: {
  canTrack: boolean;
  reducedMotion: boolean;
}) => {
  const gltf = useLoader(GLTFLoader, robotModelUrl);
  const { scene, eyes } = useMemo(() => prepareRobot(gltf.scene), [gltf.scene]);

  const groupRef = useRef<THREE.Group>(null);
  const pointer = usePointerTarget(canTrack);
  const look = useRef({ x: 0, y: 0 });
  const blink = useRef({ next: 2 + Math.random() * 3, startedAt: -1 });

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;

    const time = state.clock.elapsedTime;
    const isIdle = performance.now() - pointer.current.lastMove > IDLE_RESET_MS;
    const targetX =
      canTrack && !isIdle ? pointer.current.x : Math.sin(time * 0.6) * 0.35;
    const targetY =
      canTrack && !isIdle ? pointer.current.y : Math.sin(time * 0.45) * 0.15;

    const step = 1 - Math.exp(-SMOOTHING * delta);
    look.current.x += (targetX - look.current.x) * step;
    look.current.y += (targetY - look.current.y) * step;

    group.rotation.y = look.current.x * MAX_TURN_Y;
    group.rotation.x = look.current.y * MAX_TURN_X;
    group.position.y = -MODEL_CENTER_Y + Math.sin(time * 1.3) * 0.035;

    if (blink.current.startedAt < 0 && time > blink.current.next) {
      blink.current.startedAt = time;
    }
    let eyeScaleY = 1;
    if (blink.current.startedAt >= 0) {
      const progress = (time - blink.current.startedAt) / BLINK_DURATION_S;
      if (progress >= 1) {
        blink.current.startedAt = -1;
        blink.current.next = time + 2.5 + Math.random() * 3.5;
      } else {
        eyeScaleY = Math.max(0.1, Math.abs(1 - progress * 2));
      }
    }

    for (const eye of eyes) {
      const base = eye.userData.basePosition as THREE.Vector3;
      eye.position.set(
        base.x + look.current.x * EYE_SHIFT_X,
        base.y - look.current.y * EYE_SHIFT_Y,
        base.z,
      );
      eye.scale.y = eyeScaleY;
    }
  });

  return (
    <group scale={ROBOT_SCALE}>
      <group ref={groupRef} position={[0, -MODEL_CENTER_Y, 0]}>
        <primitive object={scene} />
      </group>
    </group>
  );
};

const RobotScene = () => {
  const { canTrack, reducedMotion } = useMemo(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    return {
      reducedMotion: reduced,
      canTrack: window.matchMedia("(pointer: fine)").matches && !reduced,
    };
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, CAMERA_DISTANCE], fov: 35 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = EXPOSURE;
      }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight intensity={1.3} position={[2, 3, 4]} />
      <directionalLight
        color="#7C3AED"
        intensity={1.4}
        position={[-3, 1, -2]}
      />
      <pointLight
        color="#E0D4FF"
        distance={2}
        intensity={0.6}
        position={[0, 0, 1.2]}
      />
      <Environment />
      <Robot canTrack={canTrack} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default RobotScene;

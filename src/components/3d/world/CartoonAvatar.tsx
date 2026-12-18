"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay } from "./palette";
import { getWalkableGroundY, type Vec3 } from "./pathGraph";
import {
  loadAvatarCustomization,
  type AvatarCustomization,
} from "../playtown/types";

export type AvatarMood = "idle" | "wave" | "walk" | "point" | "interact" | "celebrate";

/**
 * Builds genuine THREE.AnimationClips for skeletal/joint-based animation blending
 * via THREE.AnimationMixer + crossFadeTo().
 */
function buildAvatarClips() {
  const clips: Record<AvatarMood, THREE.AnimationClip> = {} as Record<AvatarMood, THREE.AnimationClip>;

  // 1. Idle: gentle breathing & looking around
  clips.idle = new THREE.AnimationClip("idle", 2.8, [
    new THREE.VectorKeyframeTrack("TorsoGroup.position", [0, 1.4, 2.8], [0, 0, 0, 0, 0.024, 0, 0, 0, 0]),
    new THREE.QuaternionKeyframeTrack(
      "HeadGroup.quaternion",
      [0, 0.9, 1.9, 2.8],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.03, 0.16, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.02, -0.14, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmL.quaternion",
      [0, 1.4, 2.8],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.1)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.14)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.1)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmR.quaternion",
      [0, 1.4, 2.8],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.1)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.14)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.1)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack("LegL.quaternion", [0, 2.8], [0, 0, 0, 1, 0, 0, 0, 1]),
    new THREE.QuaternionKeyframeTrack("LegR.quaternion", [0, 2.8], [0, 0, 0, 1, 0, 0, 0, 1]),
  ]);

  // 2. Walk: natural alternating leg/arm stride + vertical step cadence
  const walkTimes = [0, 0.2, 0.4, 0.6, 0.8];
  clips.walk = new THREE.AnimationClip("walk", 0.8, [
    new THREE.VectorKeyframeTrack(
      "TorsoGroup.position",
      walkTimes,
      [0, 0, 0, 0, 0.055, 0, 0, 0, 0, 0, 0.055, 0, 0, 0, 0],
    ),
    new THREE.QuaternionKeyframeTrack(
      "LegL.quaternion",
      walkTimes,
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.55, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.55, 0, 0)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "LegR.quaternion",
      walkTimes,
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.55, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 0, 0)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmL.quaternion",
      walkTimes,
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.45, 0, 0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.45, 0, 0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.45, 0, 0.08)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmR.quaternion",
      walkTimes,
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.45, 0, -0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.45, 0, -0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.08)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.45, 0, -0.08)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack("HeadGroup.quaternion", [0, 0.8], [0, 0, 0, 1, 0, 0, 0, 1]),
  ]);

  // 3. Wave: friendly greeting
  clips.wave = new THREE.AnimationClip("wave", 1.2, [
    new THREE.QuaternionKeyframeTrack(
      "ArmR.quaternion",
      [0, 0.3, 0.6, 0.9, 1.2],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25, 0, -2.3)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25, 0, -2.65)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25, 0, -2.1)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25, 0, -2.65)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25, 0, -2.3)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmL.quaternion",
      [0, 1.2],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.14)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.14)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack("LegL.quaternion", [0, 1.2], [0, 0, 0, 1, 0, 0, 0, 1]),
    new THREE.QuaternionKeyframeTrack("LegR.quaternion", [0, 1.2], [0, 0, 0, 1, 0, 0, 0, 1]),
  ]);

  // 4. Point: gesturing towards a destination
  clips.point = new THREE.AnimationClip("point", 1.4, [
    new THREE.QuaternionKeyframeTrack(
      "ArmR.quaternion",
      [0, 0.7, 1.4],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.15, 0, -0.32)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.25, 0, -0.36)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.15, 0, -0.32)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmL.quaternion",
      [0, 1.4],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.12)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.12)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack("LegL.quaternion", [0, 1.4], [0, 0, 0, 1, 0, 0, 0, 1]),
    new THREE.QuaternionKeyframeTrack("LegR.quaternion", [0, 1.4], [0, 0, 0, 1, 0, 0, 0, 1]),
  ]);

  // 5. Interact: inspecting / presenting
  clips.interact = new THREE.AnimationClip("interact", 1.2, [
    new THREE.QuaternionKeyframeTrack(
      "ArmR.quaternion",
      [0, 0.6, 1.2],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.75, 0, -0.2)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.95, 0.15, -0.2)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.75, 0, -0.2)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmL.quaternion",
      [0, 0.6, 1.2],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 0, 0.2)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.7, -0.15, 0.2)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 0, 0.2)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack("LegL.quaternion", [0, 1.2], [0, 0, 0, 1, 0, 0, 0, 1]),
    new THREE.QuaternionKeyframeTrack("LegR.quaternion", [0, 1.2], [0, 0, 0, 1, 0, 0, 0, 1]),
  ]);

  // 6. Celebrate: happy jump & arms up
  clips.celebrate = new THREE.AnimationClip("celebrate", 0.9, [
    new THREE.VectorKeyframeTrack("TorsoGroup.position", [0, 0.22, 0.45, 0.67, 0.9], [0, 0, 0, 0, 0.2, 0, 0, 0, 0, 0, 0.2, 0, 0, 0, 0]),
    new THREE.QuaternionKeyframeTrack(
      "ArmL.quaternion",
      [0, 0.45, 0.9],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0, 2.4)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0, 2.65)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0, 2.4)).toArray(),
      ],
    ),
    new THREE.QuaternionKeyframeTrack(
      "ArmR.quaternion",
      [0, 0.45, 0.9],
      [
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0, -2.4)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0, -2.65)).toArray(),
        ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0, -2.4)).toArray(),
      ],
    ),
  ]);

  return clips;
}

/**
 * Articulated Explorer Avatar with AnimationMixer + crossFadeTo blending,
 * waypoint path-following across bridges, and collision-aware Free Exploration.
 */
export function CartoonAvatar({
  initialPosition = [0.85, 0.25, 0.95],
  waypoints,
  mood = "idle",
  freeMode = false,
  freeInput,
  reducedMotion = false,
  customization,
  onPositionChange,
  onArrive,
  onClick,
}: {
  initialPosition?: Vec3;
  waypoints: Vec3[];
  mood?: AvatarMood;
  freeMode?: boolean;
  freeInput?: { x: number; z: number };
  reducedMotion?: boolean;
  customization?: AvatarCustomization;
  onPositionChange?: (pos: Vec3) => void;
  onArrive?: () => void;
  onClick?: () => void;
}) {
  const root = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const waypointIdx = useRef(0);
  const arrivedRef = useRef(true);
  const currentPos = useRef<Vec3>([...initialPosition]);

  const clips = useMemo(() => buildAvatarClips(), []);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Partial<Record<AvatarMood, THREE.AnimationAction>>>({});
  const activeClipRef = useRef<AvatarMood>("idle");
  const [savedCustom, setSavedCustom] = useState<AvatarCustomization>(() => loadAvatarCustomization());

  useEffect(() => {
    const onUpdate = (e: Event) => {
      const detail = (e as CustomEvent<AvatarCustomization>).detail;
      if (detail) setSavedCustom(detail);
    };
    window.addEventListener("jinix-avatar-updated", onUpdate);
    return () => window.removeEventListener("jinix-avatar-updated", onUpdate);
  }, []);

  const custom = customization ?? savedCustom;

  // Initialize AnimationMixer on mount
  useEffect(() => {
    if (!root.current) return;
    const mixer = new THREE.AnimationMixer(root.current);
    mixerRef.current = mixer;
    const acts: Partial<Record<AvatarMood, THREE.AnimationAction>> = {};
    (Object.keys(clips) as AvatarMood[]).forEach((key) => {
      acts[key] = mixer.clipAction(clips[key]);
    });
    actionsRef.current = acts;
    acts.wave?.play();
    activeClipRef.current = "wave";

    return () => {
      mixer.stopAllAction();
      mixerRef.current = null;
    };
  }, [clips]);

  // Reset waypoint index when a new guided path arrives
  useEffect(() => {
    if (waypoints.length > 0) {
      waypointIdx.current = 0;
      arrivedRef.current = false;
    }
  }, [waypoints]);

  const switchAnim = (next: AvatarMood) => {
    if (activeClipRef.current === next) return;
    const prevAct = actionsRef.current[activeClipRef.current];
    const nextAct = actionsRef.current[next];
    if (nextAct) {
      nextAct.reset().play();
      if (prevAct) prevAct.crossFadeTo(nextAct, 0.24, true);
      activeClipRef.current = next;
    }
  };

  const skin = "#EFCFB8";
  const shirt = custom.shirtColor;
  const jacket = custom.jacketColor;
  const pants = "#3E4552";
  const hair = "#2D2522";
  const shoes = "#FFFFFF";

  useFrame((state, delta) => {
    if (!root.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Periodic blinking
    if (!reducedMotion && eyeL.current && eyeR.current) {
      const blinkCycle = t % 3.5;
      const blinkScale =
        blinkCycle > 3.35 ? Math.max(0.1, Math.abs(Math.cos((blinkCycle - 3.35) * 20))) : 1;
      eyeL.current.scale.y = blinkScale;
      eyeR.current.scale.y = blinkScale;
    }

    let isWalking = false;

    if (freeMode && freeInput && (Math.abs(freeInput.x) > 0.05 || Math.abs(freeInput.z) > 0.05)) {
      // Free exploration movement along walkable islands & bridges
      const speed = 3.4;
      const len = Math.hypot(freeInput.x, freeInput.z) || 1;
      const vx = (freeInput.x / len) * speed * dt;
      const vz = (freeInput.z / len) * speed * dt;
      const nextX = currentPos.current[0] + vx;
      const nextZ = currentPos.current[2] + vz;
      const groundY = getWalkableGroundY(nextX, nextZ);

      if (groundY !== null) {
        currentPos.current = [nextX, groundY, nextZ];
        isWalking = true;
      } else {
        // Slide along X or Z if only one axis stays on walkable ground
        const gx = getWalkableGroundY(nextX, currentPos.current[2]);
        const gz = getWalkableGroundY(currentPos.current[0], nextZ);
        if (gx !== null) {
          currentPos.current = [nextX, gx, currentPos.current[2]];
          isWalking = true;
        } else if (gz !== null) {
          currentPos.current = [currentPos.current[0], gz, nextZ];
          isWalking = true;
        }
      }

      const targetYaw = Math.atan2(freeInput.x, freeInput.z);
      const diff = ((targetYaw - root.current.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      root.current.rotation.y += (diff < -Math.PI ? diff + Math.PI * 2 : diff) * Math.min(1, dt * 10);
    } else if (!freeMode && waypoints.length > 0 && waypointIdx.current < waypoints.length) {
      // Guided waypoint walking across islands & bridges
      const target = waypoints[waypointIdx.current];
      const dx = target[0] - currentPos.current[0];
      const dz = target[2] - currentPos.current[2];
      const dist = Math.hypot(dx, dz);

      if (dist < 0.14) {
        currentPos.current = [...target];
        waypointIdx.current += 1;
        if (waypointIdx.current >= waypoints.length && !arrivedRef.current) {
          arrivedRef.current = true;
          onArrive?.();
        }
      } else {
        isWalking = true;
        // Turn naturally toward next waypoint
        const targetYaw = Math.atan2(dx, dz);
        const diff = ((targetYaw - root.current.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
        const signedDiff = diff < -Math.PI ? diff + Math.PI * 2 : diff;
        root.current.rotation.y += signedDiff * Math.min(1, dt * 8);

        // Slow slightly while turning sharply, then stride at 4.2 u/s
        const turnFactor = Math.max(0.35, 1 - Math.abs(signedDiff) / Math.PI);
        const step = Math.min(dist, 4.2 * turnFactor * dt);
        const nx = currentPos.current[0] + (dx / dist) * step;
        const nz = currentPos.current[2] + (dz / dist) * step;
        const ny = THREE.MathUtils.lerp(currentPos.current[1], target[1], step / Math.max(dist, 0.01));
        currentPos.current = [nx, ny, nz];
      }
    }

    root.current.position.set(currentPos.current[0], currentPos.current[1], currentPos.current[2]);
    onPositionChange?.(currentPos.current);

    if (!reducedMotion) {
      switchAnim(isWalking ? "walk" : mood);
      mixerRef.current?.update(dt);
    }
  });

  return (
    <group
      ref={root}
      position={initialPosition}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
      onPointerOver={(e) => {
        if (onClick) {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={() => {
        if (onClick) document.body.style.cursor = "auto";
      }}
    >
      <group name="TorsoGroup">
        {/* Left Leg */}
        <group name="LegL" position={[-0.11, 0.44, 0]}>
          <RoundedBox args={[0.16, 0.42, 0.17]} radius={0.05} position={[0, -0.2, 0]} castShadow>
            <Clay color={pants} />
          </RoundedBox>
          <RoundedBox args={[0.18, 0.1, 0.26]} radius={0.04} position={[0, -0.41, 0.04]} castShadow>
            <Clay color={shoes} />
          </RoundedBox>
        </group>

        {/* Right Leg */}
        <group name="LegR" position={[0.11, 0.44, 0]}>
          <RoundedBox args={[0.16, 0.42, 0.17]} radius={0.05} position={[0, -0.2, 0]} castShadow>
            <Clay color={pants} />
          </RoundedBox>
          <RoundedBox args={[0.18, 0.1, 0.26]} radius={0.04} position={[0, -0.41, 0.04]} castShadow>
            <Clay color={shoes} />
          </RoundedBox>
        </group>

        {/* Torso */}
        <RoundedBox args={[0.42, 0.52, 0.26]} radius={0.09} position={[0, 0.72, 0]} castShadow>
          <Clay color={shirt} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.5, 0.28]} radius={0.06} position={[-0.16, 0.72, -0.005]} castShadow>
          <Clay color={jacket} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.5, 0.28]} radius={0.06} position={[0.16, 0.72, -0.005]} castShadow>
          <Clay color={jacket} />
        </RoundedBox>
        <RoundedBox args={[0.44, 0.48, 0.12]} radius={0.06} position={[0, 0.72, -0.09]} castShadow>
          <Clay color={jacket} />
        </RoundedBox>

        {/* Accessories: Backpack or Scarf */}
        {custom.accessory === "backpack" && (
          <RoundedBox args={[0.32, 0.36, 0.16]} radius={0.06} position={[0, 0.74, -0.21]} castShadow>
            <Clay color="#E68A6B" />
          </RoundedBox>
        )}
        {custom.accessory === "scarf" && (
          <RoundedBox args={[0.36, 0.11, 0.3]} radius={0.05} position={[0, 0.99, 0.01]} castShadow>
            <Clay color="#F5D47C" />
          </RoundedBox>
        )}

        {/* Left Arm */}
        <group name="ArmL" position={[-0.29, 0.92, 0]}>
          <RoundedBox args={[0.13, 0.4, 0.13]} radius={0.05} position={[0, -0.18, 0]} castShadow>
            <Clay color={jacket} />
          </RoundedBox>
          <mesh position={[0, -0.41, 0]} castShadow>
            <sphereGeometry args={[0.075, 12, 12]} />
            <Clay color={skin} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group name="ArmR" position={[0.29, 0.92, 0]}>
          <RoundedBox args={[0.13, 0.4, 0.13]} radius={0.05} position={[0, -0.18, 0]} castShadow>
            <Clay color={jacket} />
          </RoundedBox>
          <mesh position={[0, -0.41, 0]} castShadow>
            <sphereGeometry args={[0.075, 12, 12]} />
            <Clay color={skin} />
          </mesh>
        </group>

        {/* Neck */}
        <mesh position={[0, 1.01, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.09, 0.1, 12]} />
          <Clay color={skin} />
        </mesh>

        {/* Head */}
        <group name="HeadGroup" position={[0, 1.28, 0]}>
          <RoundedBox args={[0.4, 0.42, 0.38]} radius={0.14} castShadow>
            <Clay color={skin} />
          </RoundedBox>
          <mesh position={[-0.21, 0, 0]} castShadow>
            <sphereGeometry args={[0.055, 10, 10]} />
            <Clay color={skin} />
          </mesh>
          <mesh position={[0.21, 0, 0]} castShadow>
            <sphereGeometry args={[0.055, 10, 10]} />
            <Clay color={skin} />
          </mesh>
          <RoundedBox args={[0.44, 0.17, 0.42]} radius={0.08} position={[0, 0.19, -0.02]} castShadow>
            <Clay color={hair} />
          </RoundedBox>
          <RoundedBox args={[0.38, 0.1, 0.18]} radius={0.05} position={[0.02, 0.25, 0.08]} rotation={[0.12, 0, -0.08]} castShadow>
            <Clay color={hair} />
          </RoundedBox>
          <mesh ref={eyeL} position={[-0.085, 0.02, 0.19]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshStandardMaterial color="#30343B" />
          </mesh>
          <mesh ref={eyeR} position={[0.085, 0.02, 0.19]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshStandardMaterial color="#30343B" />
          </mesh>
          <RoundedBox args={[0.08, 0.02, 0.02]} radius={0.008} position={[-0.085, 0.09, 0.19]} rotation={[0, 0, 0.08]}>
            <Clay color={hair} />
          </RoundedBox>
          <RoundedBox args={[0.08, 0.02, 0.02]} radius={0.008} position={[0.085, 0.09, 0.19]} rotation={[0, 0, -0.08]}>
            <Clay color={hair} />
          </RoundedBox>
          <mesh position={[0, -0.08, 0.19]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.055, 0.014, 8, 16, Math.PI]} />
            <meshStandardMaterial color="#30343B" />
          </mesh>

          {/* Glasses */}
          {custom.glasses === "round" && (
            <group position={[0, 0.02, 0.21]}>
              <mesh position={[-0.085, 0, 0]}>
                <torusGeometry args={[0.052, 0.01, 8, 18]} />
                <Clay color="#30343B" />
              </mesh>
              <mesh position={[0.085, 0, 0]}>
                <torusGeometry args={[0.052, 0.01, 8, 18]} />
                <Clay color="#30343B" />
              </mesh>
              <RoundedBox args={[0.05, 0.014, 0.014]} radius={0.005} position={[0, 0, 0]}>
                <Clay color="#30343B" />
              </RoundedBox>
            </group>
          )}
          {custom.glasses === "square" && (
            <group position={[0, 0.02, 0.21]}>
              <RoundedBox args={[0.11, 0.085, 0.016]} radius={0.012} position={[-0.085, 0, 0]}>
                <Clay color="#30343B" />
              </RoundedBox>
              <RoundedBox args={[0.11, 0.085, 0.016]} radius={0.012} position={[0.085, 0, 0]}>
                <Clay color="#30343B" />
              </RoundedBox>
              <RoundedBox args={[0.05, 0.014, 0.016]} radius={0.005} position={[0, 0, 0]}>
                <Clay color="#30343B" />
              </RoundedBox>
            </group>
          )}

          {/* Hats */}
          {custom.hat === "cap" && (
            <group position={[0, 0.24, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.23, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <Clay color="#F2A88E" />
              </mesh>
              <RoundedBox args={[0.3, 0.04, 0.2]} radius={0.02} position={[0, 0.02, 0.2]} castShadow>
                <Clay color="#E68A6B" />
              </RoundedBox>
            </group>
          )}
          {custom.hat === "beanie" && (
            <group position={[0, 0.23, -0.01]}>
              <mesh castShadow>
                <sphereGeometry args={[0.23, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <Clay color="#BBA9E8" />
              </mesh>
              <mesh position={[0, 0.24, 0]} castShadow>
                <sphereGeometry args={[0.075, 10, 10]} />
                <Clay color="#F7F3EA" />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
}

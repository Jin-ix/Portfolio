"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type TimeOfDay = "day" | "sunset" | "night";
export type WeatherType = "sunny" | "cloudy" | "rain";

const SKY_PRESETS: Record<
  TimeOfDay,
  {
    top: string;
    mid: string;
    bottom: string;
    fog: string;
    sunPos: [number, number, number];
    sunColor: string;
    ambientInt: number;
    dirInt: number;
  }
> = {
  day: {
    top: "#53B9E8",
    mid: "#9BD6F2",
    bottom: "#DFF2FB",
    fog: "#CBEBFA",
    sunPos: [18, 26, 14],
    sunColor: "#FFF2D6",
    ambientInt: 0.76,
    dirInt: 1.35,
  },
  sunset: {
    top: "#7E6BC4",
    mid: "#F17F67",
    bottom: "#F5CB59",
    fog: "#F5B895",
    sunPos: [-20, 14, -14],
    sunColor: "#FFB57A",
    ambientInt: 0.62,
    dirInt: 1.15,
  },
  night: {
    top: "#182442",
    mid: "#2B3F6E",
    bottom: "#4D6294",
    fog: "#2B3F6E",
    sunPos: [-16, 20, -12],
    sunColor: "#B7CEFF",
    ambientInt: 0.44,
    dirInt: 0.62,
  },
};

/**
 * Lightweight InstancedMesh Raindrop System:
 * - Renders crisp, visible raindrops in OrthographicCamera across Day, Sunset & Night.
 * - Avoids spawning inside the central gateway/workspace core.
 * - Disposes cleanly when weather switches away from "rain".
 */
function RainParticles({
  count = 180,
  isDark = false,
}: {
  count?: number;
  isDark?: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const drops = useMemo(() => {
    const arr: Array<{ x: number; y: number; z: number; speed: number; len: number }> = [];
    for (let i = 0; i < count; i++) {
      let x = (Math.random() - 0.5) * 34;
      let z = (Math.random() - 0.5) * 34;
      // Avoid dense drops directly inside the gateway arch or Origin desk roof
      if (Math.abs(x) < 1.6 && z > -4.6 && z < -2.6) {
        x += x >= 0 ? 2.2 : -2.2;
      }
      arr.push({
        x,
        y: Math.random() * 14 + 0.5,
        z,
        speed: 11 + Math.random() * 5,
        len: 0.75 + Math.random() * 0.45,
      });
    }
    return arr;
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    return () => {
      if (mesh) {
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
        else mesh.material.dispose();
      }
    };
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.y -= d.speed * dt;
      d.x -= dt * 0.9;
      if (d.y < 0.25) {
        d.y = 14.5 + Math.random() * 2;
        d.x = (Math.random() - 0.5) * 34;
        d.z = (Math.random() - 0.5) * 34;
      }
      dummy.position.set(d.x, d.y, d.z);
      dummy.rotation.set(0, 0, -0.09);
      dummy.scale.set(1, d.len, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, drops.length]} frustumCulled={false}>
      <boxGeometry args={[0.026, 0.45, 0.026]} />
      <meshBasicMaterial
        color={isDark ? "#CBEBFA" : "#5D8EB5"}
        transparent
        opacity={isDark ? 0.55 : 0.48}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/**
 * Dynamic Sky, Lighting, Fog, and Rain Atmosphere Rig.
 * Uses directional sunlight without placing an oversized obstructing sun sphere
 * in front of or behind the main gateway.
 */
export function AtmosphereRig({
  timeOfDay,
  weather,
  isMobile = false,
  reducedMotion = false,
}: {
  timeOfDay: TimeOfDay;
  weather: WeatherType;
  isMobile?: boolean;
  reducedMotion?: boolean;
}) {
  const preset = SKY_PRESETS[timeOfDay];
  const weatherDim = weather === "rain" ? 0.74 : weather === "cloudy" ? 0.86 : 1.0;

  const skyMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(preset.top) },
        midColor: { value: new THREE.Color(preset.mid) },
        bottomColor: { value: new THREE.Color(preset.bottom) },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition).y;
          vec3 col = mix(bottomColor, midColor, smoothstep(-0.15, 0.25, h));
          col = mix(col, topColor, smoothstep(0.25, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, [preset.top, preset.mid, preset.bottom]);

  useEffect(() => {
    return () => skyMat.dispose();
  }, [skyMat]);

  return (
    <>
      <color attach="background" args={[preset.mid]} />
      <fog attach="fog" args={[preset.fog, 48, 102]} />

      <mesh material={skyMat}>
        <sphereGeometry args={[88, 24, 16]} />
      </mesh>

      {/* Subtle high-horizon moon only at night, well clear of the gateway */}
      {timeOfDay === "night" && (
        <mesh position={[-32, 24, -22]}>
          <sphereGeometry args={[1.15, 16, 16]} />
          <meshStandardMaterial color="#E8F0FF" emissive="#B7CEFF" emissiveIntensity={0.85} />
        </mesh>
      )}

      <ambientLight intensity={preset.ambientInt * weatherDim} color={preset.sunColor} />
      <directionalLight
        position={preset.sunPos}
        intensity={preset.dirInt * weatherDim}
        color={preset.sunColor}
        castShadow
        shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
        shadow-camera-left={-28}
        shadow-camera-right={28}
        shadow-camera-top={28}
        shadow-camera-bottom={-28}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-14, 12, -12]} intensity={0.4} color="#A7DDF7" />
      <hemisphereLight args={[preset.top, "#7CCB91", 0.5]} />

      {weather === "rain" && !reducedMotion && (
        <RainParticles count={isMobile ? 95 : 190} isDark={timeOfDay === "night"} />
      )}
    </>
  );
}

/**
 * Compact Environment Settings Popover Panel
 */
export function WeatherControlPanel({
  timeOfDay,
  onChangeTime,
  weather,
  onChangeWeather,
  audioEnabled,
  onToggleAudio,
  onClose,
}: {
  timeOfDay: TimeOfDay;
  onChangeTime: (t: TimeOfDay) => void;
  weather: WeatherType;
  onChangeWeather: (w: WeatherType) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onClose: () => void;
}) {
  return (
    <div className="glass w-64 rounded-2xl p-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-ink/10 pb-2">
        <span className="font-display text-[11px] font-bold tracking-wider text-ink uppercase">
          Atmosphere
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-bold text-ash hover:text-ink cursor-pointer"
          aria-label="Close atmosphere panel"
        >
          ✕
        </button>
      </div>

      <div className="mt-3">
        <p className="mb-1.5 text-[11px] font-semibold text-ash">Time of Day</p>
        <div className="grid grid-cols-3 gap-1">
          {(["day", "sunset", "night"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChangeTime(t)}
              className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize cursor-pointer ${
                timeOfDay === t ? "bg-ink text-white" : "bg-white/80 text-ink hover:bg-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <p className="mb-1.5 text-[11px] font-semibold text-ash">Weather</p>
        <div className="grid grid-cols-3 gap-1">
          {(["sunny", "cloudy", "rain"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => onChangeWeather(w)}
              className={`rounded-xl py-1.5 text-[11px] font-semibold capitalize cursor-pointer ${
                weather === w ? "bg-deepTeal text-white" : "bg-white/80 text-ink hover:bg-white"
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleAudio}
        className="mt-3 w-full rounded-xl bg-white/85 py-2 text-[11px] font-semibold text-ink hover:bg-white cursor-pointer"
      >
        Ambient Sound: {audioEnabled ? "On" : "Off"}
      </button>
    </div>
  );
}

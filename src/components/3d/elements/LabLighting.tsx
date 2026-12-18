import {
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  PointLight,
  SpotLight,
} from "three";

/**
 * Cinematic lighting rig for the Digital AI Lab.
 * Obsidian base with ember + frost accent lighting, real shadows, and
 * atmospheric depth. All lights cast shadows where it matters.
 * Written as pure React Three Fiber JSX.
 */
export function LabLighting() {
  return (
    <>
      {/* Soft global fill — subtle so shapes stay readable */}
      <ambientLight intensity={0.25} />
      <hemisphereLight
        color={0x2a303a}
        groundColor={0x0a0b0f}
        intensity={0.8}
      />

      {/* Main key light — strong raking light from above-left for definition */}
      <directionalLight
        color={0xffffff}
        intensity={3}
        position={[-6, 10, 6]}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
      />

      {/* Accent fill — electric orange from the right */}
      <pointLight
        color={0xff5c1a}
        intensity={4}
        distance={22}
        position={[8, 3, 4]}
      />

      {/* Accent fill — icy blue from the left/back */}
      <pointLight
        color={0x8ad4f8}
        intensity={3.5}
        distance={22}
        position={[-8, 4, -5]}
      />

      {/* Desk lamp / workstation spotlight — warm pool on the desk */}
      <spotLight
        color={0xffd6a0}
        intensity={10}
        distance={16}
        angle={Math.PI / 6}
        penumbra={0.5}
        decay={1}
        position={[0, 6, 1.5]}
        rotation={[-0.7, 0, 0]}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />

      {/* Rim light from behind — separates objects from the obsidian background */}
      <pointLight
        color={0xffffff}
        intensity={3}
        distance={25}
        position={[0, 5, -9]}
      />
    </>
  );
}

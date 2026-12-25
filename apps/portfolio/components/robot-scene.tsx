"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { AnimationMixer, LoopOnce, type AnimationAction, type Group } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { stops } from "@/content/resume";
import type { Motion } from "./guide";

type Props = { motion: RefObject<Motion>; onSlow: () => void };

function Robot({ motion, onSlow }: Props) {
  const gltf = useLoader(GLTFLoader, "/models/robot.glb");
  const body = useRef<Group>(null);
  const mixer = useMemo(() => new AnimationMixer(gltf.scene), [gltf]);
  const actions = useMemo(() => {
    const map: Record<string, AnimationAction> = {};
    for (const clip of gltf.animations) map[clip.name] = mixer.clipAction(clip);
    for (const n of ["Wave", "ThumbsUp", "Yes"]) {
      map[n].setLoop(LoopOnce, 1);
      map[n].clampWhenFinished = true;
    }
    return map;
  }, [gltf, mixer]);
  const state = useRef({ current: "Idle", greeted: -1, gesturing: false, frames: 0, dtSum: 0, t: 0 });

  const fadeTo = (name: string, fade = 0.25) => {
    const s = state.current;
    if (s.current === name && name !== "Wave" && name !== "ThumbsUp" && name !== "Yes") return;
    const next = actions[name];
    next.reset().fadeIn(fade).play();
    if (s.current !== name) actions[s.current]?.fadeOut(fade);
    s.current = name;
  };

  useEffect(() => {
    actions.Idle.play();
    const done = () => {
      state.current.gesturing = false;
      fadeTo("Idle", 0.4);
    };
    mixer.addEventListener("finished", done);
    return () => {
      mixer.removeEventListener("finished", done);
      mixer.stopAllAction();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mixer, actions]);

  useFrame((_, dt) => {
    const m = motion.current;
    const s = state.current;
    const moving = performance.now() - m.lastScroll < 180;

    // Fall back to the 2D walker if this device cannot hold ~24 fps after warm-up.
    s.t += dt;
    if (s.t > 1.5 && s.frames < 120) {
      s.frames++;
      s.dtSum += dt;
      if (s.frames === 120 && s.dtSum / 120 > 1 / 24) onSlow();
    }

    if (moving) {
      s.gesturing = false;
      fadeTo("Walking", 0.2);
      actions.Walking.timeScale = Math.min(1.8, 0.8 + m.speed / 30);
    } else if (!s.gesturing) {
      const g = stops[m.stop].gesture;
      if (s.greeted !== m.stop && g !== "Idle") {
        s.greeted = m.stop;
        s.gesturing = true;
        fadeTo(g, 0.3);
      } else {
        if (s.greeted !== m.stop) s.greeted = m.stop;
        fadeTo("Idle", 0.35);
      }
    }
    m.speed *= 0.9;

    // Face down the page (towards the camera) when scrolling down, away when scrolling up.
    const b = body.current;
    if (b) {
      const target = moving && m.dir < 0 ? Math.PI : 0;
      b.rotation.y += (target - b.rotation.y) * Math.min(1, dt * 8);
    }
    mixer.update(Math.min(dt, 0.05));
  });

  return (
    <group ref={body}>
      <primitive object={gltf.scene} scale={0.62} />
    </group>
  );
}

export default function RobotScene(props: Props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, 3.4, 6.2], fov: 30, near: 0.1, far: 40 }}
      onCreated={({ camera }) => camera.lookAt(0, 1.15, 0)}
    >
      <hemisphereLight args={["#ffffff", "#9aa3b5", 2.2]} />
      <directionalLight position={[3, 6, 4]} intensity={2.4} />
      <Suspense fallback={null}>
        <Robot {...props} />
      </Suspense>
    </Canvas>
  );
}

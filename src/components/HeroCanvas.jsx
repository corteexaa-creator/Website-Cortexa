import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import useCapabilities from "../hooks/useCapabilities.js";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uAspect;
  uniform float uSize;
  attribute float aSeed;
  varying float vGlow;

  void main() {
    vec3 p = position;
    float n = sin(p.x * 1.7 + uTime * 0.6) + sin(p.y * 2.1 - uTime * 0.5) + sin(p.z * 1.9 + uTime * 0.4);
    p += normalize(p) * n * (0.07 + uEnergy * 0.16);
    p *= 1.0 + uScroll * 0.35;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    float d = distance(ndc * vec2(uAspect, 1.0), uPointer * vec2(uAspect, 1.0));
    float push = smoothstep(0.55, 0.0, d);
    p += normalize(p) * push * (0.35 + uEnergy * 0.5);
    vGlow = push + 0.35 * aSeed;

    mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aSeed * 0.8 + push * 1.6) * (1.0 / -mv.z);
  }
`;

const fragment = /* glsl */ `
  varying float vGlow;
  void main() {
    float r = distance(gl_PointCoord, vec2(0.5));
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.0, r);
    vec3 base = vec3(0.55, 0.36, 0.96);
    vec3 hot = vec3(0.86, 0.78, 1.0);
    gl_FragColor = vec4(mix(base, hot, clamp(vGlow, 0.0, 1.0)), a * (0.35 + vGlow * 0.65));
  }
`;

function Particles({ count }) {
  const mat = useRef();
  const group = useRef();
  const { size, viewport } = useThree();
  const state = useRef({ px: 0, py: 0, tx: 0, ty: 0, lastX: 0, lastY: 0, energy: 0 });

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      const r = 2.1 + (Math.random() - 0.5) * 0.12;
      pos[i * 3] = Math.cos(th) * rad * r;
      pos[i * 3 + 1] = y * r;
      pos[i * 3 + 2] = Math.sin(th) * rad * r;
      seed[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uScroll: { value: 0 },
      uAspect: { value: 1 },
      uSize: { value: 70 },
      uPointer: { value: new THREE.Vector2(9, 9) },
    }),
    []
  );

  useEffect(() => {
    const s = state.current;
    const onMove = (e) => {
      s.tx = (e.clientX / window.innerWidth) * 2 - 1;
      s.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, dt) => {
    const s = state.current;
    s.px += (s.tx - s.px) * Math.min(1, dt * 6);
    s.py += (s.ty - s.py) * Math.min(1, dt * 6);
    // pointer velocity drives the "energy" of the surface
    const v = Math.hypot(s.px - s.lastX, s.py - s.lastY) / Math.max(dt, 0.001);
    s.lastX = s.px;
    s.lastY = s.py;
    s.energy += (Math.min(v * 0.35, 1) - s.energy) * Math.min(1, dt * 3);

    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const m = mat.current;
    m.uniforms.uTime.value += dt;
    m.uniforms.uEnergy.value = s.energy;
    m.uniforms.uScroll.value = scroll;
    m.uniforms.uAspect.value = size.width / size.height;
    m.uniforms.uSize.value = 60 * (size.height / 800 + 0.4);
    m.uniforms.uPointer.value.set(s.px, s.py);

    group.current.rotation.y += dt * (0.07 + s.energy * 0.5);
    group.current.rotation.x += (s.py * 0.25 - group.current.rotation.x) * Math.min(1, dt * 2);
    group.current.position.y = scroll * 1.4;
    const fit = Math.min(1, viewport.width / 7);
    group.current.scale.setScalar(fit);
  });

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// Interactive 3D centrepiece. Sits behind hero text (pointer-events: none),
// pauses when scrolled off-screen, and is skipped entirely when unsupported.
export default function HeroCanvas() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  const { webgl, reducedMotion, lowPower } = useCapabilities();
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  if (!webgl || reducedMotion) return null;
  const count = lowPower ? 2200 : mobile ? 3500 : 7000;

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, mobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Particles count={count} />
      </Canvas>
    </div>
  );
}

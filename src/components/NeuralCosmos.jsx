import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import "../styles/NeuralCosmos.css";

const vertexShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform float uPixelRatio;

attribute float aSize;
attribute float aPhase;

varying float vPhase;
varying float vAlpha;

void main() {
  vec3 pos = position;

  pos.y += sin(uTime * 0.32 + aPhase) * 0.12;
  pos.x += cos(uTime * 0.2 + aPhase) * 0.08;

  vec2 mouseWorld = uMouse * vec2(7.0, 4.0);
  vec2 direction = pos.xy - mouseWorld;

  float distanceToMouse = length(direction);
  float influence = exp(-distanceToMouse * 0.35);

  pos.xy += normalize(direction + vec2(0.001))
            * influence * 0.35;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

  gl_Position = projectionMatrix * mvPosition;

  gl_PointSize = aSize * uPixelRatio *
    (8.0 / max(1.0, -mvPosition.z));

  vPhase = aPhase;
  vAlpha = 0.55 + 0.45 *
    sin(aPhase + uTime * 0.7);
}
`;

const fragmentShader = `
varying float vPhase;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);

  if (d > 0.5) discard;

  float glow = exp(-d * 12.0);
  float core = 1.0 - smoothstep(0.0, 0.15, d);

  vec3 crimson = vec3(0.85, 0.035, 0.09);
  vec3 gold = vec3(1.0, 0.67, 0.22);

  float blend = 0.5 + 0.5 * sin(vPhase);
  vec3 color = mix(crimson, gold, blend);

  float alpha = (glow * 0.75 + core) * vAlpha;

  gl_FragColor = vec4(color, alpha);
}
`;

function randomParticles(count) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  let seed = 92741;

  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (random() - 0.5) * 22;
    positions[i * 3 + 1] = (random() - 0.5) * 14;
    positions[i * 3 + 2] = (random() - 0.5) * 12;

    sizes[i] = 1 + random() * 3.2;
    phases[i] = random() * Math.PI * 2;
  }

  return { positions, sizes, phases };
}

function ParticleField({ mobile, reducedMotion }) {
  const { camera, gl } = useThree();

  const count = mobile ? 750 : 2200;

  const mouse = useRef(new THREE.Vector2());
  const targetMouse = useRef(new THREE.Vector2());

  const data = useMemo(() => randomParticles(count), [count]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(data.sizes, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(data.phases, 1));
    return g;
  }, [data]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2() },
          uPixelRatio: {
            value: Math.min(gl.getPixelRatio(), 1.5),
          },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [gl]
  );

  useEffect(() => {
    const handlePointer = (event) => {
      targetMouse.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointer);
    };
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.04);

    material.uniforms.uTime.value += dt;

    mouse.current.lerp(targetMouse.current, 0.045);
    material.uniforms.uMouse.value.copy(mouse.current);

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      mouse.current.x * 0.3,
      1.2,
      dt
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      mouse.current.y * 0.2,
      1.2,
      dt
    );

    camera.lookAt(0, 0, 0);
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <points geometry={geometry} frustumCulled={false}>
      <primitive object={material} attach="material" />
    </points>
  );
}

class CosmosErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn("NeuralCosmos WebGL fallback active:", error?.message);
  }

  render() {
    if (this.state.hasError) {
      return <div className="cosmos-fallback" />;
    }
    return this.props.children;
  }
}

export default function NeuralCosmos() {
  const [mobile, setMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMobile = () => setMobile(mobileQuery.matches);
    const updateMotion = () => setReducedMotion(motionQuery.matches);

    updateMobile();
    updateMotion();

    mobileQuery.addEventListener("change", updateMobile);
    motionQuery.addEventListener("change", updateMotion);

    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      motionQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div className="neural-cosmos" aria-hidden="true">
      <div className="cosmos-glow cosmos-glow-red" />
      <div className="cosmos-glow cosmos-glow-gold" />
      <div className="cosmos-vignette" />

      <CosmosErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          dpr={mobile ? [1, 1.2] : [1, 1.5]}
          frameloop="always"
          gl={{
            alpha: true,
            antialias: !mobile,
            powerPreference: "low-power",
          }}
          fallback={<div className="cosmos-fallback" />}
        >
          <ParticleField mobile={mobile} reducedMotion={reducedMotion} />
        </Canvas>
      </CosmosErrorBoundary>

      <div className="cosmos-noise" />
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface LiquidHeroImageProps {
  imageSrc: string;
}

export const LiquidHeroImage: React.FC<LiquidHeroImageProps> = ({ imageSrc }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isWebGlLoaded, setIsWebGlLoaded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Mouse Position tracking for WebGL (x: 0..1, y: 0..1)
  const mousePos = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const targetMousePos = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  // WebGL references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const uniformsRef = useRef<{
    u_texture: { value: THREE.Texture | null };
    u_mouse: { value: THREE.Vector2 };
    u_time: { value: number };
    u_hover: { value: number };
    u_resolution: { value: THREE.Vector2 };
  }>({
    u_texture: { value: null },
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    u_time: { value: 0 },
    u_hover: { value: 0 },
    u_resolution: { value: new THREE.Vector2(1, 1) },
  });

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    uniformsRef.current.u_resolution.value.set(width, height);

    // 2. Texture Loader
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');
    textureLoader.load(
      imageSrc,
      (texture) => {
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        uniformsRef.current.u_texture.value = texture;
        setIsWebGlLoaded(true);
      },
      undefined,
      (err) => {
        console.warn('Failed to load WebGL texture, falling back to static image:', err);
        setIsWebGlLoaded(false);
      }
    );

    // 3. Custom GLSL Shader for Frosted Glass Water & Cursor Wipe Pixel Break
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D u_texture;
      uniform vec2 u_mouse;
      uniform float u_time;
      uniform float u_hover;
      uniform vec2 u_resolution;

      varying vec2 vUv;

      // Fast pseudo-random hash generator
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      // Smooth 2D noise for water condensation & glass ripples
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec2 uv = vUv;

        // Correct aspect ratio for precise circular cursor calculations
        vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
        
        // Match mouse input (0..1, y=0 at top) to WebGL UV space (y=1 at top)
        vec2 uvMouse = vec2(u_mouse.x, 1.0 - u_mouse.y);

        // Distance from current UV pixel to cursor position
        vec2 diff = (uv - uvMouse) * aspect;
        float dist = length(diff);

        // --- CURSOR WIPE SPOTLIGHT FACTOR ---
        // Wipe radius ~0.25 around cursor where frosted water glass is cleared
        float wipeRadius = 0.26;
        float wipeFactor = smoothstep(wipeRadius, wipeRadius - 0.14, dist) * u_hover;

        // Boundary edge around the wipe spotlight (peaked right at the border)
        float wipeEdge = 4.0 * wipeFactor * (1.0 - wipeFactor);

        // --- CYBER PIXEL BREAK & GLITCH DISTORTION AROUND WIPE BORDER ---
        vec2 pixelGrid = vec2(52.0, 68.0);
        vec2 blockUv = floor(uv * pixelGrid) / pixelGrid;

        // Pixel Break Intensity is highest along the wipe boundary
        float pixelBreak = clamp(wipeEdge * 1.8, 0.0, 1.0);

        // Random hash per block for digital dislocated glitch
        float blockHash = hash(blockUv + floor(u_time * 10.0) * 0.05);

        vec2 glitchOffset = vec2(
          (hash(blockUv + vec2(1.0, u_time * 0.15)) - 0.5) * 0.038,
          (hash(blockUv + vec2(u_time * 0.15, 2.0)) - 0.5) * 0.038
        ) * pixelBreak * step(0.30, blockHash);

        vec2 dislocatedUv = clamp(uv + glitchOffset, 0.001, 0.999);

        // Chromatic Aberration (RGB split) on pixel break
        float splitOffset = 0.015 * pixelBreak;
        float pr = texture2D(u_texture, dislocatedUv + vec2(splitOffset, 0.0)).r;
        float pg = texture2D(u_texture, dislocatedUv).g;
        float pb = texture2D(u_texture, dislocatedUv - vec2(splitOffset, 0.0)).b;
        vec3 pixelBreakRgb = vec3(pr, pg, pb);

        // Base crisp HD image
        vec4 crispColor = texture2D(u_texture, uv);

        // Revealed image with pixel break at the wipe edge
        vec3 revealedRgb = mix(crispColor.rgb, pixelBreakRgb, pixelBreak * 0.80);

        // --- FROSTED WATER GLASS REFRACTION & CONDENSATION (BACKGROUND) ---
        vec2 waterUv = uv * 14.0;
        float n1 = noise(waterUv + vec2(0.0, u_time * 0.12));
        float n2 = noise(waterUv * 2.2 + vec2(u_time * 0.08, 0.0));

        // Refraction displacement vectors (strong everywhere, absent under wiped cursor)
        float glassStrength = 1.0 - wipeFactor;
        vec2 glassOffset = vec2(
          cos(n1 * 6.28 + u_time * 1.2) * 0.022,
          sin(n2 * 6.28 + u_time * 0.9) * 0.025
        ) * glassStrength;

        vec2 distortedUv = clamp(uv + glassOffset, 0.001, 0.999);
        vec4 waterColor = texture2D(u_texture, distortedUv);

        // Frosted Glass Blur (8-tap directional sample for soft glass diffusion)
        float blurDist = 0.006 * glassStrength;
        vec4 blurColor = (
          texture2D(u_texture, distortedUv + vec2(blurDist, blurDist)) +
          texture2D(u_texture, distortedUv + vec2(-blurDist, blurDist)) +
          texture2D(u_texture, distortedUv + vec2(blurDist, -blurDist)) +
          texture2D(u_texture, distortedUv + vec2(-blurDist, -blurDist)) +
          texture2D(u_texture, distortedUv + vec2(blurDist * 1.5, 0.0)) +
          texture2D(u_texture, distortedUv + vec2(-blurDist * 1.5, 0.0)) +
          texture2D(u_texture, distortedUv + vec2(0.0, blurDist * 1.5)) +
          texture2D(u_texture, distortedUv + vec2(0.0, -blurDist * 1.5))
        ) * 0.125;

        // Blend water refraction & frosted blur
        vec3 frostedWater = mix(waterColor.rgb, blurColor.rgb, 0.72);

        // Slate glass tint for dark luxury contrast
        vec3 darkGlassTint = vec3(0.06, 0.12, 0.18);
        frostedWater = mix(frostedWater, darkGlassTint, 0.35 * glassStrength);

        // Water droplets & condensation highlights
        float droplets = smoothstep(0.66, 0.92, noise(uv * 32.0));
        frostedWater += vec3(0.04, 0.15, 0.20) * glassStrength; // Frosted cyan sheen
        frostedWater += vec3(droplets * 0.26) * glassStrength;   // Water drops sheen

        // --- FINAL COMPOSITING ---
        // Transition: Frosted Water Glass -> Clear Revealed Image
        vec3 finalRgb = mix(frostedWater, revealedRgb, wipeFactor);

        // Surface Glossy Reflection Coat
        float glossSweep = sin((uv.x + uv.y * 1.2) * 4.5 - u_time * 1.2) * 0.5 + 0.5;
        glossSweep = pow(glossSweep, 12.0) * 0.18;
        finalRgb += vec3(0.85, 0.95, 1.0) * glossSweep;

        // Cyber Pixel Grid lines along the wipe edge
        vec2 pFrac = fract(uv * pixelGrid);
        float pGrid = (step(pFrac.x, 0.08) + step(0.92, pFrac.x) + step(pFrac.y, 0.08) + step(0.92, pFrac.y));
        pGrid = clamp(pGrid, 0.0, 1.0) * pixelBreak;

        finalRgb += vec3(0.0, 0.90, 0.80) * wipeEdge * 0.45; // Glowing cyan liquid wipe rim
        finalRgb += vec3(0.1, 0.85, 1.0) * pGrid * 0.40;     // Cyber pixel grid lines
        finalRgb += vec3(0.85, 0.25, 1.0) * step(0.70, blockHash) * pixelBreak * 0.35; // Magenta pixel sparks

        gl_FragColor = vec4(finalRgb, crispColor.a);
      }
    `;

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: uniformsRef.current,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. Animation loop with smooth lerped mouse tracking
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      uniformsRef.current.u_time.value = elapsedTime;

      // Smooth mouse position lerping
      mousePos.current.x += (targetMousePos.current.x - mousePos.current.x) * 0.15;
      mousePos.current.y += (targetMousePos.current.y - mousePos.current.y) * 0.15;

      uniformsRef.current.u_mouse.value.set(mousePos.current.x, mousePos.current.y);

      uniformsRef.current.u_hover.value = THREE.MathUtils.lerp(
        uniformsRef.current.u_hover.value,
        isHovered ? 1.0 : 0.0,
        0.10
      );

      renderer.render(scene, camera);
    };

    animate();

    // 5. Resize handler
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      rendererRef.current.setSize(w, h);
      uniformsRef.current.u_resolution.value.set(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [imageSrc, isHovered]);

  // Interaction Handlers for Mouse & Touch
  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    targetMousePos.current = { x, y };

    // 3D Tilt calculation
    const tiltX = ((clientY - rect.top) / rect.height - 0.5) * -14;
    const tiltY = ((clientX - rect.left) / rect.width - 0.5) * 14;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handlePointerMove(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.025 : 1})`,
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="relative w-full max-w-[420px] aspect-[3/4] mx-auto rounded-3xl p-1 group cursor-crosshair select-none touch-none"
    >
      {/* Outer Floating Cyber Glow Layer */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan-500/25 via-emerald-500/25 to-purple-500/25 blur-2xl group-hover:opacity-100 opacity-60 transition-opacity duration-700 -z-10" />

      {/* Cyber Frame Container with Glossy Finish */}
      <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-slate-950 border border-cyan-500/30 group-hover:border-cyan-400/70 transition-colors duration-500 shadow-2xl shadow-cyan-950/50">
        
        {/* Corner Cyber Accents */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400 z-20 pointer-events-none" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400 z-20 pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-cyan-400 z-20 pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400 z-20 pointer-events-none" />

        {/* Fallback & Base Image Element with frosted glass blur backdrop */}
        <img
          src={imageSrc}
          alt="Himanshu Gupta Portrait"
          className="absolute inset-0 w-full h-full object-cover rounded-[20px] z-0 pointer-events-none filter blur-[6px] brightness-75 scale-105"
          loading="eager"
          decoding="async"
        />

        {/* WebGL Canvas for Frosted Glass Water & Cursor Wipe Pixel Break */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full object-cover block rounded-[20px] z-10 transition-opacity duration-500 ${
            isWebGlLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Frosted Glass Overlay Badge */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-cyan-500/20 text-xs text-slate-300 pointer-events-none">
          <span className="flex items-center gap-2 font-mono text-[11px] text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            FROSTED_GLASS_WIPE_ACTIVE
          </span>
          <span className="text-[10px] text-slate-400 font-sans tracking-wide">Move cursor over image</span>
        </div>

        {/* Top Cyber Badge */}
        <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-cyan-950/70 backdrop-blur-md border border-cyan-500/40 text-[10px] font-mono text-cyan-300 tracking-wider uppercase">
          Himanshu Gupta • AI CSE
        </div>
      </div>
    </div>
  );
};




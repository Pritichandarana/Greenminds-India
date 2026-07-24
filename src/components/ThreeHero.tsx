"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ThreeHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // 1. Setup Scene, Camera, and WebGL Renderer
    const width = containerRef.current.clientWidth || 500;
    const height = containerRef.current.clientHeight || 500;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // 2. Setup Lighting (important for glass and particle effects)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xc6f19d, 1.5);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x10b981, 1.0);
    dirLight2.position.set(-5, -5, 5);
    scene.add(dirLight2);

    // 3. Create Custom Shader Material for the Organic Blob
    const vertexShader = `
      uniform float uTime;
      uniform float uNoiseIntensity;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying vec3 vViewPosition;
      varying vec2 vUv;

      // GLSL implementation of Simple 3D Noise for vertex morphing
      vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

      float snoise(vec3 v){
        const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
        const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

        vec3 i  = floor(v + dot(v, C.yyy) );
        vec3 x0 =   v - i + dot(i, C.xxx) ;

        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min( g.xyz, l.zxy );
        vec3 i2 = max( g.xyz, l.zxy );

        vec3 x1 = x0 - i1 + 1.0 * C.xxx;
        vec3 x2 = x0 - i2 + 2.0 * C.xxx;
        vec3 x3 = x0 - D.yyy;

        i = mod(i, 289.0 );
        vec4 p = permute( permute( permute(
                   i.z + vec4(0.0, i1.z, i2.z, 1.0) )
                 + i.y + vec4(0.0, i1.y, i2.y, 1.0) )
                 + i.x + vec4(0.0, i1.x, i2.x, 1.0) );

        float n_ = 1.0/7.0;
        vec3  ns = n_ * D.wyz - D.xzx;

        vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_ );

        vec4 x = x_ *ns.x + ns.yyyy;
        vec4 y = y_ *ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);

        vec4 b0 = vec4( x.xy, y.xy );
        vec4 b1 = vec4( x.zw, y.zw );

        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));

        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

        vec3 p0 = vec3(a0.xy,h.x);
        vec3 p1 = vec3(a0.zw,h.y);
        vec3 p2 = vec3(a1.xy,h.z);
        vec3 p3 = vec3(a1.zw,h.w);

        vec4 sig = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= sig.x;
        p1 *= sig.y;
        p2 *= sig.z;
        p3 *= sig.w;

        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                      dot(p2,x2), dot(p3,x3) ) );
      }

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vUv = uv;
        vPosition = position;

        // Apply noise displacement to vertices
        float noise = snoise(position * 1.5 + vec3(0.0, 0.0, uTime * 0.45));
        vec3 newPosition = position + normal * noise * uNoiseIntensity;

        vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
        vViewPosition = -mvPosition.xyz;

        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uGlowColor;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying vec3 vViewPosition;
      varying vec2 vUv;

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);

        // Fresnel reflection formula
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.0);

        // Mix gradient based on Y normal coordinate
        vec3 color = mix(uBaseColor, uGlowColor, normal.y * 0.5 + 0.5);

        // Add soft inner glow & edge fresnel halo
        vec3 finalColor = color + (vec3(1.0) * fresnel * 0.6);

        // Semi-transparent alpha glass finish
        float alpha = 0.5 + fresnel * 0.45;

        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    const uniforms = {
      uTime: { value: 0.0 },
      uNoiseIntensity: { value: 0.28 },
      uBaseColor: { value: new THREE.Color("#0f5945") },
      uGlowColor: { value: new THREE.Color("#c6f19d") },
    };

    const blobGeometry = new THREE.IcosahedronGeometry(1.6, 64);
    const blobMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const blobMesh = new THREE.Mesh(blobGeometry, blobMaterial);
    scene.add(blobMesh);

    // 4. Create Surrounding Swirling Space Particles
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];
    const particleRadii: number[] = [];
    const particleAngles: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 1.5;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.5;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      particleRadii.push(radius);
      particleAngles.push(angle);
      particleSpeeds.push(0.003 + Math.random() * 0.005);
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Custom particle map (glowing fuzzy dot)
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(198, 241, 157, 1)");
      grad.addColorStop(1, "rgba(198, 241, 157, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 5. Entrance scale zoom animation via GSAP
    gsap.fromTo(
      blobMesh.scale,
      { x: 0, y: 0, z: 0 },
      { x: 1.0, y: 1.0, z: 1.0, duration: 1.8, delay: 0.2, ease: "elastic.out(1, 0.75)" }
    );

    // 6. GSAP ScrollTrigger timeline to scale down & push depth on page scroll
    gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    })
    .to(blobMesh.scale, { x: 0.7, y: 0.7, z: 0.7 })
    .to(camera.position, { z: 6.2 }, "<");

    // 7. Interactive mouse coordinates & inertia tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const relativeY = e.clientY - rect.top;
      mouse.targetX = (relativeX / rect.width) * 2 - 1;
      mouse.targetY = -(relativeY / rect.height) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 8. Responsive resizing observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width || 500;
        const h = entry.contentRect.height || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(containerRef.current);

    // 9. WebGL Render loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      uniforms.uTime.value = elapsedTime;

      // Slowly pulse noise intensity
      uniforms.uNoiseIntensity.value = 0.25 + Math.sin(elapsedTime * 0.8) * 0.08;

      // Mouse interactive rotatonal drift
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      blobMesh.rotation.y = elapsedTime * 0.15 + mouse.x * 0.4;
      blobMesh.rotation.x = mouse.y * 0.4;

      // Rotate and animate surrounding space particles
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        particleAngles[i] += particleSpeeds[i];
        
        // Calculate new spiral locations
        const r = particleRadii[i];
        const angle = particleAngles[i];
        
        posAttr.setX(i, Math.cos(angle) * r);
        posAttr.setZ(i, Math.sin(angle) * r);
        
        // Floating drift in vertical height
        const currentY = posAttr.getY(i);
        posAttr.setY(i, currentY + Math.sin(elapsedTime + i) * 0.002);
      }
      posAttr.needsUpdate = true;

      // Orbit particles around the core
      particles.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup logic
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }

      blobGeometry.dispose();
      blobMaterial.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        minHeight: "450px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    />
  );
}

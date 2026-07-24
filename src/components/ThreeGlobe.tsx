"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ThreeGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverScaleRef = useRef({ value: 1.0 });

  useGSAP(() => {
    if (!containerRef.current) return;

    // 1. Setup Scene, Camera, and Renderer
    const width = containerRef.current.clientWidth || 450;
    const height = containerRef.current.clientHeight || 450;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // 2. Setup rotating master group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Add lights for inner sphere materials
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    const radius = 1.45;

    // 3. Ocean base sphere (translucent dark teal-green backdrop)
    const sphereGeo = new THREE.SphereGeometry(radius * 0.98, 36, 36);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x052e35, // Rich dark teal-green
      transparent: true,
      opacity: 0.16,
      shininess: 45,
    });
    const baseSphere = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(baseSphere);

    // 4. Load equirectangular world map and generate dot-matrix continents
    let mapLoaded = false;
    let particleGeo: THREE.BufferGeometry;
    let originalPositions: Float32Array;
    let particlePoints: THREE.Points;

    const image = new Image();
    image.src = "/images/world-map-mask.jpg";
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Use a balanced resolution for points sampling density
      const width = 160;
      const height = 80;
      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(image, 0, 0, width, height);
      const imgData = ctx.getImageData(0, 0, width, height);
      const pixels = imgData.data;

      const positions: number[] = [];
      const colors: number[] = [];
      const tempPositions: number[] = [];

      const mintColor = new THREE.Color("#8be8a5");
      const emeraldColor = new THREE.Color("#10b981");

      for (let y = 0; y < height; y++) {
        // Map latitude (-PI/2 to PI/2)
        const lat = (1 - y / height) * Math.PI - Math.PI / 2;
        const cosLat = Math.cos(lat);
        for (let x = 0; x < width; x++) {
          // Map longitude (-PI to PI)
          const lon = (x / width) * 2 * Math.PI - Math.PI;

          const pixelIndex = (y * width + x) * 4;
          const r = pixels[pixelIndex];
          const g = pixels[pixelIndex + 1];
          const b = pixels[pixelIndex + 2];
          const brightness = (r + g + b) / 3;

          // If pixel is land (light/white area of the mask texture)
          if (brightness > 90) {
            const px = radius * Math.cos(lon) * cosLat;
            const py = radius * Math.sin(lat);
            const pz = radius * Math.sin(lon) * cosLat;

            positions.push(px, py, pz);
            tempPositions.push(px, py, pz);

            // Color gradient from pole to pole
            const ratio = (py + radius) / (2 * radius);
            const mixedColor = mintColor.clone().lerp(emeraldColor, ratio);
            colors.push(mixedColor.r, mixedColor.g, mixedColor.b);
          }
        }
      }

      particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      particleGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

      originalPositions = new Float32Array(tempPositions);

      const particleMat = new THREE.PointsMaterial({
        size: 0.048,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        sizeAttenuation: true,
      });

      particlePoints = new THREE.Points(particleGeo, particleMat);
      globeGroup.add(particlePoints);
      mapLoaded = true;
    };

    // 5. Outer wireframe shell
    const wireGeo = new THREE.SphereGeometry(radius * 1.01, 18, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const wireframe = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireframe);

    // 6. Build dynamic bezier orbital data connection arcs
    const arcCount = 5;
    const connectionCurves: THREE.QuadraticBezierCurve3[] = [];
    const packetMeshes: THREE.Mesh[] = [];

    // Helper to get random point on sphere
    const getRandomSpherePoint = (r: number) => {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      return new THREE.Vector3(
        Math.cos(theta) * Math.sin(phi) * r,
        Math.sin(theta) * Math.sin(phi) * r,
        Math.cos(phi) * r
      );
    };

    const arcMat = new THREE.LineBasicMaterial({
      color: 0xc6f19d,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const packetGeo = new THREE.SphereGeometry(0.024, 8, 8);
    const packetMat = new THREE.MeshBasicMaterial({
      color: 0xc6f19d,
      transparent: true,
      opacity: 0.9,
    });
    const arcGeometries: THREE.BufferGeometry[] = [];

    // Create arcs & packet indicators
    for (let i = 0; i < arcCount; i++) {
      const pStart = getRandomSpherePoint(radius);
      const pEnd = getRandomSpherePoint(radius);

      // Interpolate midpoint and push outward to make bezier curve bulge
      const pMid = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
      pMid.normalize().multiplyScalar(radius * 1.35); // 35% bulge

      const curve = new THREE.QuadraticBezierCurve3(pStart, pEnd, pMid);
      connectionCurves.push(curve);

      // Render line arc representation
      const arcPoints = curve.getPoints(24);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      arcGeometries.push(arcGeo);

      const arcLine = new THREE.Line(arcGeo, arcMat);
      globeGroup.add(arcLine);

      // Glowing data packet mesh
      const packet = new THREE.Mesh(packetGeo, packetMat);
      globeGroup.add(packet);
      packetMeshes.push(packet);
    }

    // 7. GSAP ScrollTrigger linking rotation & scale to container scrolling
    gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        end: "bottom 15%",
        scrub: 1.2,
      },
    })
    .fromTo(globeGroup.rotation, { y: 0 }, { y: Math.PI * 3.5, ease: "none" })
    .fromTo(globeGroup.scale, { x: 0.7, y: 0.7, z: 0.7 }, { x: 1.15, y: 1.15, z: 1.15, ease: "power1.out" })
    .to(globeGroup.scale, { x: 0.8, y: 0.8, z: 0.8, ease: "power1.in" });

    // 8. Interactive mouse coordinates & inertia tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const relativeY = e.clientY - rect.top;
      mouse.targetX = (relativeX / rect.width) * 2 - 1;
      mouse.targetY = -(relativeY / rect.height) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 9. Dynamic hover interaction via GSAP Tweens
    const handleMouseEnter = () => {
      gsap.to(hoverScaleRef.current, { value: 1.12, duration: 0.6, ease: "power3.out" });
    };
    const handleMouseLeave = () => {
      gsap.to(hoverScaleRef.current, { value: 1.0, duration: 0.6, ease: "power3.out" });
    };
    containerRef.current.addEventListener("mouseenter", handleMouseEnter);
    containerRef.current.addEventListener("mouseleave", handleMouseLeave);

    // 10. Responsive observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width || 450;
        const h = entry.contentRect.height || 450;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(containerRef.current);

    // 11. WebGL Render loop
    let animationFrameId: number;
    let time = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      time += 0.015;

      // Ripple the Point matrix with a soft height sine offset (only after map has loaded)
      if (mapLoaded && particleGeo && originalPositions) {
        const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
        if (posAttr) {
          const count = posAttr.count;
          for (let i = 0; i < count; i++) {
            const ox = originalPositions[i * 3];
            const oy = originalPositions[i * 3 + 1];
            const oz = originalPositions[i * 3 + 2];

            const curLen = Math.sqrt(ox*ox + oy*oy + oz*oz);
            const ripple = Math.sin(oy * 2.5 + time * 2.0) * 0.032;
            const newRadius = radius + ripple;

            posAttr.setX(i, (ox / curLen) * newRadius);
            posAttr.setY(i, (oy / curLen) * newRadius);
            posAttr.setZ(i, (oz / curLen) * newRadius);
          }
          posAttr.needsUpdate = true;
        }
      }

      // Animate packet signals along bezier curves
      for (let i = 0; i < arcCount; i++) {
        const curve = connectionCurves[i];
        const packet = packetMeshes[i];
        
        const speedMultiplier = 0.25 + i * 0.05;
        const progress = (time * speedMultiplier) % 1.0;
        
        const currentPos = curve.getPointAt(progress);
        packet.position.copy(currentPos);
      }

      // Continuous base spin speed
      const hoverMultiplier = hoverScaleRef.current.value === 1.0 ? 1.0 : 2.5;
      globeGroup.rotation.y += 0.0022 * hoverMultiplier;

      // Apply mouse coordinate inertia
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      globeGroup.rotation.x = mouse.y * 0.45;
      globeGroup.rotation.z = mouse.x * 0.25;

      // Combine base scale with hover scale tween
      const scaleVal = hoverScaleRef.current.value;
      globeGroup.scale.set(
        globeGroup.scale.x * 0.95 + scaleVal * 0.05 * globeGroup.scale.x,
        globeGroup.scale.y * 0.95 + scaleVal * 0.05 * globeGroup.scale.y,
        globeGroup.scale.z * 0.95 + scaleVal * 0.05 * globeGroup.scale.z
      );

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup logic
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      if (containerRef.current) {
        containerRef.current.removeEventListener("mouseenter", handleMouseEnter);
        containerRef.current.removeEventListener("mouseleave", handleMouseLeave);
      }
      resizeObserver.disconnect();

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }

      if (particleGeo) particleGeo.dispose();
      if (particlePoints && particlePoints.material) {
        (particlePoints.material as THREE.Material).dispose();
      }
      sphereGeo.dispose();
      sphereMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      arcGeometries.forEach((g) => g.dispose());
      arcMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      renderer.dispose();
    };
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        minHeight: "400px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        cursor: "grab",
      }}
    />
  );
}

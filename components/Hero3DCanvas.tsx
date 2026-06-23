"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 24;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xe8621a, 2.5); // Saffron light
    directionalLight1.position.set(5, 5, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xf2a727, 2.0); // Gold light
    directionalLight2.position.set(-5, -5, 5);
    scene.add(directionalLight2);

    // 5. Central 3D Floating Column (representing SattuGo Bottle)
    const cylinderGeometry = new THREE.CylinderGeometry(2, 2, 7, 32, 1);
    const cylinderMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfbf5e6,
      transparent: true,
      opacity: 0.25,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.9, // Glass refraction
      ior: 1.5,
      thickness: 1.5,
      depthWrite: false,
    });
    const glassPillar = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
    scene.add(glassPillar);

    // Inner glowing core
    const coreGeometry = new THREE.CylinderGeometry(1.6, 1.6, 6.6, 16, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0xe8621a,
      emissive: 0xe8621a,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.85,
    });
    const liquidCore = new THREE.Mesh(coreGeometry, coreMaterial);
    glassPillar.add(liquidCore);

    // 6. Swirling Particle Rings (Double Helix)
    const particleCount = 350;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorSaffron = new THREE.Color("#E8621A");
    const colorGold = new THREE.Color("#F2A727");
    const colorForest = new THREE.Color("#2D5016");

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Create double helix / cylindrical coordinate storm around the pillar
      const angle = (i / 3) * 0.15;
      const radius = 6 + Math.random() * 8;
      const heightOffset = ((i / 3) / particleCount - 0.5) * 24;

      positions[i] = Math.cos(angle) * radius;
      positions[i + 1] = heightOffset + (Math.random() - 0.5) * 2;
      positions[i + 2] = Math.sin(angle) * radius;

      // Colors
      const rand = Math.random();
      let selectedColor = colorSaffron;
      if (rand > 0.5) {
        selectedColor = colorGold;
      } else if (rand > 0.85) {
        selectedColor = colorForest;
      }

      colors[i] = selectedColor.r;
      colors[i + 1] = selectedColor.g;
      colors[i + 2] = selectedColor.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle texture
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(8, 8, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 1.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      map: texture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // 7. Interactive Mouse Controls
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 8. Resize Listener
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 9. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Fluid orbital rotations
      points.rotation.y = elapsedTime * 0.12;
      points.rotation.x = Math.sin(elapsedTime * 0.05) * 0.1;

      // Pillar floating
      glassPillar.position.y = Math.sin(elapsedTime * 1.5) * 0.8;
      glassPillar.rotation.y = elapsedTime * 0.3;
      glassPillar.rotation.x = Math.cos(elapsedTime * 0.8) * 0.15;

      // Parallax camera easing
      targetX = mouseX * 8;
      targetY = -mouseY * 8;

      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 10. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none" />;
}

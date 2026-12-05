import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * RoyalThreeScene
 * ---------------
 * Full-bleed interactive 3D WebGL background powered by Three.js:
 * - Floating golden royal lanterns with warm inner light cores
 * - Swirling gold-dust & crimson petal particle universe
 * - Sacred geometric rotating 3D golden mandala rings in deep space
 * - Smooth pointer parallax + mood color shifts (locker, invitation, vip)
 */
export default function RoyalThreeScene({ mood = 'royal' }) {
  const mountRef = useRef(null);
  const moodRef = useRef(mood);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x140409, 0.032);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Ambient & Warm Royal Lights
    const ambientLight = new THREE.AmbientLight(0xffe6b8, 0.6);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xffca57, 2.4, 50);
    goldLight.position.set(5, 8, 12);
    scene.add(goldLight);

    const crimsonLight = new THREE.PointLight(0xb81d40, 2.0, 45);
    crimsonLight.position.set(-8, -5, 10);
    scene.add(crimsonLight);

    // 1. Sacred 3D Rotating Golden Filigree Mandala Rings
    const mandalaGroup = new THREE.Group();
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.22,
      wireframe: true,
    });
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xf5e1a4,
      transparent: true,
      opacity: 0.12,
      wireframe: true,
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.06, 12, 72), ringMat1);
    const midRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.04, 10, 48), ringMat2);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.03, 8, 36), ringMat1);
    mandalaGroup.add(outerRing, midRing, innerRing);
    mandalaGroup.position.set(0, 0, -10);
    scene.add(mandalaGroup);

    // 2. Floating 3D Royal Sky Lanterns
    const lanterns = [];
    const lanternGeo = new THREE.CylinderGeometry(0.24, 0.16, 0.56, 8, 1, false);
    const capGeo = new THREE.RingGeometry(0.08, 0.16, 8);
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xffd275,
      emissive: 0xff9d2e,
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0.86,
      roughness: 0.4,
    });
    const capMat = new THREE.MeshBasicMaterial({
      color: 0xfff5d6,
      side: THREE.DoubleSide,
    });

    const isMobile = window.innerWidth < 640;
    const LANTERN_COUNT = isMobile ? 14 : 26;
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const group = new THREE.Group();
      const body = new THREE.Mesh(lanternGeo, lanternMat);
      const bottomGlow = new THREE.Mesh(capGeo, capMat);
      bottomGlow.rotation.x = Math.PI / 2;
      bottomGlow.position.y = -0.27;
      group.add(body, bottomGlow);

      const scale = 0.55 + Math.random() * 0.9;
      group.scale.setScalar(scale);

      group.position.set(
        (Math.random() - 0.5) * 34,
        (Math.random() - 0.5) * 24,
        -12 + Math.random() * 18
      );

      scene.add(group);
      lanterns.push({
        mesh: group,
        speedY: 0.008 + Math.random() * 0.015,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayFreq: 0.4 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        baseX: group.position.x,
      });
    }

    // 3. Shimmering Gold Stardust & Rose Petals Particle Field
    const particleCount = isMobile ? 280 : 650;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color(0xf6d985);
    const roseColor = new THREE.Color(0xe65c7b);
    const ivoryColor = new THREE.Color(0xfff5dc);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 42;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 28;

      const pick = Math.random();
      const c = pick < 0.62 ? goldColor : pick < 0.85 ? ivoryColor : roseColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const starField = new THREE.Points(particlesGeo, particlesMat);
    scene.add(starField);

    // Interactive Pointer & Scroll Parallax
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const onMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse easing
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;

      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight));

      camera.position.x = currentMouse.x * 1.4;
      camera.position.y = currentMouse.y * 0.9 - scrollRatio * 2.2;
      camera.lookAt(0, -scrollRatio * 1.4, -4);

      // Subtle mood tinting (VIP Sanctuary = deeper starry sapphire-rose; Royal = crimson-gold)
      if (moodRef.current === 'vip') {
        crimsonLight.color.lerp(new THREE.Color(0x9b4dff), 0.03);
        goldLight.color.lerp(new THREE.Color(0xffd78c), 0.03);
      } else {
        crimsonLight.color.lerp(new THREE.Color(0xb81d40), 0.03);
        goldLight.color.lerp(new THREE.Color(0xffca57), 0.03);
      }

      // Rotate sacred 3D mandala rings
      outerRing.rotation.z = t * 0.08;
      outerRing.rotation.x = Math.sin(t * 0.2) * 0.25;
      midRing.rotation.z = -t * 0.12;
      midRing.rotation.y = Math.cos(t * 0.22) * 0.35;
      innerRing.rotation.z = t * 0.16;

      // Float lanterns gracefully upward
      lanterns.forEach((l) => {
        l.mesh.position.y += l.speedY;
        l.mesh.position.x = l.baseX + Math.sin(t * l.swayFreq + l.phase) * l.swayAmp;
        l.mesh.rotation.y = t * 0.35 + l.phase;
        if (l.mesh.position.y > 13.5) {
          l.mesh.position.y = -13.5;
        }
      });

      // Drift particles softly
      starField.rotation.y = t * 0.025;
      starField.rotation.x = Math.sin(t * 0.08) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
}

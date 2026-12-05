import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * RoyalVault3D
 * ------------
 * Interactive 3D Three.js Royal Golden Seal & Jeweled Lock Mechanism
 * displayed on the Access Key Gate page:
 * - Multi-layered spinning golden filigree rings (like a royal astrolabe lock)
 * - Faceted crimson-ruby octahedron jewel pulsing at the center
 * - Reacts dynamically to typing (`typingPulse`) and unlocks with a dramatic
 *   accelerating golden expansion (`isUnlocking`)!
 */
export default function RoyalVault3D({ isUnlocking = false, typingPulse = 0, isError = false }) {
  const containerRef = useRef(null);
  const stateRef = useRef({ isUnlocking, typingPulse, isError });

  useEffect(() => {
    stateRef.current = { isUnlocking, typingPulse, isError };
  }, [isUnlocking, typingPulse, isError]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, el.clientWidth / el.clientHeight, 0.1, 60);
    camera.position.set(0, 0, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    // Rich Studio Jewelry Lighting
    scene.add(new THREE.AmbientLight(0xfff0d4, 0.85));

    const keyLight = new THREE.PointLight(0xffd770, 4.2, 24);
    keyLight.position.set(3.5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff3366, 3.2, 20);
    rimLight.position.set(-4, -3, 4);
    scene.add(rimLight);

    const lockGroup = new THREE.Group();
    scene.add(lockGroup);

    // Gold Material
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe6be53,
      metalness: 0.92,
      roughness: 0.18,
    });
    const champagneMat = new THREE.MeshStandardMaterial({
      color: 0xf7e6b2,
      metalness: 0.88,
      roughness: 0.22,
    });

    // Outer Ornate Gold Ring
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.065, 20, 96), goldMat);
    // Decorative Gold Studs on Outer Ring
    const studGeo = new THREE.OctahedronGeometry(0.09, 0);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const stud = new THREE.Mesh(studGeo, champagneMat);
      stud.position.set(Math.cos(angle) * 1.92, Math.sin(angle) * 1.92, 0);
      ring1.add(stud);
    }

    // Middle Gyroscopic Ring
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.045, 16, 72), champagneMat);
    ring2.rotation.x = Math.PI / 5;

    // Inner Precision Ring
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.035, 16, 60), goldMat);
    ring3.rotation.y = Math.PI / 4;

    // Central Faceted Royal Ruby / Heart Gem
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: 0xb80f38,
      emissive: 0x5c061b,
      emissiveIntensity: 0.8,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), gemMat);

    // Orbiting Sparkles around the Seal
    const sparkCount = 48;
    const sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const r = 2.1 + Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      sparkPos[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      sparkPos[i * 3 + 1] = r * Math.sin(theta) * Math.cos(phi);
      sparkPos[i * 3 + 2] = r * Math.sin(phi);
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparks = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        color: 0xffe6a1,
        size: 0.08,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
      })
    );

    lockGroup.add(ring1, ring2, ring3, gem, sparks);

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let lastPulse = 0;
    let boostSpin = 0;
    let unlockProgress = 0;
    const clock = new THREE.Clock();
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { isUnlocking: unlocking, typingPulse: pulse, isError: err } = stateRef.current;

      if (pulse !== lastPulse) {
        lastPulse = pulse;
        boostSpin = Math.min(boostSpin + 0.14, 0.35);
      }
      boostSpin *= 0.94;

      if (unlocking) {
        unlockProgress = Math.min(1, unlockProgress + 0.024);
      }

      const speed = 1 + boostSpin * 8 + unlockProgress * 9;

      ring1.rotation.z += 0.004 * speed;
      ring1.rotation.y = Math.sin(t * 0.5) * 0.18 + mouse.x * 0.25;
      ring1.rotation.x = mouse.y * 0.2;

      ring2.rotation.x += 0.008 * speed;
      ring2.rotation.y += 0.011 * speed;

      ring3.rotation.y -= 0.014 * speed;
      ring3.rotation.z += 0.009 * speed;

      gem.rotation.y = t * 0.8 + unlockProgress * 6;
      gem.rotation.x = Math.sin(t * 1.1) * 0.25;
      const scalePulse = 1 + Math.sin(t * 2.4) * 0.04 + boostSpin * 0.25 + unlockProgress * 0.5;
      gem.scale.setScalar(scalePulse);

      if (err) {
        gemMat.emissive.lerp(new THREE.Color(0xff1e42), 0.2);
        lockGroup.position.x = Math.sin(t * 48) * 0.12;
      } else if (unlocking) {
        gemMat.color.lerp(new THREE.Color(0xffd76a), 0.1);
        gemMat.emissive.lerp(new THREE.Color(0xffb833), 0.1);
        lockGroup.position.x *= 0.85;
        ring1.scale.setScalar(1 + unlockProgress * 0.55);
        ring2.scale.setScalar(1 + unlockProgress * 0.4);
        ring3.scale.setScalar(1 + unlockProgress * 0.25);
      } else {
        gemMat.emissive.lerp(new THREE.Color(0x6e0820), 0.08);
        lockGroup.position.x *= 0.85;
      }

      sparks.rotation.y = -t * 0.22;
      sparks.rotation.x = t * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="mx-auto h-52 w-52 sm:h-60 sm:w-60 select-none"
      aria-label="Interactive 3D Royal Wedding Seal"
    />
  );
}

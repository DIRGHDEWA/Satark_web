import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, Eye, ShieldAlert, Sparkles, Layers } from 'lucide-react';

interface ThreeShieldCanvasProps {
  className?: string;
  isSosAlertActive?: boolean;
}

export const ThreeShieldCanvas: React.FC<ThreeShieldCanvasProps> = ({ 
  className = "w-full h-[460px] md:h-[540px]",
  isSosAlertActive = false
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [rotationSpeedMultiplier, setRotationSpeedMultiplier] = useState(1);
  const [collapsedDock, setCollapsedDock] = useState(false);
  const [activePreset, setActivePreset] = useState<'cyber' | 'stealth' | 'emergency'>('cyber');

  // Mutable state refs for render loop
  const stateRef = useRef({
    wireframe: false,
    speed: 1,
    isSos: false,
    preset: 'cyber',
    mouseX: 0,
    mouseY: 0,
    targetRotationY: 0,
    targetRotationX: 0,
    currentRotationY: 0,
    currentRotationX: 0,
    isDragging: false,
    previousMousePosition: { x: 0, y: 0 },
  });

  useEffect(() => {
    stateRef.current.wireframe = wireframeMode;
    stateRef.current.speed = rotationSpeedMultiplier;
    stateRef.current.isSos = isSosAlertActive;
    stateRef.current.preset = activePreset;
  }, [wireframeMode, rotationSpeedMultiplier, isSosAlertActive, activePreset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL guard as required by threejs skill
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030B16, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 2. RoomEnvironment Studio Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = roomEnvTexture;
    pmremGenerator.dispose();

    // 3. Studio PBR Lighting Rig
    const ambientLight = new THREE.AmbientLight(0x0a192f, 0.8);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x22D3EE, 0x071525, 1.2);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 3.5);
    keyLight.position.set(4, 5, 4);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.shadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const blueRimLight = new THREE.PointLight(0x168CFF, 4, 12);
    blueRimLight.position.set(-3, 2, -2);
    scene.add(blueRimLight);

    const redRimLight = new THREE.PointLight(0xFF304F, 4, 12);
    redRimLight.position.set(3, -2, -2);
    scene.add(redRimLight);

    // 4. Hero Shield Composite Procedural Assembly (3-12 parts)
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(0, 0.1, 0);
    scene.add(shieldGroup);

    // Part 1: Outer Hexagonal Shield Armor Hull
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 1.6);
    shieldShape.lineTo(1.15, 0.95);
    shieldShape.lineTo(1.15, -0.4);
    shieldShape.lineTo(0, -1.6);
    shieldShape.lineTo(-1.15, -0.4);
    shieldShape.lineTo(-1.15, 0.95);
    shieldShape.closePath();

    const extrudeSettings = {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    };

    const hullGeom = new THREE.ExtrudeGeometry(shieldShape, extrudeSettings);
    hullGeom.center();
    const hullMat = new THREE.MeshPhysicalMaterial({
      color: 0x081528,
      metalness: 0.85,
      roughness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
      envMapIntensity: 1.4,
    });
    const hullMesh = new THREE.Mesh(hullGeom, hullMat);
    hullMesh.castShadow = !isSoftwareGl;
    hullMesh.receiveShadow = !isSoftwareGl;
    shieldGroup.add(hullMesh);

    // Part 2: Inner Chamfered Bezel Plate
    const innerShape = new THREE.Shape();
    innerShape.moveTo(0, 1.4);
    innerShape.lineTo(0.95, 0.8);
    innerShape.lineTo(0.95, -0.3);
    innerShape.lineTo(0, -1.4);
    innerShape.lineTo(-0.95, -0.3);
    innerShape.lineTo(-0.95, 0.8);
    innerShape.closePath();

    const innerGeom = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    });
    innerGeom.center();
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x040B16,
      metalness: 0.95,
      roughness: 0.35,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    innerMesh.position.z = 0.12;
    shieldGroup.add(innerMesh);

    // Part 3: Blue Right Cyber Energy Curve
    const blueCurveShape = new THREE.Shape();
    blueCurveShape.moveTo(0, 1.4);
    blueCurveShape.quadraticCurveTo(1.0, 0.8, 0.95, -0.2);
    blueCurveShape.quadraticCurveTo(0.5, 0.3, 0.1, 0.5);
    blueCurveShape.lineTo(0, 1.4);
    blueCurveShape.closePath();

    const blueGeom = new THREE.ExtrudeGeometry(blueCurveShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    blueGeom.center();
    const blueMat = new THREE.MeshPhysicalMaterial({
      color: 0x168CFF,
      emissive: 0x0c4a8a,
      emissiveIntensity: 0.6,
      metalness: 0.6,
      roughness: 0.15,
      clearcoat: 1.0,
      envMapIntensity: 2.0,
    });
    const blueMesh = new THREE.Mesh(blueGeom, blueMat);
    blueMesh.position.set(0.3, 0.3, 0.18);
    shieldGroup.add(blueMesh);

    // Part 4: Crimson Left Emergency Alert Wing
    const redCurveShape = new THREE.Shape();
    redCurveShape.moveTo(0, -1.4);
    redCurveShape.quadraticCurveTo(-1.0, -0.3, -0.95, 0.5);
    redCurveShape.quadraticCurveTo(-0.4, -0.2, -0.1, -0.4);
    redCurveShape.lineTo(0, -1.4);
    redCurveShape.closePath();

    const redGeom = new THREE.ExtrudeGeometry(redCurveShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    redGeom.center();
    const redMat = new THREE.MeshPhysicalMaterial({
      color: 0xFF304F,
      emissive: 0x8a0c20,
      emissiveIntensity: 0.6,
      metalness: 0.6,
      roughness: 0.15,
      clearcoat: 1.0,
      envMapIntensity: 2.0,
    });
    const redMesh = new THREE.Mesh(redGeom, redMat);
    redMesh.position.set(-0.3, -0.2, 0.18);
    shieldGroup.add(redMesh);

    // Part 5: Central Polished Chrome 'S' Conduit
    const sCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.32, 0.55, 0.24),
      new THREE.Vector3(-0.15, 0.42, 0.25),
      new THREE.Vector3(-0.25, 0.15, 0.25),
      new THREE.Vector3(0.0, 0.0, 0.26),
      new THREE.Vector3(0.28, -0.18, 0.25),
      new THREE.Vector3(0.18, -0.48, 0.24),
      new THREE.Vector3(-0.3, -0.58, 0.23),
    ]);
    const sGeom = new THREE.TubeGeometry(sCurve, 48, 0.07, 12, false);
    const sMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.06,
      envMapIntensity: 2.5,
    });
    const sMesh = new THREE.Mesh(sGeom, sMat);
    shieldGroup.add(sMesh);

    // Part 6: Core Quantum Micro-Reactor Center Node
    const coreGeom = new THREE.OctahedronGeometry(0.14, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x22D3EE,
      emissive: 0x22D3EE,
      emissiveIntensity: 1.5,
      roughness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    coreMesh.position.set(0, 0, 0.25);
    shieldGroup.add(coreMesh);

    // Part 7 & 8: Dual Concentric Orbital Protective Energy Rings
    const ring1Geom = new THREE.TorusGeometry(1.9, 0.018, 12, 64);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x168CFF,
      emissive: 0x168CFF,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.15, 0.015, 12, 64);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x22D3EE,
      emissive: 0x22D3EE,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.9,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 5;
    scene.add(ring2);

    // Part 9: Floating Ground Hologram / Radar Base (Grounding contact plane)
    const diskGeom = new THREE.RingGeometry(0.3, 2.2, 32);
    const diskMat = new THREE.MeshBasicMaterial({
      color: 0x168CFF,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18,
      wireframe: true,
    });
    const radarDisk = new THREE.Mesh(diskGeom, diskMat);
    radarDisk.rotation.x = Math.PI / 2;
    radarDisk.position.y = -2.0;
    scene.add(radarDisk);

    // Part 10: Surrounding Quantum Particle Constellation
    const particleCount = 450;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi);
      particlePositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
      particleSpeeds[i] = 0.2 + Math.random() * 0.8;
    }
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x22D3EE,
      size: 0.04,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const particleCloud = new THREE.Points(particleGeom, particleMat);
    scene.add(particleCloud);

    // Pointer drag interaction (Smooth Orbit without external heavy OrbitControls dependency)
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      stateRef.current.isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      stateRef.current.previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!stateRef.current.isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - stateRef.current.previousMousePosition.x;
      const deltaY = clientY - stateRef.current.previousMousePosition.y;

      stateRef.current.targetRotationY += deltaX * 0.008;
      stateRef.current.targetRotationX += deltaY * 0.005;

      // Clamp vertical pitch so camera stays comfortable
      stateRef.current.targetRotationX = Math.max(-0.6, Math.min(0.6, stateRef.current.targetRotationX));

      stateRef.current.previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      stateRef.current.isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onPointerDown);
    domEl.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Pre-allocate scratch vectors outside render loop (Zero GC discipline)
    const clock = new THREE.Clock();
    let frameId = 0;

    // Render loop
    const tick = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsedTime = clock.getElapsedTime();
      const { speed, isSos, preset, wireframe } = stateRef.current;

      // Handle Preset Color Shifts & Wireframe
      hullMat.wireframe = wireframe;
      innerMat.wireframe = wireframe;
      blueMat.wireframe = wireframe;
      redMat.wireframe = wireframe;

      if (isSos || preset === 'emergency') {
        redMat.emissiveIntensity = 1.4 + Math.sin(elapsedTime * 6) * 0.6;
        blueMat.emissiveIntensity = 0.3;
        coreMat.color.setHex(0xFF304F);
        coreMat.emissive.setHex(0xFF304F);
      } else {
        redMat.emissiveIntensity = 0.6 + Math.sin(elapsedTime * 2) * 0.2;
        blueMat.emissiveIntensity = 0.8 + Math.cos(elapsedTime * 2.5) * 0.3;
        coreMat.color.setHex(0x22D3EE);
        coreMat.emissive.setHex(0x22D3EE);
      }

      // Smooth auto-rotation + damped user drag
      if (!stateRef.current.isDragging) {
        stateRef.current.targetRotationY += 0.45 * delta * speed;
      }

      // Exponential damping: current += (target - current) * (1 - exp(-k * dt))
      const dampFactor = 1 - Math.exp(-8 * delta);
      stateRef.current.currentRotationY += (stateRef.current.targetRotationY - stateRef.current.currentRotationY) * dampFactor;
      stateRef.current.currentRotationX += (stateRef.current.targetRotationX - stateRef.current.currentRotationX) * dampFactor;

      shieldGroup.rotation.y = stateRef.current.currentRotationY;
      shieldGroup.rotation.x = stateRef.current.currentRotationX;

      // Floating gentle bobbing
      shieldGroup.position.y = 0.1 + Math.sin(elapsedTime * 1.5) * 0.08;

      // Spin orbital rings and radar
      ring1.rotation.z += 0.4 * delta * speed;
      ring2.rotation.z -= 0.5 * delta * speed;
      radarDisk.rotation.z += 0.25 * delta;

      // Pulse core reactor
      coreMesh.rotation.x += 1.5 * delta;
      coreMesh.rotation.y += 1.2 * delta;

      // Animate particle drift
      const positions = particleGeom.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3 + 1;
        positions[idx] += Math.sin(elapsedTime * particleSpeeds[i] + i) * 0.002;
      }
      particleGeom.attributes.position.needsUpdate = true;
      particleCloud.rotation.y = elapsedTime * 0.08;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    // Cleanup resources cleanly on unmount
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', onPointerDown);
      domEl.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchend', onPointerUp);

      roomEnvTexture.dispose();
      hullGeom.dispose();
      hullMat.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      blueGeom.dispose();
      blueMat.dispose();
      redGeom.dispose();
      redMat.dispose();
      sGeom.dispose();
      sMat.dispose();
      coreGeom.dispose();
      coreMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      diskGeom.dispose();
      diskMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();

      renderer.dispose();
      if (domEl && domEl.parentElement) {
        domEl.parentElement.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div className={`relative ${className} select-none flex flex-col justify-end items-center`}>
      {/* Three.js canvas container */}
      <div 
        ref={mountRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Click and drag to rotate the 3D SATARK Shield"
      />

      {/* Top Spec Badge */}
      <div className="absolute top-3 left-4 pointer-events-none flex items-center gap-2 text-[11px] font-mono text-satark-cyan bg-[#071525]/85 border border-satark-cyan/25 px-3 py-1 rounded-full shadow-sm">
        <Sparkles className="w-3.5 h-3.5 text-satark-cyan animate-spin-slow" />
        <span>3D SHIELD CORE • INTERACTIVE</span>
      </div>

      <div className="absolute top-3 right-4 pointer-events-none text-[10px] font-mono text-satark-muted/80 bg-[#071525]/85 border border-white/10 px-2.5 py-1 rounded-md">
        DRAG TO ROTATE
      </div>

      {/* Unified Bottom Control Dock (Follows threejs skill ergonomics) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-[420px] transition-all">
        {/* Toggle Collapse */}
        <div className="flex justify-center -mb-2">
          <button
            onClick={() => setCollapsedDock(!collapsedDock)}
            className="text-[10px] font-mono tracking-wider text-slate-300 bg-[#071525] border border-satark-blue/30 px-3 py-0.5 rounded-t-lg hover:text-satark-cyan hover:bg-[#0A1D36] transition shadow-md"
          >
            {collapsedDock ? '▴ SHOW 3D CONTROLS' : '▾ HIDE 3D CONTROLS'}
          </button>
        </div>

        {!collapsedDock && (
          <div className="bg-[#071525]/95 border border-satark-blue/30 p-2.5 rounded-2xl shadow-xl flex items-center justify-between gap-2 text-xs">
            {/* Preset Selector */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActivePreset('cyber')}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition ${
                  activePreset === 'cyber' ? 'bg-satark-blue text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Cyber
              </button>
              <button
                onClick={() => setActivePreset('emergency')}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition ${
                  activePreset === 'emergency' ? 'bg-satark-red text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                SOS
              </button>
            </div>

            <div className="h-4 w-px bg-white/10" />

            {/* Wireframe Toggle */}
            <button
              onClick={() => setWireframeMode(!wireframeMode)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                wireframeMode ? 'bg-satark-cyan/20 text-satark-cyan border border-satark-cyan/40' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{wireframeMode ? 'Solid' : 'Mesh'}</span>
            </button>

            <div className="h-4 w-px bg-white/10" />

            {/* Rotation Speed multiplier */}
            <button
              onClick={() => setRotationSpeedMultiplier(rotationSpeedMultiplier === 1 ? 2 : rotationSpeedMultiplier === 2 ? 0 : 1)}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-slate-300 hover:text-satark-cyan transition"
              title="Change rotation speed"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="font-mono">{rotationSpeedMultiplier}x</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCw, ZoomIn, ZoomOut, Download, Layers, Moon, Box } from 'lucide-react';
import { METAL_FINISHES } from '../data/coinForgeConfig';

function createShapePath(shapeId) {
  const s = new THREE.Shape();
  if (shapeId === 'hexagon') {
    const r = 1.65;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return s;
  }
  if (shapeId === 'star') {
    const outer = 1.72;
    const inner = 0.82;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? outer : inner;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return s;
  }
  if (shapeId === 'shield') {
    s.moveTo(-1.35, 1.35);
    s.quadraticCurveTo(0, 1.58, 1.35, 1.35);
    s.lineTo(1.42, 0.15);
    s.quadraticCurveTo(1.25, -1.05, 0, -1.68);
    s.quadraticCurveTo(-1.25, -1.05, -1.42, 0.15);
    s.closePath();
    return s;
  }
  if (shapeId === 'dogtag') {
    const w = 1.15;
    const h = 1.68;
    const r = 0.35;
    s.moveTo(-w + r, h);
    s.lineTo(w - r, h);
    s.quadraticCurveTo(w, h, w, h - r);
    s.lineTo(w, -h + r);
    s.quadraticCurveTo(w, -h, w - r, -h);
    s.lineTo(-w + r, -h);
    s.quadraticCurveTo(-w, -h, -w, -h + r);
    s.lineTo(-w, h - r);
    s.quadraticCurveTo(-w, h, -w + r, h);
    s.closePath();
    return s;
  }
  // default: round
  s.absarc(0, 0, 1.62, 0, Math.PI * 2, false);
  return s;
}

function drawCurvedText(ctx, text, cx, cy, radius, startAngle, isBottom) {
  if (!text) return;
  const chars = text.toUpperCase().split('');
  const step = Math.min(0.11, 2.2 / Math.max(chars.length, 1));
  const totalAngle = (chars.length - 1) * step;

  ctx.save();
  ctx.font = 'bold 54px Oswald, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  chars.forEach((ch, idx) => {
    const offset = idx * step - totalAngle / 2;
    const angle = isBottom ? startAngle - offset : startAngle + offset;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(isBottom ? angle - Math.PI / 2 : angle + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

function drawEmblemGlyph(ctx, emblem, cx, cy, accentColor, metalColor) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = metalColor;
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 10;

  if (emblem === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, 110);
    ctx.bezierCurveTo(-170, 0, -140, -150, 0, -60);
    ctx.bezierCurveTo(140, -150, 170, 0, 0, 110);
    ctx.fill();
    ctx.stroke();
  } else if (emblem === 'star' || emblem === 'star-badge') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 150 : 68;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (emblem === 'shield-crest') {
    ctx.beginPath();
    ctx.moveTo(-110, -120);
    ctx.quadraticCurveTo(0, -145, 110, -120);
    ctx.lineTo(118, 10);
    ctx.quadraticCurveTo(95, 110, 0, 150);
    ctx.quadraticCurveTo(-95, 110, -118, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Detailed sculpted eagle/crest silhouette
    ctx.beginPath();
    ctx.moveTo(0, -135);
    ctx.lineTo(35, -75);
    ctx.lineTo(160, -95);
    ctx.lineTo(115, -20);
    ctx.lineTo(145, 35);
    ctx.lineTo(50, 25);
    ctx.lineTo(28, 135);
    ctx.lineTo(0, 105);
    ctx.lineTo(-28, 135);
    ctx.lineTo(-50, 25);
    ctx.lineTo(-145, 35);
    ctx.lineTo(-115, -20);
    ctx.lineTo(-160, -95);
    ctx.lineTo(-35, -75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function buildFaceTexture(design, side, uploadedLogoImg) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const finish = METAL_FINISHES.find((f) => f.id === design.finish) || METAL_FINISHES[0];
  const topText = side === 'front' ? design.frontTopText : design.backTopText;
  const bottomText = side === 'front' ? design.frontBottomText : design.backBottomText;
  const emblem = side === 'front' ? design.frontEmblem : design.backEmblem;

  // Base metallic plate
  const grad = ctx.createRadialGradient(cx * 0.85, cy * 0.85, 40, cx, cy, size * 0.52);
  grad.addColorStop(0, finish.color);
  grad.addColorStop(1, finish.secondary);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Outer raised metallic rim ring
  ctx.beginPath();
  ctx.arc(cx, cy, 465, 0, Math.PI * 2);
  ctx.lineWidth = 44;
  ctx.strokeStyle = finish.color;
  ctx.stroke();

  // Enamel outer ring
  ctx.beginPath();
  ctx.arc(cx, cy, 388, 0, Math.PI * 2);
  ctx.lineWidth = 92;
  ctx.strokeStyle = design.enamelPrimary || '#1b252f';
  ctx.stroke();

  // Inner accent ring
  ctx.beginPath();
  ctx.arc(cx, cy, 336, 0, Math.PI * 2);
  ctx.lineWidth = 10;
  ctx.strokeStyle = design.enamelAccent || '#ffcd01';
  ctx.stroke();

  // Center recessed enamel disc
  ctx.beginPath();
  ctx.arc(cx, cy, 326, 0, Math.PI * 2);
  ctx.fillStyle = design.enamelSecondary || '#343916';
  ctx.fill();

  // Rim text
  ctx.fillStyle = finish.color;
  drawCurvedText(ctx, topText, cx, cy, 388, -Math.PI / 2, false);
  drawCurvedText(ctx, bottomText, cx, cy, 388, Math.PI / 2, true);

  // Center emblem or uploaded logo
  if (side === 'front' && uploadedLogoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 235, 0, Math.PI * 2);
    ctx.clip();
    const scale = Math.min(440 / uploadedLogoImg.width, 440 / uploadedLogoImg.height);
    const w = uploadedLogoImg.width * scale;
    const h = uploadedLogoImg.height * scale;
    ctx.drawImage(uploadedLogoImg, cx - w / 2, cy - h / 2, w, h);
    ctx.restore();
  } else {
    drawEmblemGlyph(ctx, emblem, cx, cy, design.enamelAccent || '#ffcd01', finish.color);
  }

  // Serial number / tag on back
  if (side === 'back' && design.serialNumber) {
    ctx.fillStyle = finish.color;
    ctx.font = 'bold 34px Oswald, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`#${design.serialNumber}`, cx, cy + 250);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return { texture: tex, dataUrl: canvas.toDataURL('image/png') };
}

const Coin3DViewer = forwardRef(function Coin3DViewer(
  { design, uploadedLogoUrl, onSnapshotsReady, onSelectPart },
  ref
) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const coinGroupRef = useRef(null);
  const layersRef = useRef({});
  const stateRef = useRef({
    rotX: 0.12,
    rotY: -0.32,
    targetRotX: 0.12,
    targetRotY: -0.32,
    zoom: 5.4,
    spin: true,
    explode: false,
    dragging: false,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
  });

  const [viewMode, setViewMode] = useState('3d'); // '3d' | '2d'
  const [activeCam, setActiveCam] = useState('3/4');
  const [spin, setSpin] = useState(true);
  const [explode, setExplode] = useState(false);
  const [nightGlow, setNightGlow] = useState(false);
  const [proofUrls, setProofUrls] = useState({ front: '', back: '' });
  const [logoImg, setLogoImg] = useState(null);

  useEffect(() => {
    if (!uploadedLogoUrl) {
      setLogoImg(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setLogoImg(img);
    img.src = uploadedLogoUrl;
  }, [uploadedLogoUrl]);

  useImperativeHandle(ref, () => ({
    captureSnapshot: () => {
      if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return '';
      rendererRef.current.render(sceneRef.current, cameraRef.current);
      return rendererRef.current.domElement.toDataURL('image/png');
    },
    getProofUrls: () => proofUrls,
  }));

  // Initialize Three.js scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, stateRef.current.zoom);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffcd01, 1.4);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const coinGroup = new THREE.Group();
    scene.add(coinGroup);
    coinGroupRef.current = coinGroup;

    let animId;
    const animate = () => {
      const st = stateRef.current;
      if (st.spin && !st.dragging) {
        st.targetRotY += 0.008;
      }
      st.rotX += (st.targetRotX - st.rotX) * 0.1;
      st.rotY += (st.targetRotY - st.rotY) * 0.1;
      coinGroup.rotation.x = st.rotX;
      coinGroup.rotation.y = st.rotY;
      camera.position.z += (st.zoom - camera.position.z) * 0.12;

      // Explode layer separation
      const targetOffset = st.explode ? 0.55 : 0;
      const { frontPlate, backPlate, domeMesh } = layersRef.current;
      if (frontPlate) {
        frontPlate.position.z += (0.166 + targetOffset - frontPlate.position.z) * 0.12;
      }
      if (backPlate) {
        backPlate.position.z += (-0.166 - targetOffset - backPlate.position.z) * 0.12;
      }
      if (domeMesh) {
        domeMesh.position.z += (-1.1 + targetOffset * 1.4 - domeMesh.position.z) * 0.12;
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  // Rebuild 3D coin geometry & textures when design changes
  useEffect(() => {
    const coinGroup = coinGroupRef.current;
    if (!coinGroup) return;

    while (coinGroup.children.length > 0) {
      const child = coinGroup.children.pop();
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }

    const finish = METAL_FINISHES.find((f) => f.id === design.finish) || METAL_FINISHES[0];
    const shape = createShapePath(design.shape);

    const extrudeSettings = {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 64,
    };
    const coreGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    coreGeo.center();

    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.color),
      metalness: finish.metalness,
      roughness: finish.roughness,
    });
    const coreMesh = new THREE.Mesh(coreGeo, metalMat);
    coreMesh.name = 'rim-text';
    coinGroup.add(coreMesh);

    // Edge style detail for round coins
    if (design.shape === 'round' && design.edgeStyle !== 'flat') {
      const edgeGeo =
        design.edgeStyle === 'rope'
          ? new THREE.TorusGeometry(1.64, 0.055, 12, 80)
          : new THREE.CylinderGeometry(1.65, 1.65, 0.22, design.edgeStyle === 'reeded' ? 72 : 36, 1, true);
      if (design.edgeStyle !== 'rope') edgeGeo.rotateX(Math.PI / 2);
      const edgeMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(finish.secondary),
        metalness: finish.metalness,
        roughness: Math.min(0.45, finish.roughness + 0.1),
        wireframe: design.edgeStyle === 'diamond',
      });
      const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
      edgeMesh.name = 'edge';
      coinGroup.add(edgeMesh);
    }

    // Medal ribbon drape when productType === 'medal-ribbon'
    if (design.productType === 'medal-ribbon') {
      const ribbonGeo = new THREE.BoxGeometry(1.2, 1.1, 0.06);
      const ribbonMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color((design.ribbonColors && design.ribbonColors[0]) || '#1b252f'),
        roughness: 0.75,
        metalness: 0.1,
      });
      const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
      ribbonMesh.position.y = 2.05;
      ribbonMesh.name = 'hardware';
      coinGroup.add(ribbonMesh);
    }

    // Front & Back procedural artwork plates
    const frontRes = buildFaceTexture(design, 'front', logoImg);
    const backRes = buildFaceTexture(design, 'back', null);
    setProofUrls({ front: frontRes.dataUrl, back: backRes.dataUrl });
    if (onSnapshotsReady) {
      onSnapshotsReady({ front: frontRes.dataUrl, back: backRes.dataUrl });
    }

    const plateGeo = new THREE.CircleGeometry(1.52, 64);
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontRes.texture,
      bumpMap: frontRes.texture,
      bumpScale: design.relief === '3d-sculpted' ? 0.045 : 0.015,
      metalness: finish.metalness * 0.85,
      roughness: finish.roughness + 0.08,
      emissive: design.glowInDark ? new THREE.Color(design.enamelAccent || '#00f0ff') : new THREE.Color(0x000000),
      emissiveIntensity: design.glowInDark ? 0.32 : 0,
    });
    const frontPlate = new THREE.Mesh(plateGeo, frontMat);
    frontPlate.position.z = 0.166;
    frontPlate.name = 'front-art';
    coinGroup.add(frontPlate);

    const backMat = new THREE.MeshStandardMaterial({
      map: backRes.texture,
      bumpMap: backRes.texture,
      bumpScale: design.relief === '3d-sculpted' ? 0.04 : 0.015,
      metalness: finish.metalness * 0.85,
      roughness: finish.roughness + 0.08,
      emissive: design.glowInDark ? new THREE.Color(design.enamelAccent || '#00f0ff') : new THREE.Color(0x000000),
      emissiveIntensity: design.glowInDark ? 0.25 : 0,
    });
    const backPlate = new THREE.Mesh(plateGeo.clone(), backMat);
    backPlate.rotation.y = Math.PI;
    backPlate.position.z = -0.166;
    backPlate.name = 'back-art';
    coinGroup.add(backPlate);

    let domeMesh = null;
    if (design.epoxyDome) {
      const domeGeo = new THREE.SphereGeometry(1.52, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.18);
      domeGeo.rotateX(Math.PI / 2);
      const domeMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.22,
        roughness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      });
      domeMesh = new THREE.Mesh(domeGeo, domeMat);
      domeMesh.position.z = -1.1;
      coinGroup.add(domeMesh);
    }

    layersRef.current = { frontPlate, backPlate, domeMesh };
  }, [design, logoImg]);

  useEffect(() => {
    stateRef.current.spin = spin;
  }, [spin]);

  useEffect(() => {
    stateRef.current.explode = explode;
  }, [explode]);

  const setCameraPreset = (preset) => {
    setActiveCam(preset);
    setSpin(false);
    if (preset === 'Front') {
      stateRef.current.targetRotX = 0;
      stateRef.current.targetRotY = 0;
    } else if (preset === 'Back') {
      stateRef.current.targetRotX = 0;
      stateRef.current.targetRotY = Math.PI;
    } else if (preset === 'Edge') {
      stateRef.current.targetRotX = 0.08;
      stateRef.current.targetRotY = Math.PI / 2;
    } else {
      stateRef.current.targetRotX = 0.18;
      stateRef.current.targetRotY = -0.45;
    }
  };

  const handlePointerDown = (e) => {
    stateRef.current.dragging = true;
    stateRef.current.downX = e.clientX;
    stateRef.current.downY = e.clientY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.targetRotY += dx * 0.012;
    stateRef.current.targetRotX += dy * 0.012;
  };

  const handlePointerUp = (e) => {
    if (stateRef.current.dragging && e && onSelectPart) {
      const moved = Math.hypot(
        e.clientX - stateRef.current.downX,
        e.clientY - stateRef.current.downY
      );
      if (moved < 5 && rendererRef.current && cameraRef.current && coinGroupRef.current) {
        const rect = rendererRef.current.domElement.getBoundingClientRect();
        const mouse = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, cameraRef.current);
        const hits = raycaster.intersectObjects(coinGroupRef.current.children, false);
        if (hits.length > 0 && hits[0].object.name) {
          onSelectPart(hits[0].object.name);
        }
      }
    }
    stateRef.current.dragging = false;
  };

  const handleDownloadPng = () => {
    if (viewMode === '2d' && proofUrls.front) {
      const a = document.createElement('a');
      a.href = proofUrls.front;
      a.download = `${design.title || 'frontline-coin'}-proof.png`;
      a.click();
      return;
    }
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;
    rendererRef.current.render(sceneRef.current, cameraRef.current);
    const a = document.createElement('a');
    a.href = rendererRef.current.domElement.toDataURL('image/png');
    a.download = `${design.title || 'frontline-coin'}-3d.png`;
    a.click();
  };

  const handleDownloadObj = () => {
    const coinGroup = coinGroupRef.current;
    if (!coinGroup) return;
    let objOutput = `# Frontline Coins USA - ${design.title}\n`;
    let vertexOffset = 1;
    coinGroup.traverse((child) => {
      if (child.isMesh && child.geometry) {
        const pos = child.geometry.attributes.position;
        if (!pos) return;
        objOutput += `o ${child.name || 'CoinPart'}\n`;
        for (let i = 0; i < pos.count; i++) {
          objOutput += `v ${pos.getX(i).toFixed(4)} ${pos.getY(i).toFixed(4)} ${pos
            .getZ(i)
            .toFixed(4)}\n`;
        }
        const index = child.geometry.index;
        if (index) {
          for (let i = 0; i < index.count; i += 3) {
            objOutput += `f ${index.getX(i) + vertexOffset} ${index.getX(i + 1) + vertexOffset} ${
              index.getX(i + 2) + vertexOffset
            }\n`;
          }
        }
        vertexOffset += pos.count;
      }
    });
    const blob = new Blob([objOutput], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${design.title || 'frontline-coin'}.obj`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`rounded-[8px] border border-[#4b5320]/40 overflow-hidden shadow-lg transition-colors ${
        nightGlow ? 'bg-[#0c0b0b]' : 'bg-[#1b252f]'
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#343916] border-b border-[#4b5320]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`px-3 py-1 rounded-[4px] font-oswald text-[13px] uppercase ${
              viewMode === '3d'
                ? 'bg-[#ffcd01] text-[#343916] font-semibold'
                : 'bg-[#4b5320] text-white'
            }`}
          >
            3D
          </button>
          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`px-3 py-1 rounded-[4px] font-oswald text-[13px] uppercase ${
              viewMode === '2d'
                ? 'bg-[#ffcd01] text-[#343916] font-semibold'
                : 'bg-[#4b5320] text-white'
            }`}
          >
            2D
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#4b5320] hover:bg-[#ffcd01] hover:text-[#343916] text-white font-oswald text-[12px] uppercase transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> PNG
          </button>
          <button
            type="button"
            onClick={handleDownloadObj}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#4b5320] hover:bg-[#ffcd01] hover:text-[#343916] text-white font-oswald text-[12px] uppercase transition-colors"
          >
            <Box className="w-3.5 h-3.5" /> .OBJ
          </button>
        </div>
      </div>

      {/* Viewport */}
      {viewMode === '3d' ? (
        <div className="relative w-full h-[380px] sm:h-[460px]">
          <div
            ref={mountRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={() => (stateRef.current.dragging = false)}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          />
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/55 text-[#f0f0f0] font-sans text-[11px] whitespace-nowrap">
            Drag to rotate 360° • Tap any part to edit
          </div>
        </div>
      ) : (
        <div className="w-full h-[380px] sm:h-[460px] flex items-center justify-center gap-4 p-6 bg-[#111111]">
          {proofUrls.front && (
            <div className="text-center">
              <img
                src={proofUrls.front}
                alt="2D Front Proof"
                className="w-[180px] sm:w-[220px] h-auto rounded-full shadow-xl border-2 border-[#ffcd01]"
              />
              <p className="mt-2 font-oswald text-[13px] text-[#ffcd01] uppercase">Front Proof</p>
            </div>
          )}
          {proofUrls.back && (
            <div className="text-center">
              <img
                src={proofUrls.back}
                alt="2D Back Proof"
                className="w-[180px] sm:w-[220px] h-auto rounded-full shadow-xl border-2 border-[#4b5320]"
              />
              <p className="mt-2 font-oswald text-[13px] text-[#f0f0f0] uppercase">Back Proof</p>
            </div>
          )}
        </div>
      )}

      {/* Bottom Camera & Studio Controls */}
      <div className="px-4 py-3 bg-[#343916] border-t border-[#4b5320] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {['3/4', 'Front', 'Edge', 'Back'].map((cam) => (
            <button
              key={cam}
              type="button"
              onClick={() => setCameraPreset(cam)}
              className={`px-2.5 py-1 rounded-[4px] font-oswald text-[12px] uppercase ${
                activeCam === cam
                  ? 'bg-[#ffcd01] text-[#343916] font-semibold'
                  : 'bg-[#4b5320] text-white hover:bg-[#5c6628]'
              }`}
            >
              {cam}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setExplode((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] font-oswald text-[12px] uppercase ${
              explode ? 'bg-[#ffcd01] text-[#343916] font-semibold' : 'bg-[#4b5320] text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Explode
          </button>
          <button
            type="button"
            onClick={() => setSpin((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] font-oswald text-[12px] uppercase ${
              spin ? 'bg-[#ffcd01] text-[#343916] font-semibold' : 'bg-[#4b5320] text-white'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" /> Spin
          </button>
          <button
            type="button"
            onClick={() => setNightGlow((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] font-oswald text-[12px] uppercase ${
              nightGlow ? 'bg-[#ffcd01] text-[#343916] font-semibold' : 'bg-[#4b5320] text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5" /> Night Glow
          </button>
          <button
            type="button"
            aria-label="Zoom In"
            onClick={() => (stateRef.current.zoom = Math.max(3.6, stateRef.current.zoom - 0.5))}
            className="p-1.5 rounded-[4px] bg-[#4b5320] text-white hover:bg-[#ffcd01] hover:text-[#343916]"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Zoom Out"
            onClick={() => (stateRef.current.zoom = Math.min(8.0, stateRef.current.zoom + 0.5))}
            className="p-1.5 rounded-[4px] bg-[#4b5320] text-white hover:bg-[#ffcd01] hover:text-[#343916]"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});

export default Coin3DViewer;

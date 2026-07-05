import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw, Check, Download, AlertCircle, Eye, X, Lock, Unlock, Plus, RotateCcw, EyeOff } from 'lucide-react';

const textures = [
  { id: 'walnut', name: 'Royal Walnut (Matte)', type: 'Wood', url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80', color: '#3A2E2B' },
  { id: 'teak', name: 'Kashmiri Gold Teak', type: 'Wood', url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80', color: '#8A5A36' },
  { id: 'oak', name: 'Himalayan Oak (Textured)', type: 'Wood', url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80', color: '#B39274' },
  { id: 'marble_statuario', name: 'Bianco Statuario Marble', type: 'Marble', url: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80', color: '#E0E0E0' },
  { id: 'carbon_ash', name: 'Carbon Ash (Super-Matte)', type: 'Matte', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80', color: '#2C2D30' },
  { id: 'emerald_gloss', name: 'Imperial Emerald (High-Gloss)', type: 'Gloss', url: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80', color: '#093B29' },
  { id: 'sandstone', name: 'Kashmir Sandstone', type: 'Stone', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80', color: '#C5B9AC' }
];

export default function InteractiveVisualizer({ onClose, initialTexture }) {

  const videoRef = useRef(null);
  const cameraContainerRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [camError, setCamError] = useState(false);

  const [overlays, setOverlays] = useState([
    {
      id: 'panel-1', texture: initialTexture || textures[0],
      corners: { tl: {x:25,y:25}, tr: {x:40,y:25}, bl: {x:25,y:45}, br: {x:40,y:45} },
      rotation: 0, opacity: 0.85
    }
  ]);
  const [activeOverlayId, setActiveOverlayId] = useState('panel-1');
  const [allLocked, setAllLocked] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);
  const [dragging, setDragging] = useState(null);
  const [resizing, setResizing] = useState(null);
  const [flashActive, setFlashActive] = useState(false);

  const activeOverlay = overlays.find(o => o.id === activeOverlayId) || overlays[0];

  /* ── Perspective warp matrix helpers ── */

  function gaussElimination(A, b) {
    const n = 8;
    for (let i = 0; i < n; i++) {
      let maxRow = i;
      for (let k = i+1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
      [A[i], A[maxRow]] = [A[maxRow], A[i]];
      [b[i], b[maxRow]] = [b[maxRow], b[i]];
      for (let k = i+1; k < n; k++) {
        const f = A[k][i] / A[i][i];
        for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
        b[k] -= f * b[i];
      }
    }
    const x = new Array(n).fill(0);
    for (let i = n-1; i >= 0; i--) {
      x[i] = b[i];
      for (let j = i+1; j < n; j++) x[i] -= A[i][j] * x[j];
      x[i] /= A[i][i];
    }
    return x;
  }

  function solvePerspective(src, dst) {
    const A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const {x, y} = src[i], {x:xp, y:yp} = dst[i];
      A.push([x, y, 1, 0, 0, 0, -x*xp, -y*xp]); b.push(xp);
      A.push([0, 0, 0, x, y, 1, -x*yp, -y*yp]); b.push(yp);
    }
    const h = gaussElimination(A, b);
    return [[h[0],h[1],h[2]],[h[3],h[4],h[5]],[h[6],h[7],1]];
  }

  function toCSSMatrix3d(H) {
    return [H[0][0],H[1][0],0,H[2][0], H[0][1],H[1][1],0,H[2][1], 0,0,1,0, H[0][2],H[1][2],0,1];
  }

  /* ── Corner geometry helpers ── */

  function cornersCenter(corners) {
    const ks = ['tl','tr','bl','br'];
    return {
      x: ks.reduce((s,k) => s + corners[k].x, 0) / 4,
      y: ks.reduce((s,k) => s + corners[k].y, 0) / 4
    };
  }

  function rotatePoint(px, py, cx, cy, deg) {
    const rad = deg * Math.PI / 180;
    const dx = px - cx, dy = py - cy;
    return {
      x: cx + dx * Math.cos(rad) - dy * Math.sin(rad),
      y: cy + dx * Math.sin(rad) + dy * Math.cos(rad)
    };
  }

  function boundingSize(corners) {
    const xs = [corners.tl.x, corners.tr.x, corners.bl.x, corners.br.x];
    const ys = [corners.tl.y, corners.tr.y, corners.bl.y, corners.br.y];
    return {
      w: (Math.max(...xs) - Math.min(...xs)) / 100,
      h: (Math.max(...ys) - Math.min(...ys)) / 100
    };
  }

  function scaleCorners(corners, cx, cy, sx, sy) {
    const ks = ['tl','tr','bl','br'];
    const r = {};
    for (const k of ks) {
      r[k] = {
        x: cx + (corners[k].x - cx) * sx,
        y: cy + (corners[k].y - cy) * sy
      };
    }
    return r;
  }

  function computeAvgRotation(corners) {
    const top = Math.atan2(corners.tr.y - corners.tl.y, corners.tr.x - corners.tl.x);
    const bot = Math.atan2(corners.br.y - corners.bl.y, corners.br.x - corners.bl.x);
    return ((top + bot) / 2 * 180 / Math.PI + 360) % 360;
  }

  const startCamera = async () => {
    setCamError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setStreamActive(true);
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setCamError(true);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setStreamActive(false);
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  /* ── Camera overlay helpers ── */

  const addOverlay = (x, y) => {
    const newId = `panel-${Date.now()}`;
    setOverlays(prev => [...prev, {
      id: newId, texture: activeOverlay.texture,
      corners: {
        tl: {x, y}, tr: {x: x+15, y},
        bl: {x, y: y+20}, br: {x: x+15, y: y+20}
      },
      rotation: 0, opacity: 0.85
    }]);
    setActiveOverlayId(newId);
  };

  const removeOverlay = (id) => {
    setOverlays(prev => {
      const filtered = prev.filter(o => o.id !== id);
      if (filtered.length === 0) {
        return [{ id: 'panel-1', texture: textures[0], corners: { tl: {x:25,y:25}, tr: {x:40,y:25}, bl: {x:25,y:45}, br: {x:40,y:45} }, rotation: 0, opacity: 0.85 }];
      }
      return filtered;
    });
    if (activeOverlayId === id) {
      const remaining = overlays.filter(o => o.id !== id);
      setActiveOverlayId(remaining.length > 0 ? remaining[0].id : 'panel-1');
    }
  };

  const resetOverlays = () => {
    setOverlays([{ id: 'panel-1', texture: textures[0], corners: { tl: {x:25,y:25}, tr: {x:40,y:25}, bl: {x:25,y:45}, br: {x:40,y:45} }, rotation: 0, opacity: 0.85 }]);
    setActiveOverlayId('panel-1');
    setAllLocked(false);
    setIsPeeking(false);
  };

  const updateOverlay = (id, updates) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o));
  };

  /* ── Drag handlers ── */

  const handleOverlayPointerDown = (e, id) => {
    if (allLocked || !cameraContainerRef.current) return;
    e.stopPropagation();
    const overlay = overlays.find(o => o.id === id);
    if (!overlay) return;
    setActiveOverlayId(id);
    const rect = cameraContainerRef.current.getBoundingClientRect();
    setDragging({
      id,
      startPctX: ((e.clientX - rect.left) / rect.width) * 100,
      startPctY: ((e.clientY - rect.top) / rect.height) * 100,
      initCorners: JSON.parse(JSON.stringify(overlay.corners))
    });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCornerPointerDown = (e, id, cornerKey) => {
    if (allLocked || !cameraContainerRef.current) return;
    e.stopPropagation();
    const overlay = overlays.find(o => o.id === id);
    if (!overlay) return;
    setActiveOverlayId(id);
    setResizing({
      id, cornerKey,
      startX: e.clientX, startY: e.clientY,
      initCorners: JSON.parse(JSON.stringify(overlay.corners))
    });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleContainerPointerMove = (e) => {
    if (!cameraContainerRef.current) return;
    const rect = cameraContainerRef.current.getBoundingClientRect();
    if (dragging) {
      const pctX = ((e.clientX - rect.left) / rect.width) * 100;
      const pctY = ((e.clientY - rect.top) / rect.height) * 100;
      const dx = pctX - dragging.startPctX;
      const dy = pctY - dragging.startPctY;
      setOverlays(prev => prev.map(o => {
        if (o.id !== dragging.id) return o;
        const c = {};
        for (const k of ['tl','tr','bl','br']) {
          c[k] = {
            x: Math.max(0, Math.min(100, dragging.initCorners[k].x + dx)),
            y: Math.max(0, Math.min(100, dragging.initCorners[k].y + dy))
          };
        }
        return { ...o, corners: c };
      }));
    } else if (resizing) {
      const dx = ((e.clientX - rect.left) / rect.width) * 100 - ((resizing.startX - rect.left) / rect.width) * 100;
      const dy = ((e.clientY - rect.top) / rect.height) * 100 - ((resizing.startY - rect.top) / rect.height) * 100;
      setOverlays(prev => prev.map(o => {
        if (o.id !== resizing.id) return o;
        const k = resizing.cornerKey;
        const c = JSON.parse(JSON.stringify(o.corners));
        c[k] = {
          x: Math.max(0, Math.min(100, resizing.initCorners[k].x + dx)),
          y: Math.max(0, Math.min(100, resizing.initCorners[k].y + dy))
        };
        return { ...o, corners: c };
      }));
    }
  };

  const handleContainerPointerUp = () => {
    setDragging(null);
    setResizing(null);
  };

  /* ── Canvas snapshot ── */

  const finishSnapshot = (canvas) => {
    setFlashActive(false);
    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = `shah-industries-room-${Date.now()}.png`;
      a.href = url;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const captureSnapshot = () => {
    setFlashActive(true);
    const videoEl = videoRef.current;
    if (!videoEl || !videoEl.videoWidth) {
      setTimeout(() => setFlashActive(false), 450);
      return;
    }

    const canvas = document.createElement('canvas');
    const w = canvas.width = videoEl.videoWidth;
    const h = canvas.height = videoEl.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoEl, 0, 0);

    let loaded = 0;
    const total = overlays.length;

    if (total === 0) {
      finishSnapshot(canvas);
      return;
    }

    overlays.forEach(overlay => {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const c = overlay.corners;
        const tl = { x: (c.tl.x/100)*w, y: (c.tl.y/100)*h };
        const tr = { x: (c.tr.x/100)*w, y: (c.tr.y/100)*h };
        const bl = { x: (c.bl.x/100)*w, y: (c.bl.y/100)*h };
        const br = { x: (c.br.x/100)*w, y: (c.br.y/100)*h };
        const left = Math.min(tl.x,tr.x,bl.x,br.x);
        const top = Math.min(tl.y,tr.y,bl.y,br.y);
        const right = Math.max(tl.x,tr.x,bl.x,br.x);
        const bottom = Math.max(tl.y,tr.y,bl.y,br.y);
        ctx.save();
        ctx.globalAlpha = overlay.opacity;
        ctx.beginPath();
        ctx.moveTo(tl.x, tl.y);
        ctx.lineTo(tr.x, tr.y);
        ctx.lineTo(br.x, br.y);
        ctx.lineTo(bl.x, bl.y);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, left, top, right-left, bottom-top);
        ctx.restore();
        loaded++;
        if (loaded === total) finishSnapshot(canvas);
      };
      img.onerror = () => {
        loaded++;
        if (loaded === total) finishSnapshot(canvas);
      };
      img.src = overlay.texture.url;
    });
  };

  /* ── Texture selection in camera mode ── */

  const handleCameraTextureSelect = (texture) => {
    updateOverlay(activeOverlayId, { texture });
  };

  /* ── Render ── */

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col md:flex-row overflow-hidden font-sans">

      {/* Visualizer Area */}
      <div className="flex-1 relative bg-dark flex items-center justify-center h-[60vh] md:h-full">
        {flashActive && (
          <div className="absolute inset-0 bg-white z-50 animate-ping opacity-75" />
        )}

        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors border border-white/20"
        >
          <X className="w-6 h-6" />
        </button>

        {camError ? (
          <div className="max-w-md text-center p-6 text-white flex flex-col items-center gap-4">
            <AlertCircle className="w-12 h-12 text-red-500" />
            <h3 className="text-xl font-bold">Camera Access Restricted</h3>
            <p className="text-gray-400 text-sm">
              Please enable camera permission in your browser settings to try this feature.
            </p>
            <button onClick={startCamera} className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white font-medium flex items-center gap-2 hover:bg-white/20 transition-all">
              <RefreshCw className="w-4 h-4" /> Grant Permission
            </button>
          </div>
        ) : (
          <div
            ref={cameraContainerRef}
            className="relative w-full h-full select-none"
            onPointerMove={handleContainerPointerMove}
            onPointerUp={handleContainerPointerUp}
            onPointerCancel={handleContainerPointerUp}
          >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover pointer-events-none"
                />

                {/* Viewfinder overlay */}
                <div className="absolute inset-0 pointer-events-none border-[16px] border-black/20">
                  <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-white/50" />
                  <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-white/50" />
                  <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-white/50" />
                  <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-white/50" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <div className="w-6 h-0.5 bg-white/30" />
                    <div className="h-6 w-0.5 bg-white/30 absolute" />
                  </div>
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white tracking-widest font-mono border border-white/10 uppercase flex items-center gap-2 pointer-events-auto">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                    LIVE CAMERA
                  </div>
                </div>

                {/* Draggable overlay panels */}
                <div className="absolute inset-0">
                  {overlays.map((overlay) => {
                    const isActive = overlay.id === activeOverlayId;
                    const rect = cameraContainerRef.current?.getBoundingClientRect();
                    const cw = rect?.width || 800;
                    const ch = rect?.height || 600;
                    const c = overlay.corners;
                    const pcts = [c.tl, c.tr, c.bl, c.br];
                    const left = Math.min(...pcts.map(p=>p.x));
                    const top = Math.min(...pcts.map(p=>p.y));
                    const right = Math.max(...pcts.map(p=>p.x));
                    const bottom = Math.max(...pcts.map(p=>p.y));
                    const eLeft = (left/100)*cw, eTop = (top/100)*ch;
                    const eW = (right-left)/100*cw, eH = (bottom-top)/100*ch;
                    const src = [
                      {x:0,y:0},{x:eW,y:0},{x:0,y:eH},{x:eW,y:eH}
                    ];
                    const dst = pcts.map(p => ({
                      x: (p.x/100)*cw - eLeft,
                      y: (p.y/100)*ch - eTop
                    }));
                    const H = solvePerspective(src, dst);
                    const m3d = toCSSMatrix3d(H);
                    return (
                      <div
                        key={overlay.id}
                        className={`absolute ${
                          isActive ? 'ring-2 ring-white ring-offset-2 ring-offset-black/60' : 'border border-white/20'
                        } ${allLocked ? 'cursor-default' : 'cursor-grab'} ${isPeeking ? 'opacity-0' : ''}`}
                        style={{
                          left: `${left}%`,
                          top: `${top}%`,
                          width: `${right-left}%`,
                          height: `${bottom-top}%`,
                          transform: `matrix3d(${m3d.join(',')})`,
                          transformOrigin: '0 0',
                          opacity: isPeeking ? 0 : overlay.opacity,
                          backgroundImage: `url(${overlay.texture.url})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          mixBlendMode: overlay.texture.type === 'Marble' ? 'overlay' : 'multiply',
                          touchAction: 'none',
                          zIndex: isActive ? 20 : 10,
                        }}
                        onPointerDown={(e) => handleOverlayPointerDown(e, overlay.id)}
                      >
                        {/* Remove button */}
                        {!allLocked && (
                          <button
                            onClick={(e) => { e.stopPropagation(); removeOverlay(overlay.id); }}
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/60 text-white/80 hover:bg-white hover:text-dark transition-all flex items-center justify-center z-10"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}

                        {/* Label */}
                        <div className="absolute bottom-0 inset-x-0 bg-black/50 backdrop-blur-sm px-2 py-1 text-[10px] text-white/80 font-semibold truncate opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                          {overlay.texture.name}
                        </div>

                        {/* Panel count badge */}
                        <div className="absolute top-1.5 left-1.5 bg-black/50 text-white/60 text-[9px] font-mono px-1.5 py-0.5 rounded">
                          {overlays.indexOf(overlay) + 1}
                        </div>

                        {/* 8-point stretch handles */}
                        {isActive && !allLocked && (
                          <>
                            {['tl','tr','bl','br'].map(k => (
                              <div
                                key={k}
                                onPointerDown={(e) => handleCornerPointerDown(e, overlay.id, k)}
                                className={`absolute w-3 h-3 bg-white border border-dark rounded-sm z-20 cursor-pointer
                                  ${k === 'tl' ? 'top-0 left-0 -translate-x-1/2 -translate-y-1/2' : ''}
                                  ${k === 'tr' ? 'top-0 left-full -translate-x-1/2 -translate-y-1/2' : ''}
                                  ${k === 'bl' ? 'top-full left-0 -translate-x-1/2 -translate-y-1/2' : ''}
                                  ${k === 'br' ? 'top-full left-full -translate-x-1/2 -translate-y-1/2' : ''}
                                `}
                              />
                            ))}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
          </div>
        )}
      </div>

      {/* ══════ Control Panel Sidebar ══════ */}
      <div className="w-full md:w-96 bg-dark border-t md:border-t-0 md:border-l border-white/10 flex flex-col h-[40vh] md:h-full z-10 text-white">

        <div className="p-4 border-b border-white/10 shrink-0">
          <h2 className="text-lg font-bold font-display text-white tracking-wider">AR ROOM VISUALIZER</h2>
          <p className="text-xs text-gray-400">Shah Industries Surface Suite</p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {/* ── Camera controls ── */}
          <div className="mb-4 mt-4 space-y-3">
            {/* Toolbar */}
            <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setAllLocked(!allLocked)}
                  className={`flex-1 py-2 px-2 rounded-lg text-[10px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                    allLocked ? 'bg-white/20 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                  }`}
                  title={allLocked ? 'Unlock panels' : 'Lock panels in place'}
                >
                  {allLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                  {allLocked ? 'Locked' : 'Lock'}
                </button>

                <button
                  onClick={() => addOverlay(15 + Math.random() * 30, 15 + Math.random() * 30)}
                  disabled={allLocked || overlays.length >= 6}
                  className={`flex-1 py-2 px-2 rounded-lg text-[10px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                    allLocked || overlays.length >= 6
                      ? 'bg-white/5 text-white/20 cursor-not-allowed'
                      : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                  }`}
                  title="Add another material panel"
                >
                  <Plus className="w-3 h-3" /> Add
                </button>

                <button
                  onClick={resetOverlays}
                  className="flex-1 py-2 px-2 rounded-lg text-[10px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-all"
                  title="Reset all panels"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>

                <button
                  onClick={() => setIsPeeking(!isPeeking)}
                  className={`flex-1 py-2 px-2 rounded-lg text-[10px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                    isPeeking ? 'bg-white/20 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                  }`}
                  title={isPeeking ? 'Show panels' : 'Peek through panels'}
                >
                  {isPeeking ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  {isPeeking ? 'Showing' : 'Peek'}
                </button>
              </div>

              {/* Active overlay slider controls */}
              {activeOverlay && (() => {
                const rect = cameraContainerRef.current?.getBoundingClientRect();
                const cw = rect?.width || 800;
                const ch = rect?.height || 600;
                const size = boundingSize(activeOverlay.corners);
                const curW = Math.round(size.w * cw);
                const curH = Math.round(size.h * ch);
                const curRot = Math.round(computeAvgRotation(activeOverlay.corners));
                const center = cornersCenter(activeOverlay.corners);
                return (
                <div className="bg-white/5 rounded-lg p-3 space-y-2.5 border border-white/5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 flex items-center justify-between">
                    <span>Active Panel #{overlays.indexOf(activeOverlay) + 1}</span>
                    <span className="text-white/60 font-semibold truncate max-w-[120px]">{activeOverlay.texture.name}</span>
                  </div>

                  <div className="text-[10px] text-gray-400 italic leading-relaxed">
                    Drag corners to shape. Drag panel to reposition.
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>Width</span><span>{curW}px</span>
                    </div>
                    <input
                      type="range" min="30" max="800" step="5"
                      value={Math.min(800, Math.max(30, curW))}
                      onChange={(e) => {
                        const newW = parseInt(e.target.value);
                        const scale = curW > 0 ? newW / curW : 1;
                        setOverlays(prev => prev.map(o =>
                          o.id === activeOverlayId ? { ...o, corners: scaleCorners(o.corners, center.x, center.y, scale, 1) } : o
                        ));
                      }}
                      className="w-full accent-white h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>Height</span><span>{curH}px</span>
                    </div>
                    <input
                      type="range" min="40" max="1000" step="5"
                      value={Math.min(1000, Math.max(40, curH))}
                      onChange={(e) => {
                        const newH = parseInt(e.target.value);
                        const scale = curH > 0 ? newH / curH : 1;
                        setOverlays(prev => prev.map(o =>
                          o.id === activeOverlayId ? { ...o, corners: scaleCorners(o.corners, center.x, center.y, 1, scale) } : o
                        ));
                      }}
                      className="w-full accent-white h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>Rotation</span><span>{curRot}°</span>
                    </div>
                    <input
                      type="range" min="0" max="360" step="1"
                      value={curRot}
                      onChange={(e) => {
                        const newRot = parseInt(e.target.value);
                        const delta = ((newRot - curRot) + 360) % 360;
                        if (delta === 0) return;
                        const ks = ['tl','tr','bl','br'];
                        const newCorners = { ...activeOverlay.corners };
                        for (const k of ks) {
                          const p = rotatePoint(activeOverlay.corners[k].x, activeOverlay.corners[k].y, center.x, center.y, delta);
                          newCorners[k] = { x: Math.max(0, Math.min(100, p.x)), y: Math.max(0, Math.min(100, p.y)) };
                        }
                        setOverlays(prev => prev.map(o =>
                          o.id === activeOverlayId ? { ...o, corners: newCorners } : o
                        ));
                      }}
                      className="w-full accent-white h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>Opacity</span><span>{Math.round(activeOverlay.opacity * 100)}%</span>
                    </div>
                    <input
                      type="range" min="0.1" max="1" step="0.05"
                      value={activeOverlay.opacity}
                      onChange={(e) => updateOverlay(activeOverlayId, { opacity: parseFloat(e.target.value) })}
                      className="w-full accent-white h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
                );
              })()}

              {isPeeking && (
                <div className="text-[10px] text-white/40 font-mono text-center italic border border-dashed border-white/10 rounded-lg py-2">
                  Peek mode — panels are hidden. Click "Showing" to restore.
                </div>
              )}
            </div>

          {/* ── Texture selector ── */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Select Material
            </h3>

            <div className="flex flex-col gap-2 max-h-[280px] overflow-y-auto pr-1">
              {textures.map((texture) => {
                const isSelected = activeOverlay?.texture?.id === texture.id;

                return (
                  <button
                    key={texture.id}
                    onClick={() => handleCameraTextureSelect(texture)}
                    className={`p-2 rounded-lg border text-left flex items-center gap-3 transition-all ${
                      isSelected ? 'border-white bg-white/10' : 'border-white/10 hover:border-white/20 bg-black/20'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-md border border-white/15 bg-cover bg-center shrink-0"
                      style={{ backgroundImage: `url(${texture.url})` }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold truncate">{texture.name}</div>
                      <div className="text-[10px] text-gray-400">{texture.type} Finish</div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-dark" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-white/10 bg-black/50 shrink-0 flex gap-2">
          <button
            onClick={captureSnapshot}
            className="flex-1 py-2.5 px-4 rounded-lg bg-white text-dark font-mono font-semibold text-[10px] uppercase tracking-[0.1em] flex items-center justify-center gap-2 hover:bg-white/90 transition-all"
          >
            <Download className="w-3.5 h-3.5" /> Snapshot
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-lg bg-white/5 border border-white/10 text-white/70 text-[10px] font-mono uppercase tracking-[0.1em] hover:bg-white/10 transition-all"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

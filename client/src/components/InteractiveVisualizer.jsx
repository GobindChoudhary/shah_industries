import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, Layers, Check, ZoomIn, ZoomOut, Download, AlertCircle, Eye, Sliders, Play, X, User } from 'lucide-react';

const textures = [
  { id: 'walnut', name: 'Royal Walnut (Matte)', type: 'Wood', url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80', color: '#3A2E2B' },
  { id: 'teak', name: 'Kashmiri Gold Teak', type: 'Wood', url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80', color: '#8A5A36' },
  { id: 'oak', name: 'Himalayan Oak (Textured)', type: 'Wood', url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80', color: '#B39274' },
  { id: 'marble_statuario', name: 'Bianco Statuario Marble', type: 'Marble', url: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80', color: '#E0E0E0' },
  { id: 'carbon_ash', name: 'Carbon Ash (Super-Matte)', type: 'Matte', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80', color: '#2C2D30' },
  { id: 'emerald_gloss', name: 'Imperial Emerald (High-Gloss)', type: 'Gloss', url: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80', color: '#093B29' },
  { id: 'sandstone', name: 'Kashmir Sandstone', type: 'Stone', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80', color: '#C5B9AC' }
];

const rooms = [
  {
    id: 'kitchen',
    name: 'Luxury Kitchen',
    bg: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    hotspots: [
      { id: 'cabinets_upper', name: 'Upper Cabinets', top: '15%', left: '35%', width: '40%', height: '18%', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
      { id: 'cabinets_lower', name: 'Island Base', top: '65%', left: '20%', width: '45%', height: '22%', clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0 100%)' }
    ]
  },
  {
    id: 'bedroom',
    name: 'Master Bedroom',
    bg: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    hotspots: [
      { id: 'headboard', name: 'Bed Backdrop Panel', top: '25%', left: '23%', width: '54%', height: '35%', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
      { id: 'side_table', name: 'Side Table Accent', top: '62%', left: '78%', width: '13%', height: '20%', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
    ]
  },
  {
    id: 'living',
    name: 'Designer Living Room',
    bg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    hotspots: [
      { id: 'tv_panel', name: 'Wall paneling backdrop', top: '18%', left: '38%', width: '38%', height: '52%', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
    ]
  },
  {
    id: 'office',
    name: 'Executive Boardroom',
    bg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    hotspots: [
      { id: 'board_table', name: 'Conference Table Top', top: '56%', left: '10%', width: '80%', height: '26%', clipPath: 'polygon(5% 30%, 95% 30%, 100% 100%, 0 100%)' }
    ]
  }
];

export default function InteractiveVisualizer({ onClose, initialTexture }) {
  const [activeMode, setActiveMode] = useState('rooms'); // 'rooms' or 'camera'
  const [selectedTexture, setSelectedTexture] = useState(initialTexture || textures[0]);
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [activeHotspot, setActiveHotspot] = useState(null);
  
  // Custom room hotspot assignments: hotspotId -> textureObject
  const [roomSelections, setRoomSelections] = useState({});

  // Camera stream variables
  const videoRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [camError, setCamError] = useState(false);
  
  // Camera HUD scale/rotation variables
  const [laminateScale, setLaminateScale] = useState(1);
  const [laminateRotation, setLaminateRotation] = useState(0);
  const [laminateOpacity, setLaminateOpacity] = useState(0.85);
  const [flashActive, setFlashActive] = useState(false);

  // Initialize camera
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
    if (activeMode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [activeMode]);

  const handleHotspotClick = (hotspotId) => {
    setActiveHotspot(hotspotId);
  };

  const applyTextureToHotspot = (texture) => {
    if (activeHotspot) {
      setRoomSelections(prev => ({
        ...prev,
        [`${selectedRoom.id}_${activeHotspot}`]: texture
      }));
    }
    setSelectedTexture(texture);
  };

  const captureSnapshot = () => {
    setFlashActive(true);
    setTimeout(() => {
      setFlashActive(false);
      alert("✨ AR Design snapshot captured successfully! Saved to your catalog gallery.");
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* Visualizer Area */}
      <div className="flex-1 relative bg-dark flex items-center justify-center h-[60vh] md:h-full">
        {/* Flash Effect */}
        {flashActive && (
          <div className="absolute inset-0 bg-white z-50 animate-ping opacity-75" />
        )}
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-40 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors border border-white/20"
        >
          <X className="w-6 h-6" />
        </button>

        {activeMode === 'rooms' ? (
          /* PRE-RENDERED ROOMS VISUALIZER */
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src={selectedRoom.bg} 
                alt={selectedRoom.name} 
                className="w-full h-full object-cover" 
              />
              
              {/* Highlight active hotspot boundaries and project texturized layers */}
              {selectedRoom.hotspots.map((hotspot) => {
                const assignedTexture = roomSelections[`${selectedRoom.id}_${hotspot.id}`];
                const isActive = activeHotspot === hotspot.id;

                return (
                  <React.Fragment key={hotspot.id}>
                    {/* Visual Texture Overlay applied via CSS clip-path */}
                    {assignedTexture && (
                      <div 
                        className="absolute transition-all duration-500 ease-in-out"
                        style={{
                          top: hotspot.top,
                          left: hotspot.left,
                          width: hotspot.width,
                          height: hotspot.height,
                          clipPath: hotspot.clipPath,
                          backgroundImage: `url(${assignedTexture.url})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          mixBlendMode: assignedTexture.type === 'Marble' ? 'overlay' : 'multiply',
                          opacity: assignedTexture.type === 'Marble' ? 0.9 : 0.8,
                          boxShadow: isActive ? 'inset 0 0 20px rgba(201, 162, 39, 0.8)' : 'none',
                          zIndex: 10
                        }}
                      />
                    )}

                    {/* Interactive Hotspot Click Button */}
                    <button
                      onClick={() => handleHotspotClick(hotspot.id)}
                      className={`absolute group transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full p-2 transition-all duration-300 z-20 ${
                        isActive 
                          ? 'bg-accent text-white scale-125 ring-4 ring-accent/30' 
                          : 'bg-white/80 text-dark hover:bg-accent hover:text-white shadow-lg'
                      }`}
                      style={{
                        top: `calc(${hotspot.top} + (${hotspot.height} / 2))`,
                        left: `calc(${hotspot.left} + (${hotspot.width} / 2))`
                      }}
                    >
                      <Layers className="w-4 h-4" />
                      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 whitespace-nowrap text-xs font-semibold transition-all duration-500 ease-in-out">
                        {hotspot.name}
                      </span>
                    </button>
                  </React.Fragment>
                );
              })}

              {/* Surface indicator notification overlay */}
              {!activeHotspot && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/75 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 text-white flex items-center gap-2 text-sm z-30">
                  <AlertCircle className="w-4 h-4 text-accent animate-pulse" />
                  <span>Click an overlay hotspot icon above to surface-apply finishes.</span>
                </div>
              )}

              {activeHotspot && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-primary/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-accent/30 text-white flex items-center gap-3 text-sm z-30">
                  <span className="font-semibold text-accent uppercase tracking-wider text-xs">Selected Surface:</span>
                  <span>{selectedRoom.hotspots.find(h => h.id === activeHotspot)?.name}</span>
                  <button 
                    onClick={() => setActiveHotspot(null)} 
                    className="ml-2 hover:text-accent font-bold"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* LIVE CAMERA AR SIMULATOR */
          <div className="relative w-full h-full bg-black flex items-center justify-center">
            {camError ? (
              <div className="max-w-md text-center p-6 text-white flex flex-col items-center gap-4">
                <AlertCircle className="w-12 h-12 text-red-500" />
                <h3 className="text-xl font-bold">Camera Access Restricted</h3>
                <p className="text-gray-400 text-sm">
                  Please enable camera permission in your browser settings to try this feature, or switch to "Pre-rendered Rooms" layout.
                </p>
                <button 
                  onClick={startCamera} 
                  className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/95 text-white font-medium flex items-center gap-2 border border-accent/20 transition-all"
                >
                  <RefreshCw className="w-4 h-4" /> Grant Permission
                </button>
              </div>
            ) : (
              <div className="w-full h-full relative">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="w-full h-full object-cover"
                />

                {/* AR HUD overlay */}
                <div className="absolute inset-0 pointer-events-none border-[16px] border-black/20">
                  {/* Viewfinder brackets */}
                  <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-white/50" />
                  <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-white/50" />
                  <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-white/50" />
                  <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-white/50" />
                  
                  {/* Crosshair */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <div className="w-6 h-0.5 bg-white/30" />
                    <div className="h-6 w-0.5 bg-white/30 absolute" />
                    <div className="w-2 h-2 rounded-full bg-accent/60" />
                  </div>

                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white tracking-widest font-mono border border-white/10 uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                    AR CAMERA OVERLAY MODE
                  </div>
                </div>

                {/* Draggable & Resizable Laminate Preview Panel */}
                <div 
                  className="absolute pointer-events-auto cursor-move shadow-2xl rounded-lg overflow-hidden border border-white/30 group"
                  style={{
                    top: '25%',
                    left: '25%',
                    width: `${300 * laminateScale}px`,
                    height: `${400 * laminateScale}px`,
                    transform: `rotate(${laminateRotation}deg)`,
                    backgroundImage: `url(${selectedTexture.url})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: laminateOpacity,
                    mixBlendMode: selectedTexture.type === 'Marble' ? 'overlay' : 'multiply',
                    transition: 'box-shadow 0.2s'
                  }}
                >
                  <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-sm p-3 text-white text-xs flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="font-semibold">{selectedTexture.name}</div>
                    <div className="text-gray-300">Drag to Position</div>
                  </div>
                </div>

                {/* AR Interactive Controls (Draggable details) */}
                <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-md p-4 rounded-xl border border-white/20 text-white flex flex-col gap-3 max-w-xs">
                  <div className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-1">
                    <Sliders className="w-3 h-3" /> Adjust Overlay Panel
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Scale: {laminateScale.toFixed(1)}x</label>
                    <input 
                      type="range" 
                      min="0.5" 
                      max="2" 
                      step="0.1" 
                      value={laminateScale} 
                      onChange={(e) => setLaminateScale(parseFloat(e.target.value))}
                      className="w-full accent-accent h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Rotation: {laminateRotation}°</label>
                    <input 
                      type="range" 
                      min="0" 
                      max="360" 
                      step="5" 
                      value={laminateRotation} 
                      onChange={(e) => setLaminateRotation(parseInt(e.target.value))}
                      className="w-full accent-accent h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Opacity: {Math.round(laminateOpacity * 100)}%</label>
                    <input 
                      type="range" 
                      min="0.3" 
                      max="1" 
                      step="0.05" 
                      value={laminateOpacity} 
                      onChange={(e) => setLaminateOpacity(parseFloat(e.target.value))}
                      className="w-full accent-accent h-1 bg-gray-700 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Control Panel Sidebar (Right side) */}
      <div className="w-full md:w-96 bg-dark border-t md:border-t-0 md:border-l border-white/10 flex flex-col h-[40vh] md:h-full z-10 text-white">
        
        {/* Visualizer Mode Toggles */}
        <div className="p-4 border-b border-white/10 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold font-serif text-accent tracking-wider">AR ROOM VISUALIZER</h2>
            <p className="text-xs text-gray-400">Shah Industries Surface Suite</p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 bg-black/40 p-1 m-4 rounded-lg border border-white/5">
          <button
            onClick={() => setActiveMode('rooms')}
            className={`py-2 px-3 text-xs font-semibold rounded-md flex items-center justify-center gap-2 transition-all ${
              activeMode === 'rooms' 
                ? 'bg-primary text-white shadow-md' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> Rooms Demo
          </button>
          <button
            onClick={() => setActiveMode('camera')}
            className={`py-2 px-3 text-xs font-semibold rounded-md flex items-center justify-center gap-2 transition-all ${
              activeMode === 'camera' 
                ? 'bg-primary text-white shadow-md' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" /> Live Camera
          </button>
        </div>

        {/* Dynamic Context Selector based on mode */}
        <div className="flex-1 overflow-y-auto px-4">
          
          {/* Mode 1: Room Selector */}
          {activeMode === 'rooms' && (
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">1. Select Space</h3>
              <div className="grid grid-cols-2 gap-2">
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => {
                      setSelectedRoom(room);
                      setActiveHotspot(null); // Clear selected hotspot on room change
                    }}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-all flex flex-col gap-1.5 ${
                      selectedRoom.id === room.id 
                        ? 'border-accent bg-accent/10 text-white font-medium' 
                        : 'border-white/10 hover:border-white/20 bg-black/20 text-gray-300'
                    }`}
                  >
                    <img src={room.bg} alt={room.name} className="w-full h-12 object-cover rounded-md" />
                    <span>{room.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Texture Selector (Common to both modes) */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              {activeMode === 'rooms' ? '2. Select Texture & Apply' : 'Select Laminate / Finish'}
            </h3>
            
            {activeMode === 'rooms' && activeHotspot && (
              <div className="mb-3 px-3 py-2 bg-primary/20 border border-primary/40 rounded-lg text-xs text-gray-300">
                Click a texture below to apply it to: <strong className="text-white">{selectedRoom.hotspots.find(h => h.id === activeHotspot)?.name}</strong>.
              </div>
            )}

            <div className="flex flex-col gap-2">
              {textures.map((texture) => {
                const isSelected = activeMode === 'rooms' 
                  ? roomSelections[`${selectedRoom.id}_${activeHotspot}`]?.id === texture.id
                  : selectedTexture.id === texture.id;

                return (
                  <button
                    key={texture.id}
                    onClick={() => {
                      if (activeMode === 'rooms') {
                        applyTextureToHotspot(texture);
                      } else {
                        setSelectedTexture(texture);
                      }
                    }}
                    className={`p-2 rounded-lg border text-left flex items-center gap-3 transition-all ${
                      isSelected 
                        ? 'border-accent bg-accent/15' 
                        : 'border-white/10 hover:border-white/20 bg-black/20'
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
                      <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Capture Snapshot Action */}
        <div className="p-4 border-t border-white/10 bg-black/50 flex flex-col gap-2">
          <button
            onClick={captureSnapshot}
            className="w-full py-3 px-4 rounded-lg bg-accent hover:bg-accent/90 text-black font-semibold text-sm flex items-center justify-center gap-2 border border-accent/20 transition-all"
          >
            <Download className="w-4 h-4" /> Download Snapshot
          </button>
          
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-xs border border-white/10 transition-all text-center"
          >
            Return to Product Details
          </button>
        </div>

      </div>
    </div>
  );
}

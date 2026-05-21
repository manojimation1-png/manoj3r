import React, { useState, useRef, useEffect } from 'react'
import { Sliders, Download, Image as ImageIcon, Upload, Undo2, Layers, Check, Sparkles } from 'lucide-react'

// Define default assets
const SAMPLE_IMAGES = [
  {
    name: 'Wedding Highlight',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    desc: 'Golden hours & silk dress textures'
  },
  {
    name: 'Cinematic Portrait',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
    desc: 'Skin-tones and soft shadows'
  },
  {
    name: 'Devotional Shrine',
    url: 'https://images.unsplash.com/photo-1609137144814-1eb3519c7f66?auto=format&fit=crop&q=80&w=1200',
    desc: 'Deep warm accents and candle light'
  }
]

const LUT_PRESETS = [
  { id: 'none', name: 'Raw / Rec.709', type: 'Source Profile', desc: 'No color grading applied' },
  { id: 'lv3', name: 'LV3 (Golden Warm)', type: '3D LUT (.cube)', desc: 'Rich golden highlights and saturated warm midtones' },
  { id: 'k3', name: 'K3 (Kodak Ektar Film)', type: '3D LUT (.cube)', desc: 'Classic film look with vibrant reds/blues and organic contrast' },
  { id: 'q10', name: 'VSCO Alchemy Q10', type: '3D LUT (.cube)', desc: 'Slightly faded shadows and warm analog vintage undertones' },
  { id: 'obsidian', name: 'Obsidian Cinematic', type: '3D LUT (.cube)', desc: 'Deep teal shadows with warm, soft gold skin highlights' },
  { id: 'cream', name: '09 Legacy Cream Warm', type: '3D LUT (.cube)', desc: 'Soft creamy highlights and nostalgic faded colors' },
  { id: 'lv2', name: 'LV2 (Contrast B&W)', type: '3D LUT (.cube)', desc: 'Punchy monochrome with high shadow density' },
  { id: 'c7', name: 'C7 (Orange & Teal)', type: '3D LUT (.cube)', desc: 'Blockbuster color grading featuring complementary orange/teals' }
]

export default function LUTStudio() {
  const [selectedImage, setSelectedImage] = useState(SAMPLE_IMAGES[0].url)
  const [selectedLut, setSelectedLut] = useState('lv3')
  const [sliderPosition, setSliderPosition] = useState(50) // percentage
  
  // Basic Adjustments
  const [exposure, setExposure] = useState(0)     // -100 to 100
  const [contrast, setContrast] = useState(0)     // -100 to 100
  const [saturation, setSaturation] = useState(0) // -100 to 100
  const [temperature, setTemperature] = useState(0) // -100 to 100
  const [tint, setTint] = useState(0)        // -100 to 100
  const [lutIntensity, setLutIntensity] = useState(85) // 0 to 100

  const containerRef = useRef(null)
  const fileInputRef = useRef(null)
  const isDragging = useRef(false)

  // Handle Split Slider Dragging
  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseDown = () => {
    isDragging.current = true
  }

  useEffect(() => {
    const handleMouseUp = () => {
      isDragging.current = false
    }

    const handleMouseMove = (e) => {
      if (!isDragging.current) return
      handleMove(e.clientX)
    }

    const handleTouchMove = (e) => {
      if (!isDragging.current) return
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX)
      }
    }

    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchend', handleMouseUp)
    window.addEventListener('touchmove', handleTouchMove)

    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchend', handleMouseUp)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  const resetAdjustments = () => {
    setExposure(0)
    setContrast(0)
    setSaturation(0)
    setTemperature(0)
    setTint(0)
    setLutIntensity(85)
    setSelectedLut('none')
  }

  const handleCustomImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setSelectedImage(url)
    }
  }

  // Generate dynamic CSS filters & overlays based on adjustments and selected LUT
  const getFilterStyle = (isAfterSide) => {
    if (!isAfterSide) return {} // Before side is completely clean

    // Base adjustments mapping to CSS filters
    const expVal = 1 + (exposure / 150)
    const conVal = 1 + (contrast / 150)
    const satVal = 1 + (saturation / 100)
    
    let filterString = `brightness(${expVal}) contrast(${conVal}) saturate(${satVal})`

    // Temperature & Tint mapping
    if (temperature > 0) {
      filterString += ` sepia(${temperature / 250})`
    } else if (temperature < 0) {
      // Invert color-mix/hue shift for cool temperatures
    }

    return { filter: filterString }
  }

  // Returns CSS styles for simulating LUT overlays using color mixing & blending modes
  const getLutOverlayStyle = () => {
    const opacity = lutIntensity / 100
    
    switch (selectedLut) {
      case 'lv3': // Golden Warm
        return {
          background: 'rgba(245, 158, 11, 0.18)',
          mixBlendMode: 'color-burn',
          opacity
        }
      case 'k3': // Kodak Film
        return {
          background: 'linear-gradient(to bottom, rgba(239, 68, 68, 0.1), rgba(59, 130, 246, 0.1))',
          mixBlendMode: 'overlay',
          opacity
        }
      case 'q10': // VSCO Alchemy
        return {
          background: 'rgba(139, 92, 246, 0.1)',
          mixBlendMode: 'soft-light',
          opacity
        }
      case 'obsidian': // Obsidian (Teal Shadows)
        return {
          background: 'rgba(20, 184, 166, 0.16)',
          mixBlendMode: 'color',
          opacity
        }
      case 'cream': // Legacy Cream Warm
        return {
          background: 'rgba(254, 243, 199, 0.25)',
          mixBlendMode: 'multiply',
          opacity
        }
      case 'lv2': // Black & White (No overlay needed, handled by CSS filter)
        return {
          background: 'transparent'
        }
      case 'c7': // Orange and Teal
        return {
          background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.2) 0%, rgba(245, 158, 11, 0.2) 100%)',
          mixBlendMode: 'soft-light',
          opacity
        }
      default:
        return { background: 'transparent', opacity: 0 }
    }
  }

  // Extra CSS adjustments specifically to simulate LUT looks on top of basic adjustments
  const getLutFilterAdjustments = () => {
    let extraFilters = ''
    switch (selectedLut) {
      case 'lv3':
        extraFilters = 'sepia(0.2) contrast(1.05)'
        break
      case 'k3':
        extraFilters = 'contrast(1.15) saturate(1.2)'
        break
      case 'q10':
        extraFilters = 'contrast(0.92) brightness(1.04) sepia(0.12)'
        break
      case 'obsidian':
        extraFilters = 'hue-rotate(-12deg) contrast(1.08) brightness(0.95)'
        break
      case 'cream':
        extraFilters = 'sepia(0.25) contrast(0.92)'
        break
      case 'lv2':
        extraFilters = 'grayscale(1) contrast(1.3) brightness(0.96)'
        break
      case 'c7':
        extraFilters = 'hue-rotate(-8deg) contrast(1.05) saturate(1.1)'
        break
      default:
        extraFilters = ''
    }

    const expVal = 1 + (exposure / 150)
    const conVal = 1 + (contrast / 150)
    const satVal = 1 + (saturation / 100)
    
    // Add Temp & Tint simulation
    let tempFilter = ''
    if (temperature > 0) {
      tempFilter = `sepia(${temperature / 200})`
    } else if (temperature < 0) {
      tempFilter = `hue-rotate(${temperature / 8}deg) saturate(${1 + Math.abs(temperature)/200})`
    }

    let tintFilter = ''
    if (tint > 0) {
      tintFilter = `hue-rotate(${tint / 10}deg)`
    } else if (tint < 0) {
      tintFilter = `hue-rotate(${tint / 10}deg)`
    }

    return {
      filter: `brightness(${expVal}) contrast(${conVal}) saturate(${satVal}) ${extraFilters} ${tempFilter} ${tintFilter}`
    }
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sliders className="text-indigo-400" /> LUT Color Grading Studio
          </h2>
          <p className="page-subtitle">Test and fine-tune your color grades in real-time with responsive slider comparisons</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleCustomImageUpload} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
          <button className="btn btn-secondary" onClick={() => fileInputRef.current.click()}>
            <Upload size={16} />
            <span>Upload Image</span>
          </button>
          <button className="btn" onClick={resetAdjustments}>
            <Undo2 size={16} />
            <span>Reset Studio</span>
          </button>
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div className="studio-layout">
        
        {/* Left Area: Split View Canvas Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div 
            className="canvas-container" 
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            style={{ cursor: 'ew-resize' }}
          >
            {/* Before (Left/Clean Side) Container */}
            <div 
              style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                bottom: 0, 
                width: `${sliderPosition}%`, 
                overflow: 'hidden', 
                zIndex: 2, 
                borderRight: '1px solid rgba(255,255,255,0.25)' 
              }}
            >
              <img 
                src={selectedImage} 
                className="image-canvas"
                style={{ 
                  width: containerRef.current ? containerRef.current.getBoundingClientRect().width : '800px', 
                  height: '100%', 
                  objectFit: 'cover',
                  maxWidth: 'none'
                }} 
                alt="Before Clean Preview" 
              />
              <span className="before-label">RAW / Source</span>
            </div>

            {/* After (Right/Graded Side) Container */}
            <div 
              style={{ 
                position: 'absolute', 
                top: 0, 
                right: 0, 
                bottom: 0, 
                left: 0, 
                zIndex: 1 
              }}
            >
              <img 
                src={selectedImage} 
                className="image-canvas"
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  ...getLutFilterAdjustments()
                }} 
                alt="After Graded Preview" 
              />
              {/* Color Blend Overlay representing LUT Hue shifts */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  pointerEvents: 'none',
                  transition: 'background 0.2s, opacity 0.2s',
                  ...getLutOverlayStyle()
                }}
              />
              <span className="after-label">Graded / {LUT_PRESETS.find(l => l.id === selectedLut)?.name}</span>
            </div>

            {/* Slider Divider Bar */}
            <div 
              className="canvas-slider-bar" 
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="canvas-slider-handle">↔</div>
            </div>
          </div>

          {/* Quick Select Sample Assets */}
          <div className="glass-card" style={{ padding: '16px' }}>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Select Studio Sample Image
            </h4>
            <div style={{ display: 'flex', gap: '16px' }}>
              {SAMPLE_IMAGES.map((img) => (
                <button
                  key={img.name}
                  onClick={() => setSelectedImage(img.url)}
                  style={{
                    flex: 1,
                    background: selectedImage === img.url ? 'rgba(99, 102, 241, 0.08)' : 'rgba(0,0,0,0.2)',
                    border: `1px solid ${selectedImage === img.url ? 'var(--accent-indigo)' : 'var(--border-subtle)'}`,
                    borderRadius: '8px',
                    padding: '8px 12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: selectedImage === img.url ? '#fff' : 'var(--text-primary)' }}>
                    {img.name}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{img.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Area: Control Panel (Sliders & Presets) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Preset Selector */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={16} className="text-indigo-400" /> Apply LUT Profile
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', maxHeight: '220px', overflowY: 'auto', paddingRight: '4px' }}>
              {LUT_PRESETS.map((lut) => (
                <button
                  key={lut.id}
                  onClick={() => setSelectedLut(lut.id)}
                  style={{
                    background: selectedLut === lut.id ? 'rgba(99, 102, 241, 0.08)' : 'rgba(0,0,0,0.25)',
                    border: `1px solid ${selectedLut === lut.id ? 'var(--accent-indigo)' : 'var(--border-subtle)'}`,
                    borderRadius: '8px',
                    padding: '10px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    position: 'relative'
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: '700', color: selectedLut === lut.id ? 'white' : 'var(--text-primary)' }}>
                    {lut.name}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--accent-teal)', marginTop: '2px', fontWeight: '600' }}>
                    {lut.type}
                  </div>
                  {selectedLut === lut.id && (
                    <div style={{ position: 'absolute', top: '8px', right: '8px', color: 'var(--accent-indigo)' }}>
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Grading sliders */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sliders size={16} className="text-indigo-400" /> Grading Control Panel
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* LUT Intensity */}
              {selectedLut !== 'none' && (
                <div className="slider-control" style={{ background: 'rgba(99,102,241,0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(99,102,241,0.1)' }}>
                  <div className="slider-header">
                    <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>LUT Intensity</span>
                    <span className="slider-val">{lutIntensity}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={lutIntensity} 
                    onChange={(e) => setLutIntensity(Number(e.target.value))}
                  />
                </div>
              )}

              {/* Exposure */}
              <div className="slider-control">
                <div className="slider-header">
                  <span>Exposure</span>
                  <span className="slider-val">{exposure > 0 ? `+${exposure}` : exposure}</span>
                </div>
                <input 
                  type="range" 
                  min="-100" 
                  max="100" 
                  value={exposure} 
                  onChange={(e) => setExposure(Number(e.target.value))}
                />
              </div>

              {/* Contrast */}
              <div className="slider-control">
                <div className="slider-header">
                  <span>Contrast</span>
                  <span className="slider-val">{contrast > 0 ? `+${contrast}` : contrast}</span>
                </div>
                <input 
                  type="range" 
                  min="-100" 
                  max="100" 
                  value={contrast} 
                  onChange={(e) => setContrast(Number(e.target.value))}
                />
              </div>

              {/* Saturation */}
              <div className="slider-control">
                <div className="slider-header">
                  <span>Saturation</span>
                  <span className="slider-val">{saturation > 0 ? `+${saturation}` : saturation}</span>
                </div>
                <input 
                  type="range" 
                  min="-100" 
                  max="100" 
                  value={saturation} 
                  onChange={(e) => setSaturation(Number(e.target.value))}
                />
              </div>

              {/* Temperature */}
              <div className="slider-control">
                <div className="slider-header">
                  <span>Temperature (Cool / Warm)</span>
                  <span className="slider-val" style={{ color: temperature > 0 ? 'var(--accent-amber)' : temperature < 0 ? '#3b82f6' : 'inherit' }}>
                    {temperature > 0 ? `+${temperature}` : temperature}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="-100" 
                  max="100" 
                  value={temperature} 
                  onChange={(e) => setTemperature(Number(e.target.value))}
                />
              </div>

              {/* Tint */}
              <div className="slider-control">
                <div className="slider-header">
                  <span>Tint (Green / Magenta)</span>
                  <span className="slider-val" style={{ color: tint > 0 ? 'var(--accent-rose)' : tint < 0 ? 'var(--accent-teal)' : 'inherit' }}>
                    {tint > 0 ? `+${tint}` : tint}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="-100" 
                  max="100" 
                  value={tint} 
                  onChange={(e) => setTint(Number(e.target.value))}
                />
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

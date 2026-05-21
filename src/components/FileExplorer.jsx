import React, { useState } from 'react'
import { Folder, Film, FileText, Image as ImageIcon, Search, Sliders, ExternalLink, HardDrive } from 'lucide-react'

// Map of actual files detected in the user's environment
const CREATOR_FILES = [
  // LUTs
  { id: 'lut1', name: 'LV3 (very golden warm).cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/LV3 (very golden warm).cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut2', name: 'K3 (Kodak Ektar Film).cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/K3 (Kodak Ektar Film).cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut3', name: 'VSCO Cam Alchemy - Q10.cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/VSCO Cam - Alchemy Collection - Q10.cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut4', name: 'Visualsfirst Obsidian.cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/Visualsfirst_-_Obsidian/Obsidian.cube', size: '140 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut5', name: '09 Legacy CREAM WARM.cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/09 Legacy CREAM WARM.cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut6', name: 'LV2 (BW Contrast).cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/LV2 (BW).cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut7', name: 'C7 (Orange Teal Contrast).cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/C7 (orange teal).cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  { id: 'lut8', name: 'E7 (Natural warm film).cube', type: 'lut', path: '/Users/manoj/Desktop/2. Luts/E7 (best natural warm touched film).cube', size: '142 KB', category: 'LUTs', format: '3D LUT Cube' },
  
  // Projects
  { id: 'proj1', name: 'WEDDING & RECETION PROJECT.prproj', type: 'project', path: '/Users/manoj/Desktop/Adobe Premiere Pro Auto-Save/WEDDING & RECETION PROJECT.prproj', size: '4.8 MB', category: 'Premiere Pro', format: 'Premiere Project File' },
  { id: 'proj2', name: 'chowki.fcpbundle', type: 'project', path: '/Users/manoj/Desktop/chowki.fcpbundle', size: '124 MB', category: 'Final Cut', format: 'FCPX Bundle Library' },
  
  // Videos
  { id: 'vid1', name: 'teaser_4.mp4', type: 'video', path: '/Users/manoj/Desktop/teaser_4.mp4', size: '48.2 MB', category: 'Videos', format: 'MPEG-4 Movie' },
  { id: 'vid2', name: 'PREWEDDING.mp4', type: 'video', path: '/Users/manoj/Desktop/PREWEDDING.mp4', size: '184 MB', category: 'Videos', format: 'MPEG-4 Movie' },
  
  // Images
  { id: 'img1', name: 'Mata_Ki_Chowki_Golden_Design.png', type: 'image', path: '/Users/manoj/Desktop/Mata_Ki_Chowki_Golden_Design.png', size: '1.2 MB', category: 'Graphics', format: 'PNG Image Asset' },
  { id: 'img2', name: 'Sequence 01 Still.png', type: 'image', path: '/Users/manoj/Desktop/Sequence 01.00_02_54_00.Still002.png', size: '2.4 MB', category: 'Screenshots', format: 'PNG Render Screenshot' }
]

export default function FileExplorer({ onSelectLut }) {
  const [selectedFile, setSelectedFile] = useState(CREATOR_FILES[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const getFileIcon = (type) => {
    switch (type) {
      case 'lut':
        return <Sliders className="text-teal-400" size={20} />
      case 'project':
        return <Folder className="text-amber-400" size={20} />
      case 'video':
        return <Film className="text-rose-400" size={20} />
      case 'image':
        return <ImageIcon className="text-indigo-400" size={20} />
      default:
        return <FileText className="text-gray-400" size={20} />
    }
  }

  // Filter items
  const filteredFiles = CREATOR_FILES.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          file.path.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeCategory === 'all') return matchesSearch
    if (activeCategory === 'luts') return file.type === 'lut' && matchesSearch
    if (activeCategory === 'projects') return file.type === 'project' && matchesSearch
    if (activeCategory === 'media') return (file.type === 'video' || file.type === 'image') && matchesSearch
    return matchesSearch
  })

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Folder className="text-indigo-400" /> Assets & Project Files
          </h2>
          <p className="page-subtitle">Browse and inspect your local desktop resources, wedding videos, and grading LUTs</p>
        </div>
      </div>

      {/* Main layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '5fr 3fr', gap: '28px', alignItems: 'start' }}>
        
        {/* Left Card: File Grid */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Filters Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
            {/* Tab Controls */}
            <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
              <button 
                className="btn" 
                onClick={() => setActiveCategory('all')}
                style={{ 
                  background: activeCategory === 'all' ? 'var(--accent-indigo)' : 'transparent',
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderRadius: '6px'
                }}
              >
                All Files
              </button>
              <button 
                className="btn" 
                onClick={() => setActiveCategory('luts')}
                style={{ 
                  background: activeCategory === 'luts' ? 'var(--accent-indigo)' : 'transparent',
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderRadius: '6px'
                }}
              >
                LUTs (.cube)
              </button>
              <button 
                className="btn" 
                onClick={() => setActiveCategory('projects')}
                style={{ 
                  background: activeCategory === 'projects' ? 'var(--accent-indigo)' : 'transparent',
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderRadius: '6px'
                }}
              >
                Projects
              </button>
              <button 
                className="btn" 
                onClick={() => setActiveCategory('media')}
                style={{ 
                  background: activeCategory === 'media' ? 'var(--accent-indigo)' : 'transparent',
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderRadius: '6px'
                }}
              >
                Media / Stills
              </button>
            </div>

            {/* Search input */}
            <div style={{ position: 'relative', width: '240px' }}>
              <input 
                type="text" 
                placeholder="Search local files..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ 
                  paddingLeft: '36px',
                  paddingTop: '8px',
                  paddingBottom: '8px',
                  fontSize: '0.85rem'
                }}
              />
              <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          {/* Files List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '480px', overflowY: 'auto' }}>
            {filteredFiles.length > 0 ? (
              filteredFiles.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setSelectedFile(file)}
                  className={`lut-card ${selectedFile.id === file.id ? 'active' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 18px',
                    margin: 0
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    {getFileIcon(file.type)}
                    <div>
                      <div className="lut-title" style={{ margin: 0, fontSize: '0.9rem' }}>{file.name}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'monospace', marginTop: '2px' }}>
                        {file.path}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-teal)', fontWeight: 'bold' }}>{file.category}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{file.size}</span>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border-subtle)', borderRadius: '12px' }}>
                No matching creative files found on desktop.
              </div>
            )}
          </div>
        </div>

        {/* Right Card: File Details Panel */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '24px' }}>
          <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HardDrive size={16} className="text-indigo-400" /> Asset Inspector
          </h3>

          {selectedFile ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', height: '140px', border: '1px solid var(--border-subtle)' }}>
                {selectedFile.type === 'lut' && <Sliders size={48} className="text-teal-400" />}
                {selectedFile.type === 'project' && <Folder size={48} className="text-amber-400" />}
                {selectedFile.type === 'video' && <Film size={48} className="text-rose-400" />}
                {selectedFile.type === 'image' && <ImageIcon size={48} className="text-indigo-400" />}
              </div>

              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '4px', fontFamily: 'Outfit, sans-serif' }}>
                  {selectedFile.name}
                </h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent-teal)', fontWeight: '600', textTransform: 'uppercase' }}>
                  {selectedFile.format}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: 'rgba(0,0,0,0.15)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Location:</span>
                  <span style={{ color: 'var(--text-secondary)', wordBreak: 'break-all', textAlign: 'right', maxWidth: '70%' }}>Desktop</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>File Size:</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{selectedFile.size}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Type:</span>
                  <span style={{ color: 'var(--text-primary)' }}>{selectedFile.format}</span>
                </div>
              </div>

              {selectedFile.type === 'lut' && (
                <button 
                  className="btn" 
                  onClick={onSelectLut}
                  style={{ width: '100%', fontSize: '0.85rem' }}
                >
                  <Sliders size={14} />
                  <span>Load into LUT Studio</span>
                </button>
              )}

              {selectedFile.type === 'video' && (
                <div style={{ padding: '10px', background: 'rgba(244,63,94,0.03)', border: '1px solid rgba(244,63,94,0.08)', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  🎥 Ready for metadata optimization. Open the **n8n AI Workflow** panel to automatically create titles & tags for this video.
                </div>
              )}
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
              Select a file to inspect details.
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

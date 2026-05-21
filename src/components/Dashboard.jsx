import React, { useState, useEffect } from 'react'
import { LayoutDashboard, Shield, Cpu, HardDrive, Play, Zap, CheckCircle2, Loader2 } from 'lucide-react'

export default function Dashboard() {
  const [renderProgress, setRenderProgress] = useState(74)
  const [isRendering, setIsRendering] = useState(true)
  const [cpuUsage, setCpuUsage] = useState(38)
  const [gpuUsage, setGpuUsage] = useState(62)
  const [logs, setLogs] = useState([
    { id: 1, time: '23:30:15', msg: 'n8n workflow imported successfully.', type: 'info' },
    { id: 2, time: '23:32:44', msg: 'Loaded LUT profile LV3 (very golden warm).cube', type: 'success' },
    { id: 3, time: '23:35:10', msg: 'Triggered metadata simulation for Mata Ki Chowki Teaser', type: 'info' },
    { id: 4, time: '23:37:02', msg: 'Exported PREWEDDING.mp4 to desktop directory.', type: 'success' }
  ])

  // Simulate rendering progress & dynamic computer hardware metrics
  useEffect(() => {
    const progressInterval = setInterval(() => {
      if (isRendering) {
        setRenderProgress((prev) => {
          if (prev >= 100) {
            setIsRendering(false)
            setLogs((l) => [
              { id: Date.now(), time: new Date().toTimeString().split(' ')[0], msg: 'Finished rendering: chowki.fcpbundle Highlight export.', type: 'success' },
              ...l
            ])
            return 100
          }
          return prev + 1
        })
      }
    }, 1500)

    const hardwareInterval = setInterval(() => {
      // Small fluctuation
      setCpuUsage((prev) => Math.max(15, Math.min(95, prev + Math.floor(Math.random() * 11) - 5)))
      setGpuUsage((prev) => {
        if (isRendering) {
          return Math.max(50, Math.min(99, prev + Math.floor(Math.random() * 9) - 4))
        }
        return Math.max(10, Math.min(30, prev + Math.floor(Math.random() * 7) - 3))
      })
    }, 2000)

    return () => {
      clearInterval(progressInterval)
      clearInterval(hardwareInterval)
    }
  }, [isRendering])

  const startNewRender = () => {
    if (isRendering) return
    setRenderProgress(0)
    setIsRendering(true)
    setLogs((l) => [
      { id: Date.now(), time: new Date().toTimeString().split(' ')[0], msg: 'Started export: WEDDING & RECEPION PROJECT.prproj H.264 render.', type: 'info' },
      ...l
    ])
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LayoutDashboard className="text-indigo-400" /> Workspace Status Monitor
          </h2>
          <p className="page-subtitle">Track render workloads, storage details, and integration health metrics</p>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '28px' }}>
        
        {/* Left Column: System & Queue Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Render Queue Card */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Zap size={16} className="text-indigo-400" /> Active Render Queue
              </h3>
              {!isRendering && (
                <button className="btn" onClick={startNewRender} style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                  <Play size={12} />
                  <span>Simulate Render Job</span>
                </button>
              )}
            </div>

            {/* Current Active Item */}
            <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-subtle)', padding: '18px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                    {isRendering ? 'chowki.fcpbundle Highlight (ProRes 422)' : 'All exports completed'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace', marginTop: '2px' }}>
                    {isRendering ? '/Users/manoj/Desktop/chowki.fcpbundle' : 'Idle'}
                  </div>
                </div>
                {isRendering ? (
                  <span className="status-pill status-rendering">
                    <Loader2 size={12} className="animate-spin" /> Rendering: {renderProgress}%
                  </span>
                ) : (
                  <span className="status-pill status-active">
                    <CheckCircle2 size={12} /> Render Engine Idle
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
                <div 
                  style={{ 
                    width: `${renderProgress}%`, 
                    height: '100%', 
                    background: 'linear-gradient(95deg, var(--accent-indigo) 0%, var(--accent-teal) 100%)', 
                    transition: 'width 0.5s ease',
                    boxShadow: '0 0 10px rgba(99,102,241,0.5)'
                  }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>Codec: Apple ProRes 422 HQ</span>
                <span>Est. Time Remaining: {isRendering ? `${Math.ceil((100 - renderProgress) * 1.5)} seconds` : '0s'}</span>
              </div>
            </div>

            {/* Upcoming Queue List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Queue Pipeline (Pending)
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.1)', border: '1px dashed var(--border-subtle)', padding: '12px 16px', borderRadius: '8px', opacity: 0.7 }}>
                <div style={{ fontSize: '0.85rem' }}>
                  <div style={{ fontWeight: '600' }}>WEDDING & RECETION PROJECT.prproj</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Format: H.264 / 4K / Custom LV3 LUT</div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>QUEUED</span>
              </div>
            </div>
          </div>

          {/* Integration Health Card */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={16} className="text-indigo-400" /> Integration Network Status
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              
              {/* n8n Webhook */}
              <div style={{ padding: '14px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-subtle)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-teal)', boxShadow: '0 0 8px var(--accent-teal)' }} />
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>n8n Webhook API</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Status: Operational</div>
                </div>
              </div>

              {/* Gemini Node */}
              <div style={{ padding: '14px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-subtle)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-teal)', boxShadow: '0 0 8px var(--accent-teal)' }} />
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>Google Gemini Node</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Status: Operational</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Hardware Metrics & Activity Logger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Hardware CPU/GPU Stats */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={16} className="text-indigo-400" /> System Resource Monitor
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* CPU Usage */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                  <span>Processor Utilization (CPU)</span>
                  <span style={{ color: 'var(--accent-indigo)', fontWeight: 'bold' }}>{cpuUsage}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${cpuUsage}%`, height: '100%', background: 'var(--accent-indigo)', transition: 'width 0.8s ease' }} />
                </div>
              </div>

              {/* GPU Usage */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                  <span>Graphics Hardware Accelerator (GPU)</span>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 'bold' }}>{gpuUsage}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${gpuUsage}%`, height: '100%', background: 'var(--accent-teal)', transition: 'width 0.8s ease' }} />
                </div>
              </div>

              {/* Memory Details */}
              <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                <div style={{ flex: 1, padding: '10px', background: 'rgba(0,0,0,0.15)', borderRadius: '6px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Memory (RAM)</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginTop: '2px' }}>14.2 GB / 16 GB</div>
                </div>
                <div style={{ flex: 1, padding: '10px', background: 'rgba(0,0,0,0.15)', borderRadius: '6px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Disk / Desktop</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginTop: '2px' }}>384 GB Free</div>
                </div>
              </div>

            </div>
          </div>

          {/* Activity Log Card */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
            <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HardDrive size={16} className="text-indigo-400" /> Creator Activity Log
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '200px', flex: 1, paddingRight: '4px' }}>
              {logs.map((log) => (
                <div 
                  key={log.id} 
                  style={{ 
                    display: 'flex', 
                    gap: '10px', 
                    fontSize: '0.75rem', 
                    borderBottom: '1px solid rgba(255,255,255,0.02)', 
                    paddingBottom: '8px',
                    alignItems: 'flex-start'
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', fontFamily: 'monospace' }}>[{log.time}]</span>
                  <span style={{ 
                    color: log.type === 'success' ? 'var(--accent-teal)' : log.type === 'error' ? 'var(--accent-rose)' : 'var(--text-secondary)' 
                  }}>
                    {log.msg}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

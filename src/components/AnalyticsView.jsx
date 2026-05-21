import React, { useState } from 'react';

export default function AnalyticsView() {
  const [selectedPoint, setSelectedPoint] = useState(null);
  
  const chartData = [
    { label: 'Jan', value: 1200, rate: '4.2%' },
    { label: 'Feb', value: 1900, rate: '4.8%' },
    { label: 'Mar', value: 1500, rate: '4.5%' },
    { label: 'Apr', value: 2800, rate: '5.2%' },
    { label: 'May', value: 3900, rate: '6.42%' },
    { label: 'Jun', value: 4300, rate: '6.8%' }
  ];

  // SVG dimensions
  const width = 500;
  const height = 180;
  const padding = 30;

  // Max value in data is 4300, min is 1200
  const maxVal = 5000;
  
  // Calculate points
  const points = chartData.map((d, index) => {
    const x = padding + (index * (width - padding * 2)) / (chartData.length - 1);
    const y = height - padding - (d.value * (height - padding * 2)) / maxVal;
    return { x, y, ...d };
  });

  // Build the path string
  const pathD = points.reduce((acc, p, index) => {
    return index === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  // Build gradient area string
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  // Heatmap: 7 days, 24 hours (simplified to 6 blocks of 4 hours to make it look clean and compact)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['12AM', '4AM', '8AM', '12PM', '4PM', '8PM'];
  
  // Simulated heatmap levels (0 to 4)
  const heatmapData = [
    [1, 0, 2, 3, 2, 1], // Mon
    [0, 1, 2, 2, 3, 2], // Tue
    [1, 1, 3, 2, 4, 3], // Wed
    [2, 0, 2, 3, 3, 2], // Thu
    [1, 2, 3, 4, 4, 3], // Fri
    [2, 1, 2, 3, 4, 4], // Sat
    [3, 1, 1, 4, 4, 4]  // Sun
  ];

  return (
    <div>
      <div className="header-container">
        <div>
          <h1 className="page-title">Performance Analytics</h1>
          <p className="page-subtitle">Track engagement growth and AI post-performance metrics</p>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="section-grid" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        
        {/* Left Side: SVG Chart Card */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '18px' }}>Follower Interaction Trend</h3>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Engagement count over the last 6 months</span>
            </div>
            {selectedPoint && (
              <div className="chart-tooltip">
                <span style={{ fontWeight: '700', color: 'var(--primary)' }}>{selectedPoint.label}: {selectedPoint.value} interactions</span>
                <span style={{ color: 'var(--text-secondary)' }}>Avg Engagement Rate: {selectedPoint.rate}</span>
              </div>
            )}
          </div>

          <div className="chart-container">
            <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={width - padding} y2={padding} className="grid-line" />
              <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} className="grid-line" />
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} className="grid-line" />

              {/* Chart Gradient Area */}
              <path d={areaD} className="chart-area" />

              {/* Chart Line */}
              <path d={pathD} className="chart-line" stroke="var(--primary)" />

              {/* Data Dots */}
              {points.map((p, idx) => (
                <circle 
                  key={idx} 
                  cx={p.x} 
                  cy={p.y} 
                  r="6" 
                  className="chart-dot"
                  onMouseEnter={() => setSelectedPoint(p)}
                  onMouseLeave={() => setSelectedPoint(null)}
                />
              ))}

              {/* Labels */}
              {points.map((p, idx) => (
                <text 
                  key={idx} 
                  x={p.x} 
                  y={height - 10} 
                  fill="var(--text-secondary)" 
                  fontSize="10" 
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  {p.label}
                </text>
              ))}
              
              {/* Y Axis Labels */}
              <text x={padding - 5} y={padding + 4} fill="var(--text-muted)" fontSize="9" textAnchor="end">5k</text>
              <text x={padding - 5} y={height / 2 + 4} fill="var(--text-muted)" fontSize="9" textAnchor="end">2.5k</text>
              <text x={padding - 5} y={height - padding + 4} fill="var(--text-muted)" fontSize="9" textAnchor="end">0</text>
            </svg>
          </div>
        </div>

        {/* Right Side: Content Performance */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Format Performance</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Engagement rate breakdown by media source.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: '1', justifyContent: 'center' }}>
            {/* Videos */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600', marginBottom: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f43f5e' }} />
                  Videos (e.g. PREWEDDING.mp4)
                </span>
                <span>9.8% engagement</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-surface-elevated)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: '85%', height: '100%', background: '#f43f5e', borderRadius: '10px' }} />
              </div>
            </div>

            {/* Images */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600', marginBottom: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#06b6d4' }} />
                  Graphics (e.g. Mata_Ki_Chowki)
                </span>
                <span>5.4% engagement</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-surface-elevated)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: '55%', height: '100%', background: '#06b6d4', borderRadius: '10px' }} />
              </div>
            </div>

            {/* Text Tips */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600', marginBottom: '6px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
                  Tech Logs / LUT Tips
                </span>
                <span>4.1% engagement</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-surface-elevated)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: '42%', height: '100%', background: 'var(--primary)', borderRadius: '10px' }} />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Heatmap Row */}
      <div className="glass-card">
        <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Optimal Post Schedules</h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Heatmap indicating times of peak audience response calculated by the AI agent.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <div style={{ minWidth: '450px' }}>
            {/* Headers */}
            <div className="heatmap-grid" style={{ marginBottom: '8px' }}>
              <div />
              {hours.map((h, idx) => (
                <div key={idx} className="heatmap-label" style={{ gridColumn: `span 4`, justifyContent: 'center' }}>
                  {h}
                </div>
              ))}
            </div>

            {/* Grid rows */}
            {days.map((day, dIdx) => (
              <div key={dIdx} className="heatmap-grid" style={{ marginBottom: '6px' }}>
                <div className="heatmap-label" style={{ fontWeight: '600' }}>{day}</div>
                {Array.from({ length: 24 }).map((_, hIdx) => {
                  // Map 24 cells to the 6 blocks of levels in our mock data
                  const dataBlockIdx = Math.floor(hIdx / 4);
                  const level = heatmapData[dIdx][dataBlockIdx];
                  const levelClass = level > 0 ? `level-${level}` : '';
                  return (
                    <div 
                      key={hIdx} 
                      className={`heatmap-cell ${levelClass}`}
                      title={`${day} at ${hIdx}:00 - Engagement index: ${level}/4`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px', fontSize: '11px', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '2px' }} />
            <span>Low</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', background: 'rgba(139, 92, 246, 0.15)', borderRadius: '2px' }} />
            <span>Level 1</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', background: 'rgba(139, 92, 246, 0.4)', borderRadius: '2px' }} />
            <span>Level 2</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', background: 'rgba(139, 92, 246, 0.75)', borderRadius: '2px' }} />
            <span>Level 3</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '2px' }} />
            <span>Peak</span>
          </div>
        </div>
      </div>
    </div>
  );
}

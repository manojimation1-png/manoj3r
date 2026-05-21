import React, { useState, useEffect, useRef } from 'react';

export default function DashboardOverview({ selectFileAndNavigate, autopilotEnabled }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisLogs, setAnalysisLogs] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const terminalEndRef = useRef(null);

  const localFiles = [
    {
      name: 'PREWEDDING.mp4',
      size: '284.5 MB',
      type: 'video',
      meta: '4K H.264 | 23.98 fps | Log3',
      logs: [
        '[INFO] Ingesting local file: /Users/manoj/Desktop/PREWEDDING.mp4',
        '[SYS] Extracting video metadata and timeline markers...',
        '[SYS] Video: 4K UHD, 23.98fps, profile: Sony S-Log3 Gamut',
        '[AI-VISION] Analyzing visual content framework...',
        '[AI-VISION] Detected subjects: Bride, Groom, Outdoor Sunset, Cinematic movement',
        '[AI-AUDIO] Transcribing speech audio channel...',
        '[AI-AUDIO] Speech detected: "I promise to stand by you, in laughter and in tears, from this day forward..."',
        '[AI-COGNITIVE] Matching content with brand identity: "Emotional/Cinematic Wedding Videography"',
        '[AI-COGNITIVE] Running post suggestions pipeline...',
        '[SUCCESS] Generated 3 social media variations (Instagram, X, LinkedIn).',
        '[SUCCESS] Color grading metadata aligned: VSCO Alchemy Collection LUTs detected.'
      ]
    },
    {
      name: 'Mata_Ki_Chowki_Golden_Design.png',
      size: '4.2 MB',
      type: 'image',
      meta: 'PNG | 2048 x 2048 | RGB',
      logs: [
        '[INFO] Ingesting local file: /Users/manoj/Desktop/Mata_Ki_Chowki_Golden_Design.png',
        '[SYS] Processing image histogram and color maps...',
        '[SYS] Dominant tones: Gold (#d4af37), Crimson (#990000), Amber (#ffbf00)',
        '[AI-VISION] OCR Text Extraction running...',
        '[AI-VISION] Extracted Text: "Mata Ki Chowki", "Devotional Celebration", "Golden Design Details"',
        '[AI-COGNITIVE] Categorizing event type: Indian Devotional/Traditional Event Videography',
        '[AI-COGNITIVE] Crafting cultural context and engagement captions...',
        '[SUCCESS] Generated 2 cultural event showcase posts (Instagram, Twitter).'
      ]
    },
    {
      name: 'VSCO Cam - Alchemy Collection - Q10.cube',
      size: '1.4 MB',
      type: 'config',
      meta: '3D LUT | 33x33x33 Grid',
      logs: [
        '[INFO] Ingesting local file: /Users/manoj/Desktop/2. Luts/VSCO Cam - Alchemy Collection - Q10.cube',
        '[SYS] Parsing 3D LUT cube format...',
        '[SYS] Input Color Space: LOG/Rec709, Output Space: Stylized Cinematic warm tone',
        '[AI-COGNITIVE] Identifying grading intent: Cinematic skin tones, faded shadows, warm highlights',
        '[AI-COGNITIVE] Formulating education/tutorial post for filmmakers...',
        '[SUCCESS] Generated color grading tip post highlighting LUT settings for X & LinkedIn.'
      ]
    }
  ];

  // Auto-scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [analysisLogs]);

  const runAnalysis = (file) => {
    setSelectedFile(file.name);
    setIsAnalyzing(true);
    setAnalysisLogs([]);
    
    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < file.logs.length) {
        setAnalysisLogs(prev => [...prev, file.logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setIsAnalyzing(false);
      }
    }, 600);
  };

  // Preset operations feed logs representing background AI actions
  const operationalLogs = [
    { time: '10 mins ago', msg: 'Polled audience comments on YouTube channel & Instagram feed.', type: 'info' },
    { time: '25 mins ago', msg: 'Auto-retweeted cinema grading tutorial from @ArriRentals.', type: 'success' },
    { time: '40 mins ago', msg: 'Scheduled post "Sunset Prewedding Walk" queued for 6:30 PM today.', type: 'warning' },
    { time: '1 hour ago', msg: 'Analyzed optimal times: Sunday 7 PM showing 18% higher engagement.', type: 'info' },
    { time: '3 hours ago', msg: 'System check: API tokens for LinkedIn, X & Instagram verified.', type: 'success' }
  ];

  return (
    <div>
      <div className="header-container">
        <div>
          <h1 className="page-title">Agent Overview</h1>
          <p className="page-subtitle">Real-time control center for your AI Social Media Manager</p>
        </div>
        <div className="agent-status-card">
          <div className={`status-dot ${autopilotEnabled ? 'active' : ''}`} style={{ backgroundColor: autopilotEnabled ? '#10b981' : '#f59e0b', boxShadow: autopilotEnabled ? '0 0 10px #10b981' : '0 0 10px #f59e0b' }} />
          <span style={{ fontSize: '13px', fontWeight: '600' }}>
            Autopilot: {autopilotEnabled ? 'ACTIVE (Online)' : 'PAUSED (Idle)'}
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="metrics-grid">
        <div className="glass-card metric-card">
          <div className="metric-header">
            <span className="metric-title">Automated Posts</span>
            <div className="metric-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
          </div>
          <span className="metric-value">128</span>
          <div className="metric-footer">
            <span className="trend-indicator up">▲ +12%</span>
            <span className="text-muted">this month</span>
          </div>
        </div>

        <div className="glass-card metric-card">
          <div className="metric-header">
            <span className="metric-title">Social Reach</span>
            <div className="metric-icon" style={{ background: 'var(--secondary-glow)', color: 'var(--secondary)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
          </div>
          <span className="metric-value">48.2K</span>
          <div className="metric-footer">
            <span className="trend-indicator up">▲ +8.4%</span>
            <span className="text-muted">from last week</span>
          </div>
        </div>

        <div className="glass-card metric-card">
          <div className="metric-header">
            <span className="metric-title">Engagement Rate</span>
            <div className="metric-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
            </div>
          </div>
          <span className="metric-value">6.42%</span>
          <div className="metric-footer">
            <span className="trend-indicator up">▲ +0.8%</span>
            <span className="text-muted">vs industry avg (2.1%)</span>
          </div>
        </div>

        <div className="glass-card metric-card">
          <div className="metric-header">
            <span className="metric-title">AI Content Efficiency</span>
            <div className="metric-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            </div>
          </div>
          <span className="metric-value">94.8%</span>
          <div className="metric-footer">
            <span className="text-muted">Post approval rate</span>
          </div>
        </div>
      </div>

      {/* Main Grid: File Analyzer and AI Logs */}
      <div className="section-grid">
        
        {/* Left Side: Local File Analyzer */}
        <div className="glass-card">
          <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Local File Ingest & Analysis</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Select one of your local files below to simulate how the AI agent analyzes them and drafts content.
          </p>

          <div className="sample-files-grid">
            {localFiles.map((file, idx) => (
              <button 
                key={idx} 
                className={`sample-file-btn ${selectedFile === file.name ? 'selected' : ''}`}
                onClick={() => runAnalysis(file)}
                disabled={isAnalyzing}
              >
                <div className={`file-icon ${file.type}`}>
                  {file.type === 'video' && 'MP4'}
                  {file.type === 'image' && 'PNG'}
                  {file.type === 'config' && 'LUT'}
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', fontWeight: '600' }}>
                    {file.name}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                    {file.meta}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>Analysis Console</span>
              {isAnalyzing && <span style={{ fontSize: '11px', color: 'var(--primary)', animation: 'blink 1.5s infinite' }}>Analyzing Content...</span>}
            </div>
            <div className="terminal-console">
              {analysisLogs.length === 0 ? (
                <div className="terminal-line dim">
                  Select a local file above to start the AI analysis pipeline.<span className="cursor-blink">|</span>
                </div>
              ) : (
                analysisLogs.map((log, idx) => {
                  let colorClass = '';
                  if (log.startsWith('[SUCCESS]')) colorClass = 'cyan';
                  else if (log.startsWith('[AI-VISION]') || log.startsWith('[AI-AUDIO]')) colorClass = 'purple';
                  else if (log.startsWith('[AI-COGNITIVE]')) colorClass = 'yellow';
                  
                  return (
                    <div key={idx} className={`terminal-line ${colorClass}`}>
                      {log}
                    </div>
                  );
                })
              )}
              {isAnalyzing && (
                <div className="terminal-line cyan">
                  Running neural analysis...<span className="cursor-blink">_</span>
                </div>
              )}
              <div ref={terminalEndRef} />
            </div>
          </div>

          {analysisLogs.length > 0 && !isAnalyzing && (
            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => selectFileAndNavigate(selectedFile)}
              >
                <span>Edit & Publish Drafts</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Operations Log */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '18px' }}>Agent Operations Feed</h3>
            <span className="badge badge-sent" style={{ padding: '4px 10px', fontSize: '10px' }}>Active</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {operationalLogs.map((log, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
                <div style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  backgroundColor: log.type === 'success' ? 'var(--success)' : log.type === 'warning' ? 'var(--warning)' : 'var(--secondary)',
                  marginTop: '6px',
                  boxShadow: `0 0 6px ${log.type === 'success' ? 'var(--success)' : log.type === 'warning' ? 'var(--warning)' : 'var(--secondary)'}`
                }} />
                <div style={{ flex: '1' }}>
                  <p style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: '500' }}>{log.msg}</p>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{log.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              AI Autopilot runs background syncs every 15 minutes.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

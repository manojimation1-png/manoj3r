import React, { useState, useEffect } from 'react'
import { Sparkles, Terminal, Copy, Check, Info, Settings, Play, RefreshCw, AlertCircle, Clock, CheckCircle2, ChevronRight, Zap, Radio, User } from 'lucide-react'

export default function N8NWorkflowPanel() {
  const [webhookUrl, setWebhookUrl] = useState('http://localhost:5678/webhook/video-ai-automation')
  const [geminiApiKey, setGeminiApiKey] = useState('')
  const [heygenApiKey, setHeygenApiKey] = useState('')
  const [instagramAccountId, setInstagramAccountId] = useState('')
  const [facebookAccessToken, setFacebookAccessToken] = useState('')
  
  const [newsCategory, setNewsCategory] = useState('latest')
  const [avatarId, setAvatarId] = useState('Daisy_public_3_20240108')
  const [voiceId, setVoiceId] = useState('hi-IN-Wavenet-D')
  
  const [loading, setLoading] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [copiedSection, setCopiedSection] = useState(null)
  const [simulationMode, setSimulationMode] = useState(true)
  const [logs, setLogs] = useState([])
  const [nextRunText, setNextRunText] = useState('')

  useEffect(() => {
    const calculateNextRun = () => {
      const now = new Date()
      const scheduled = new Date(now)
      scheduled.setHours(7, 0, 0, 0)
      if (now >= scheduled) {
        scheduled.setDate(scheduled.getDate() + 1)
      }
      const diffMs = scheduled - now
      const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
      const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
      setNextRunText(`${scheduled.toLocaleDateString()} at 07:00 AM (in ${diffHrs}h ${diffMins}m)`)
    }
    calculateNextRun()
    const timer = setInterval(calculateNextRun, 60000)
    return () => clearInterval(timer)
  }, [])

  const stepsList = [
    { label: 'Trigger Node', desc: 'Runs automatically every day at 7:00 AM' },
    { label: 'RSS News Reader', desc: 'Fetches latest Hindi news from Google News RSS' },
    { label: 'Gemini News Anchor', desc: 'Translates & drafts newscaster script in clean Hindi' },
    { label: 'HeyGen API', desc: 'Generates realistic talking AI avatar video in 9:16' },
    { label: 'Wait 60s', desc: 'Waiting for voice synthesis and lip-sync rendering' },
    { label: 'Instagram Upload', desc: 'Registers & publishes Reel to your Instagram profile' }
  ]

  const triggerWorkflow = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)
    setActiveStep(0)
    setLogs([])

    const addLog = (msg, type = 'info') => {
      setLogs(prev => [...prev, { time: new Date().toTimeString().split(' ')[0], msg, type }])
    }

    if (!simulationMode && !webhookUrl) {
      setError('Please provide your n8n Webhook URL or enable Simulation Mode.')
      setLoading(false)
      setActiveStep(-1)
      return
    }

    if (simulationMode) {
      addLog('Daily 7:00 AM News Automation pipeline manually triggered.', 'info')
      
      setTimeout(() => {
        setActiveStep(1)
        addLog(`Connecting to Google News RSS Feed. Category filter: "${newsCategory}"`, 'info')
        addLog('Successfully parsed top 5 trending Hindi headlines.', 'success')
      }, 1200)

      setTimeout(() => {
        setActiveStep(2)
        addLog('Sending headlines to Gemini AI to generate news script...', 'info')
        addLog('Script draft formatted. Outputting pure Hindi Anchor Script & matching caption.', 'success')
      }, 3200)

      setTimeout(() => {
        setActiveStep(3)
        addLog(`Calling HeyGen API v2. Avatar selection: "${avatarId}", Voice: "${voiceId}"`, 'info')
        addLog('Script text sent to voice synthesizer. Lip-sync animation queued.', 'success')
      }, 5200)

      setTimeout(() => {
        setActiveStep(4)
        addLog('Render task ID generated: video_news_8a2d. Status: rendering', 'info')
        addLog('Waiting 60 seconds for realistic face & voice synthesis compilation...', 'info')
      }, 7000)

      setTimeout(() => {
        setActiveStep(5)
        addLog('HeyGen video compile complete. Video URL: https://api.heygen.com/v2/renders/news_8a2d.mp4', 'success')
        addLog('Sending MP4 link and caption to Facebook Graph API for Instagram Reels...', 'info')
      }, 10000)

      setTimeout(() => {
        setActiveStep(6)
        addLog('Instagram Reels upload finished. Publishing Reel Live...', 'info')
        addLog('Reel is successfully posted live! Reels Link: https://instagram.com/reel/C8NewsAuto', 'success')

        const genderLabel = avatarId.includes('Daisy') ? 'Female Anchor (Daisy)' : 'Male Anchor (John)';
        const mockMarkdown = `### 🎙️ AI News Anchor Video details
- **Anchor Style:** ${genderLabel}
- **Language Mode:** clean Hindi (Hinglish Support)
- **Voice Profile:** ${voiceId === 'hi-IN-Wavenet-D' ? 'Premium Male Hindi (Wavenet)' : 'Premium Female Hindi (Neural)'}

### 📝 Generated Anchor Script (Hindi News Script)
"नमस्कार, आज के मुख्य समाचारों में आपका स्वागत है। आज की बड़ी खबरों पर नज़र डालें तो देश में तकनीकी क्षेत्र में काफी तेज़ी आई है। वहीं खेलों की दुनिया से भी भारत के लिए अच्छी ख़बरें आ रही हैं। पूरी ख़बर और विश्लेषण देखने के लिए बने रहें हमारे साथ।"

### 📱 Live Instagram Reels Caption
आज की बड़ी खबरें! 📺 realistic AI anchor द्वारा प्रस्तुत दैनिक समाचार अपडेट। 📰✨ जुड़े रहें हमारे साथ रोज़ाना सुबह 7 बजे ताज़ा खबरों के लिए।

#hindinews #dailyupdate #headlines #ainews #realisticavatar #reelsindia #newsanchor #technology #india

### 🔗 Automation Outputs
- **Render Output URL:** [heygen_anchor_news.mp4](https://api.heygen.com/v2/renders/news_8a2d.mp4)
- **Instagram Reels Link:** [instagram.com/reel/C8NewsAuto](https://instagram.com/reel/C8NewsAuto)
- **Scheduled Trigger:** Daily 7:00 AM (Active)`;

        setResult({
          success: true,
          markdown: mockMarkdown,
          videoTitle: `Hindi News Anchor - Category: ${newsCategory}`,
          timestamp: new Date().toISOString()
        })
        setLoading(false)
        setActiveStep(-1)
      }, 12500)

      return
    }

    // Real API Webhook Integration
    try {
      addLog('Sending request to live n8n webhook...', 'info')
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category: newsCategory,
          avatarId,
          voiceId,
          geminiApiKey: geminiApiKey || undefined,
          heygenApiKey: heygenApiKey || undefined,
          instagramAccountId: instagramAccountId || undefined,
          facebookAccessToken: facebookAccessToken || undefined
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}. Verify your local n8n server is active.`)
      }

      const data = await response.json()
      addLog('Workflow responded successfully.', 'success')
      
      if (data && data.markdown) {
        setResult(data)
      } else if (Array.isArray(data) && data[0] && data[0].markdown) {
        setResult(data[0])
      } else {
        const rawText = typeof data === 'string' ? data : JSON.stringify(data)
        setResult({
          success: true,
          markdown: `### 🚀 Real Execution Result\n${rawText}`,
          videoTitle: `News Anchor Category: ${newsCategory}`
        })
      }
    } catch (err) {
      setError(err.message || 'Failed to connect to n8n webhook. Make sure n8n is running locally.')
      addLog(`Error: ${err.message}`, 'error')
    } finally {
      setLoading(false)
      setActiveStep(-1)
    }
  }

  const copyToClipboard = (text, sectionName) => {
    navigator.clipboard.writeText(text)
    setCopiedSection(sectionName)
    setTimeout(() => setCopiedSection(null), 2000)
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Radio className="text-teal-400" /> Hindi News AI Avatar Automator
          </h2>
          <p className="page-subtitle">Realistic AI Speaking News Anchor. Everyday RSS Scraper & Instagram Reels Publisher</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className={`btn ${simulationMode ? 'btn-secondary' : ''}`} 
            onClick={() => setSimulationMode(!simulationMode)}
            style={{ fontSize: '0.85rem', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Settings size={14} />
            <span>Mode: {simulationMode ? 'Demo Simulator' : 'Live n8n Webhook'}</span>
          </button>
        </div>
      </div>

      {/* Scheduler Alert Pill */}
      <div style={{ background: 'rgba(20, 184, 166, 0.08)', border: '1px solid rgba(20, 184, 166, 0.2)', padding: '16px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--accent-teal)', borderRadius: '50%', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <Clock size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Schedule status: <span className="text-teal-400">ACTIVE (Everyday at 7:00 AM)</span></div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Next news cycle scheduled at: <strong>{nextRunText}</strong>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', background: 'rgba(0,0,0,0.2)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-subtle)' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-teal)', display: 'inline-block' }} />
          <span>7 AM Cron Running</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '28px', alignItems: 'start' }}>
        
        {/* Left Column: Form Controls */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontFamily: 'Outfit, sans-serif', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={16} className="text-teal-400" /> News Anchor Settings
          </h3>

          <form onSubmit={triggerWorkflow} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Credentials / API inputs */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-teal)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                App Integrations Setup
              </div>
              
              {!simulationMode && (
                <>
                  <div className="form-group" style={{ marginBottom: '4px' }}>
                    <label style={{ fontSize: '0.75rem' }}>n8n Webhook URL</label>
                    <input 
                      type="url" 
                      value={webhookUrl}
                      onChange={(e) => setWebhookUrl(e.target.value)}
                      placeholder="http://localhost:5678/webhook/video-ai-automation"
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: '4px' }}>
                    <label style={{ fontSize: '0.75rem' }}>Gemini API Key</label>
                    <input 
                      type="password" 
                      value={geminiApiKey}
                      onChange={(e) => setGeminiApiKey(e.target.value)}
                      placeholder="AIzaSy..."
                    />
                  </div>
                </>
              )}

              <div className="form-group" style={{ marginBottom: '4px' }}>
                <label style={{ fontSize: '0.75rem' }}>HeyGen API Key</label>
                <input 
                  type="password" 
                  value={heygenApiKey}
                  onChange={(e) => setHeygenApiKey(e.target.value)}
                  placeholder="Enter HeyGen realistic avatar API key"
                />
              </div>

              <div className="form-group" style={{ marginBottom: '4px' }}>
                <label style={{ fontSize: '0.75rem' }}>Instagram Business Account ID</label>
                <input 
                  type="text" 
                  value={instagramAccountId}
                  onChange={(e) => setInstagramAccountId(e.target.value)}
                  placeholder="e.g. 1784140XXXXXXXXXX"
                />
              </div>

              <div className="form-group" style={{ marginBottom: '0' }}>
                <label style={{ fontSize: '0.75rem' }}>Facebook Graph API Access Token</label>
                <input 
                  type="password" 
                  value={facebookAccessToken}
                  onChange={(e) => setFacebookAccessToken(e.target.value)}
                  placeholder="EAAB..."
                />
              </div>
            </div>

            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-indigo)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '8px' }}>
              News Feed & Speaker Customization
            </div>

            <div className="form-group" style={{ marginBottom: '8px' }}>
              <label>News Category (Google News RSS)</label>
              <select value={newsCategory} onChange={(e) => setNewsCategory(e.target.value)}>
                <option value="latest">Latest News (ताज़ा ख़बरें)</option>
                <option value="politics">Politics & Bharat (राजनीति और भारत)</option>
                <option value="technology">Technology & Science (तकनीक और विज्ञान)</option>
                <option value="sports">Sports & Cricket (खेल और क्रिकेट)</option>
                <option value="entertainment">Entertainment & Bollywood (मनोरंजन)</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '8px' }}>
              <label>AI News Anchor Model</label>
              <select value={avatarId} onChange={(e) => setAvatarId(e.target.value)}>
                <option value="Daisy_public_3_20240108">Daisy (Professional Female Anchor)</option>
                <option value="John_public_2_20231215">John (Professional Male Anchor)</option>
                <option value="Monica_public_2_20240105">Monica (Casual Studio Anchor)</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '8px' }}>
              <label>Hindi Speaking Voice Profile</label>
              <select value={voiceId} onChange={(e) => setVoiceId(e.target.value)}>
                <option value="hi-IN-Wavenet-D">Premium Hindi Male voice</option>
                <option value="hi-IN-Neural-Female">Premium Hindi Female voice</option>
                <option value="hi-IN-Standard-A">Standard Hindi voice</option>
              </select>
            </div>

            {error && (
              <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-rose)', fontSize: '0.85rem' }}>
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="btn" disabled={loading} style={{ width: '100%' }}>
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={18} />
                  <span>Generating Speaking Avatar...</span>
                </>
              ) : (
                <>
                  <Play size={18} />
                  <span>{simulationMode ? 'Test News Script & Avatar' : 'Trigger n8n Webhook'}</span>
                </>
              )}
            </button>
          </form>

          {/* Hindi/English Setup Guide */}
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-subtle)', borderRadius: '10px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-indigo)', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
              <Info size={16} />
              <span>setup guide: realistic news avatar generator</span>
            </div>
            <ol style={{ paddingLeft: '18px', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>
                टर्मिनल में <code style={{ color: 'var(--accent-teal)', background: 'rgba(0,0,0,0.2)', padding: '2px 4px', borderRadius: '3px' }}>npx n8n</code> चलाएं और `localhost:5678` खोलें।
              </li>
              <li>
                अपडेटेड workflow फाइल: <a href="file:///Users/manoj/Desktop/google%20antigravity/n8n_video_automation.json" style={{ color: 'var(--accent-indigo)', textDecoration: 'underline' }}>n8n_video_automation.json</a> को n8n में import करें।
              </li>
              <li>
                <strong>HeyGen AI Node</strong> को चालू करने के लिए अपने HeyGen developer console से API Key कॉपी करके क्रेडेंशियल्स में पेस्ट करें।
              </li>
              <li>
                यह workflow daily सुबह **7:00 बजे** RSS feed से ताज़ा खबरें उठाएगा और खुद-ब-खुद realistic avatar वीडियो बनाकर आपके Instagram Reels पर पोस्ट कर देगा।
              </li>
            </ol>
          </div>
        </div>

        {/* Right Column: Visual Node Flow Map & Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Visual SVG Flow Diagram */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-teal-400" /> n8n News Anchor Canvas Map
            </h3>
            
            <div style={{ background: '#02050b', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '16px', overflowX: 'auto' }}>
              <div style={{ minWidth: '460px', position: 'relative', height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px' }}>
                
                {/* SVG Connecting Path */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
                  <path d="M 35,55 L 115,55 L 195,55 L 280,55 L 365,55 L 440,55" fill="none" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="3" />
                  {loading && (
                    <path 
                      d="M 35,55 L 115,55 L 195,55 L 280,55 L 365,55 L 440,55" 
                      fill="none" 
                      stroke="var(--accent-teal)" 
                      strokeWidth="3" 
                      strokeDasharray="10,15"
                      style={{ animation: 'dash 2s linear infinite' }}
                    />
                  )}
                </svg>

                {/* Node: Trigger */}
                <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <div style={{ 
                    width: '42px', height: '42px', borderRadius: '10px', 
                    background: activeStep === 0 ? 'var(--accent-teal)' : 'rgba(10, 15, 30, 0.85)',
                    border: `2px solid ${activeStep === 0 ? 'var(--accent-teal)' : 'rgba(20, 184, 166, 0.4)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: activeStep === 0 ? '0 0 12px var(--accent-teal)' : 'none',
                    transition: 'all 0.3s ease'
                  }}>
                    <Clock size={18} />
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>Schedule</span>
                </div>

                <ChevronRight size={14} className="text-muted" style={{ zIndex: 2 }} />

                {/* Node: RSS */}
                <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <div style={{ 
                    width: '42px', height: '42px', borderRadius: '10px', 
                    background: activeStep === 1 ? 'var(--accent-indigo)' : 'rgba(10, 15, 30, 0.85)',
                    border: `2px solid ${activeStep === 1 ? 'var(--accent-indigo)' : 'rgba(99, 102, 241, 0.4)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: activeStep === 1 ? '0 0 12px var(--accent-indigo)' : 'none',
                    transition: 'all 0.3s ease'
                  }}>
                    <Radio size={18} />
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>RSS News</span>
                </div>

                <ChevronRight size={14} className="text-muted" style={{ zIndex: 2 }} />

                {/* Node: Gemini */}
                <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <div style={{ 
                    width: '42px', height: '42px', borderRadius: '10px', 
                    background: activeStep === 2 ? 'var(--accent-violet)' : 'rgba(10, 15, 30, 0.85)',
                    border: `2px solid ${activeStep === 2 ? 'var(--accent-violet)' : 'rgba(139, 92, 246, 0.4)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: activeStep === 2 ? '0 0 12px var(--accent-violet)' : 'none',
                    transition: 'all 0.3s ease'
                  }}>
                    <Sparkles size={18} />
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>Gemini AI</span>
                </div>

                <ChevronRight size={14} className="text-muted" style={{ zIndex: 2 }} />

                {/* Node: HeyGen Avatar */}
                <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <div style={{ 
                    width: '42px', height: '42px', borderRadius: '10px', 
                    background: activeStep === 3 || activeStep === 4 ? 'var(--accent-indigo)' : 'rgba(10, 15, 30, 0.85)',
                    border: `2px solid ${activeStep === 3 || activeStep === 4 ? 'var(--accent-indigo)' : 'rgba(99, 102, 241, 0.4)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: activeStep === 3 || activeStep === 4 ? '0 0 12px var(--accent-indigo)' : 'none',
                    transition: 'all 0.3s ease'
                  }}>
                    <User size={18} />
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>HeyGen Speaker</span>
                </div>

                <ChevronRight size={14} className="text-muted" style={{ zIndex: 2 }} />

                {/* Node: Instagram */}
                <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <div style={{ 
                    width: '42px', height: '42px', borderRadius: '10px', 
                    background: activeStep === 5 || activeStep === 6 ? 'var(--accent-amber)' : 'rgba(10, 15, 30, 0.85)',
                    border: `2px solid ${activeStep === 5 || activeStep === 6 ? 'var(--accent-amber)' : 'rgba(245, 158, 11, 0.4)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: activeStep === 5 || activeStep === 6 ? '0 0 12px var(--accent-amber)' : 'none',
                    transition: 'all 0.3s ease'
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>Instagram</span>
                </div>

              </div>
            </div>

            {/* Current Active Step Box */}
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
              {loading && activeStep >= 0 ? (
                <div>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 'bold' }}>Executing Step {activeStep + 1}: </span>
                  <strong>{stepsList[activeStep].label}</strong> - {stepsList[activeStep].desc}
                </div>
              ) : (
                <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={14} className="text-teal-400" />
                  <span>System idle. Ready to synthesize next daily news clip.</span>
                </div>
              )}
            </div>
          </div>

          {/* Console / Output logs */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '400px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Terminal size={16} className="text-indigo-400" /> News Anchor Console Log
              </h3>
              {result && (
                <button 
                  className="btn btn-secondary" 
                  onClick={() => copyToClipboard(result.markdown, 'all')}
                  style={{ padding: '6px 12px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  {copiedSection === 'all' ? <Check size={12} className="text-teal-400" /> : <Copy size={12} />}
                  <span>{copiedSection === 'all' ? 'Copied!' : 'Copy Code'}</span>
                </button>
              )}
            </div>

            {/* Logging area */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'monospace', fontSize: '0.75rem', background: '#02050b', padding: '14px', borderRadius: '10px', border: '1px solid var(--border-subtle)', marginBottom: '16px' }}>
              {logs.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '100px' }}>
                  &gt; Waiting for workflow trigger...
                </div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', color: log.type === 'success' ? '#14b8a6' : log.type === 'error' ? '#f43f5e' : '#9ca3af' }}>
                    <span>[{log.time}]</span>
                    <span>{log.type === 'success' ? '✔' : log.type === 'error' ? '✖' : 'ℹ'}</span>
                    <span style={{ whiteSpace: 'pre-wrap' }}>{log.msg}</span>
                  </div>
                ))
              )}
            </div>

            {/* Rendered post output details */}
            {result && (
              <div style={{ overflowY: 'auto', flex: 'none', maxHeight: '180px', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '12px', background: 'rgba(20,184,166,0.02)' }} className="markdown-body">
                {result.markdown.split('### ').map((section, idx) => {
                  if (!section.trim()) return null
                  const lines = section.split('\n')
                  const heading = '### ' + lines[0]
                  const content = lines.slice(1).join('\n').trim()
                  return (
                    <div key={idx} style={{ marginBottom: '10px' }}>
                      <strong style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>{heading.replace('### ', '')}</strong>
                      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                        {content}
                      </pre>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  )
}

import React, { useState, useEffect } from 'react';

// Pre-defined generated content based on file, platform, and tone
const GENERATED_TEMPLATES = {
  'PREWEDDING.mp4': {
    twitter: {
      Cinematic: "There is something magical about sunset pre-wedding shoots. The golden light hits just right, framing a lifetime of promises. 🌅🎥 A raw frame from yesterday's capture. #filmmaking #prewedding #cinematography #weddingfilm",
      BTS: "Quick BTS: We captured this beautiful sunset walk using a 50mm lens on a gimbal, grading S-Log3 with custom VSCO LUTs. 🎬 What do you think of the color separation? #filmmaking #behindthescenes #creative",
      Educational: "Color tip: For sunset shoots, expose for the highlights. Shooting in Sony S-Log3 allows us to preserve the rich gold details in the sky, which we bring out in DaVinci Resolve. 🎨📽️ #colorgrading #tutorial #videography",
      Promotional: "Booking for the 2026 wedding season is now open! Let's capture your unique love story in cinematic detail. DM us or check the link in bio to view our full portfolio. 💍✨ #weddingfilm #weddingvideography #booknow"
    },
    linkedin: {
      Cinematic: "Filming high-end pre-wedding stories is about capturing real human connection, not just beautiful locations. In this project, we focused on using S-Log3 and natural sunset backlighting to craft an emotional narrative. What's your approach to lighting couples? #videoproduction #videomarketing #storytelling #colorgrading",
      BTS: "Behind the lens: Managing client workflows on outdoor shoots. When filming 'PREWEDDING.mp4', we had a strict 15-minute window for the golden hour sunset. Preparation and equipment pre-configuration were critical to success. #weddingfilmmaker #businessofproduction #behindthescenes",
      Educational: "Why we choose Sony S-Log3 for our cinematic wedding films: \n\n1. Dynamic Range: Preserves details in high-contrast sunset skies.\n2. Color Grading Flexibility: Seamlessly matches with VSCO Alchemy LUTs.\n3. Shadow Detail: Retains clean shadows without heavy noise.\n\nRead our technical workflow breakdown in the link below. #filmmakingtech #colorgrading #learning",
      Promotional: "Are you planning a corporate event or high-end wedding celebration? Manoj Productions specializes in creating premium, cinematic storytelling films that resonate. Let's collaborate. #videomarketing #productionagency #networking"
    },
    instagram: {
      Cinematic: "A love story written in golden hour light. ✨ Behind the scenes of yesterday’s pre-wedding shoot. We wanted this to feel cinematic, intimate, and timeless. Graded with our custom VSCO Alchemy profiles. #prewedding #weddingfilm #weddingvideography #cinematic #sunsetlovers #couplegoals",
      BTS: "BTS of that sunset magic! 🎥 Swipe to see the setup. Sometimes the best shots come from running around in the dirt just as the sun dips below the horizon. #behindthescenes #filmmaking #setlife #weddingbts #sonyalpha #gimbal",
      Educational: "Exposing for the sky vs. exposing for the couple: we shoot in log format so we don't have to choose. Here is a look at the ungraded vs graded sunset shot. 🎞️ #colorgrading #filmmakingtips #colorist #davinciresolve #preset",
      Promotional: "Moments that last a lifetime, captured in cinematic glory. 💍 Now booking limited dates for late 2026. Contact us today via DM to schedule a consultation. #weddingvideographer #weddingbooking #preweddingfilms #cinematicstyle"
    }
  },
  'Mata_Ki_Chowki_Golden_Design.png': {
    twitter: {
      Cinematic: "Blessed to capture the divine golden details of the Mata Ki Chowki ceremony. Traditional celebrations carry such vibrant energy and colors. 🙏✨ #weddingvideography #devotional #traditional #indianwedding",
      BTS: "Setting up our angles for the devotional music session. Getting close-up details of the golden decor without disrupting the spiritual flow is always the goal. 🎥 #filmmaker #behindthescenes #traditional",
      Educational: "Filming indoor traditional events: The key is balancing warm tungsten lights with ambient gold accents. We recommend white balancing to 3200K to keep the skin tones natural. 💡 #filmmakingtips #indoorlighting #events",
      Promotional: "Capturing traditional family events with cinematic elegance. Check out the latest highlights video from this beautiful ceremony. Link in bio! 🪔✨ #eventvideography #matakichowki #culturalheritage"
    },
    linkedin: {
      Cinematic: "Documenting cultural festivals and religious events requires a deep respect for traditions. Our team captured this gorgeous Mata Ki Chowki event, focusing on authentic expressions, bright traditional attire, and the golden design details. #culturalvideography #eventdocumentary #traditionalcelebrations",
      BTS: "Event production check: Handling high-end lighting in crowded traditional spaces. For this event, we utilized small, powerful LED panels to augment the golden decor without crowding the altar. #eventmanagement #behindthescenes #videoproduction",
      Educational: "Key considerations when filming cultural/religious gatherings:\n- Understand the schedule: Never miss key prayers or offerings.\n- Maintain a low profile: Use telephoto lenses to capture emotion from a distance.\n- Custom white balancing: Compensate for heavy golden/red light sources.\n\n#videographytips #culturalproduction #freelancevideographer",
      Promotional: "Looking to document family celebrations or heritage milestones with a professional cinematic touch? Manoj Productions provides tailored videography services that respect and highlight your traditions. Contact us for quotes. #videographyservices #culturalcelebrations #heritagefilm"
    },
    instagram: {
      Cinematic: "Divine light & golden celebrations. ✨ Capturing the beautiful, spiritual energy of the Mata Ki Chowki. Every detail shines in gold. 🙏 #matakichowki #devotional #traditionalwedding #indianculture #golddecor #cinematicstories",
      BTS: "Behind the design! Capturing the glowing golden decor details before the guests arrive. Simple slide motions on a monopod make these details look so majestic. 🎥 #videobts #behindthescenes #matakichowki #golddetails",
      Educational: "A small tip for capturing gold metallic decorations: Use a polarizing filter to reduce glare and bring out the true golden hues of the details! 🪔 #weddingtips #cinematographyrules #filmmakerhacks",
      Promotional: "Preserve the blessings and memories of your family gatherings forever. Manoj Productions captures your special events in stunning, premium formats. Send a message to learn more! 💍 #traditionalfamily #eventfilm #indianculture"
    }
  },
  'VSCO Cam - Alchemy Collection - Q10.cube': {
    twitter: {
      Cinematic: "Color grading is where the mood is born. Using the VSCO Q10 Alchemy LUT on S-Log3 gives that perfect warm, nostalgic cinematic feel. 🎨🎥 #colorgrading #luts #vscoalchemy #cinematography",
      BTS: "Editing room update: Testing our new LUT profiles. The Q10 look brings out beautiful skin tones while keeping shadows soft and warm. 🖥️🎞️ #colorist #editingprocess #filmmaking",
      Educational: "What is a 3D LUT? It remaps colors (Red, Green, Blue) on a 3-dimensional grid to apply complex color styling instantly. Great for unifying multicam shoots! 📊 #learningcolor #videographytips #colorgrading",
      Promotional: "Get our signature cinematic color palette! The VSCO Alchemy Look is available now in our website shop. Elevate your footage in one click. 🛒🎬 #lutsforsale #colorgradingpresets #filmmakergear"
    },
    linkedin: {
      Cinematic: "Color grading is not just about making a video look nice; it is about psychological cues and brand identity. We utilize the VSCO Q10 Alchemy LUT to evoke warmth, nostalgia, and premium luxury in our client films. #colorgrading #postproduction #brandstrategy #visualmedia",
      BTS: "A sneak peek into our post-production grading template. We build modular node trees in DaVinci Resolve, feeding log footage through color space transforms before applying the VSCO Q10 LUT. #postproduction #davinciresolve #workspacequality",
      Educational: "Technical insight: How 3D LUTs (Look Up Tables) work in modern post-production. Unlike 1D LUTs, a 3D LUT maps color values in a cube grid (e.g. 33x33x33), allowing complex color, contrast, and saturation remaps simultaneously. Ideal for matching log profiles. #colorgradingtech #postproductiontutorials #videoediting",
      Promotional: "Looking to establish a signature visual style for your company's videos? Manoj Productions designs custom color profiles and LUT sets matching your brand identity guidelines. Contact us to schedule a visual workshop. #brandstyleguide #corporatevideography #postproductionservices"
    },
    instagram: {
      Cinematic: "Nostalgic warmth, cinematic depth. 🎨 Graded with the Q10 Alchemy LUT. Color grading transforms raw footage into a feeling. Swipe for before/after! 🎞️ #colorgrading #beforeafter #colorist #vscoalchemy #cinematicmood",
      BTS: "Behind the screen: dialing in the perfect skin tones. Color grading is our favorite step of the filmmaking process. What software do you use to grade? 💻✨ #coloriststudio #davinciresolve #videoediting #editingbts",
      Educational: "Why you need 3D LUTs: They map colors on three dimensions (Hue, Saturation, Value) for smooth, cinematic transitions. The Q10 LUT is perfect for sunset skin tones. 🌅 #colorgradingtips #editorlearning #premierepro",
      Promotional: "Transform your raw log footage instantly. Our Custom Cinematic LUT pack is live! Compatible with Premiere, Resolve, and Final Cut. Click the link in our bio to download! 📽️✨ #filmmakerresources #luts #presets #editingtools"
    }
  }
};

export default function ContentComposer({ initialSelectedFile, onAddToQueue }) {
  const [selectedFile, setSelectedFile] = useState(initialSelectedFile || 'PREWEDDING.mp4');
  const [tone, setTone] = useState('Cinematic');
  const [platform, setPlatform] = useState('twitter');
  const [caption, setCaption] = useState('');
  const [customHashtags, setCustomHashtags] = useState([]);
  const [isCopied, setIsCopied] = useState(false);

  const availableHashtags = ['#weddingfilm', '#cinematography', '#filmmaking', '#colorgrading', '#matakichowki', '#sonyalpha', '#creativeart', '#behindthescenes'];

  // Sync caption when file, platform, or tone changes
  useEffect(() => {
    const fileTemplates = GENERATED_TEMPLATES[selectedFile] || GENERATED_TEMPLATES['PREWEDDING.mp4'];
    const platformTemplates = fileTemplates[platform] || fileTemplates['twitter'];
    const generatedCaption = platformTemplates[tone] || platformTemplates['Cinematic'];
    setCaption(generatedCaption);
  }, [selectedFile, platform, tone]);

  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleAddHashtag = (tag) => {
    if (!caption.includes(tag)) {
      setCaption(prev => `${prev} ${tag}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!caption.trim()) return;

    onAddToQueue({
      content: caption,
      platform,
      file: selectedFile,
      tone,
      scheduledTime: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString() // 2 hours from now
    });
    
    alert('Post successfully drafted and added to the Scheduler Queue!');
  };

  return (
    <div>
      <div className="header-container">
        <div>
          <h1 className="page-title">AI Content Composer</h1>
          <p className="page-subtitle">Draft and preview automated social media content tailored to your files</p>
        </div>
      </div>

      <div className="section-grid">
        {/* Left Side: Inputs */}
        <div className="glass-card">
          <form onSubmit={handleSubmit}>
            
            {/* File Selector */}
            <div className="form-group">
              <label className="form-label">Analyzed File Context</label>
              <select 
                className="form-select"
                value={selectedFile} 
                onChange={(e) => setSelectedFile(e.target.value)}
              >
                <option value="PREWEDDING.mp4">PREWEDDING.mp4 (Cinematic Video)</option>
                <option value="Mata_Ki_Chowki_Golden_Design.png">Mata_Ki_Chowki_Golden_Design.png (Traditional Image)</option>
                <option value="VSCO Cam - Alchemy Collection - Q10.cube">VSCO Cam - Alchemy Collection - Q10.cube (Color LUT Config)</option>
              </select>
            </div>

            {/* Platform Selector */}
            <div className="form-group">
              <label className="form-label">Publishing Channels</label>
              <div className="platform-selector">
                <button 
                  type="button" 
                  className={`platform-btn ${platform === 'twitter' ? 'active' : ''}`}
                  onClick={() => setPlatform('twitter')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                  <span>Twitter / X</span>
                </button>
                <button 
                  type="button" 
                  className={`platform-btn ${platform === 'linkedin' ? 'active' : ''}`}
                  onClick={() => setPlatform('linkedin')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  <span>LinkedIn</span>
                </button>
                <button 
                  type="button" 
                  className={`platform-btn ${platform === 'instagram' ? 'active' : ''}`}
                  onClick={() => setPlatform('instagram')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  <span>Instagram</span>
                </button>
                <button 
                  type="button" 
                  className="platform-btn"
                  disabled
                  style={{ opacity: 0.4, cursor: 'not-allowed' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  <span>Facebook</span>
                </button>
              </div>
            </div>

            {/* AI Tone Selector */}
            <div className="form-group">
              <label className="form-label">AI Persona Tone</label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {['Cinematic', 'BTS', 'Educational', 'Promotional'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`btn btn-sm ${tone === t ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setTone(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Caption Textarea */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label className="form-label" style={{ margin: '0' }}>Caption Draft</label>
                <button 
                  type="button" 
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '2px 8px', fontSize: '11px' }}
                  onClick={handleCopy}
                >
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <textarea 
                className="form-control"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows="6"
              />
            </div>

            {/* Hashtag Helper */}
            <div className="form-group">
              <label className="form-label">Add Hashtag Shortcuts</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {availableHashtags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '11px', padding: '4px 8px', borderRadius: '20px' }}
                    onClick={() => handleAddHashtag(tag)}
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: '1' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                <span>Add to Queue</span>
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  // Simulate regeneration
                  const fileTemplates = GENERATED_TEMPLATES[selectedFile];
                  const raw = fileTemplates[platform][tone];
                  setCaption(raw + " (Regenerated variations included)");
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg>
                <span>Regenerate AI</span>
              </button>
            </div>

          </form>
        </div>

        {/* Right Side: Social Media Mockup Previews */}
        <div className="preview-pane-container">
          <div className="glass-card" style={{ paddingBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '14px' }}>Live Platform Preview</h3>
            
            {platform === 'twitter' && (
              <div className="social-mockup dark-mock">
                <div className="mock-header">
                  <div className="mock-avatar">M</div>
                  <div className="mock-user-info">
                    <span className="mock-name">Manoj Productions</span>
                    <span className="mock-handle">@manojfilms</span>
                  </div>
                </div>
                <div className="mock-content">
                  {caption}
                </div>
                
                {/* Simulated Media Preview */}
                <div className="mock-media-preview">
                  {selectedFile === 'PREWEDDING.mp4' && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111' }}>
                      {/* Let's draw a nice SVG representing sunset wedding videography */}
                      <svg width="100%" height="100%" viewBox="0 0 300 170" style={{ opacity: 0.85 }}>
                        <defs>
                          <linearGradient id="sunsetGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="60%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#0f172a" />
                          </linearGradient>
                        </defs>
                        <rect width="300" height="170" fill="url(#sunsetGrad)" />
                        {/* Sun */}
                        <circle cx="150" cy="110" r="35" fill="#fef08a" opacity="0.9" filter="drop-shadow(0 0 10px #f59e0b)" />
                        {/* Couple silhouette */}
                        <path d="M135 150 C135 125, 142 120, 142 105 C142 98, 137 98, 137 95 C137 92, 143 92, 143 95 C143 100, 148 105, 148 115 C148 125, 144 140, 144 150" fill="#000" stroke="#000" strokeWidth="2" />
                        <path d="M158 150 C158 128, 152 122, 152 110 C152 103, 148 102, 148 99 C148 96, 153 96, 153 99 C153 103, 156 108, 157 118 C157 128, 161 142, 161 150" fill="#000" stroke="#000" strokeWidth="2" />
                        {/* Hills */}
                        <path d="M0 150 Q75 130 150 150 T300 140 L300 170 L0 170 Z" fill="#020617" />
                        {/* Play button overlay */}
                        <circle cx="150" cy="75" r="16" fill="rgba(0,0,0,0.6)" stroke="#fff" strokeWidth="2" />
                        <polygon points="146,69 146,81 157,75" fill="#fff" />
                      </svg>
                      <div className="mock-media-overlay">
                        <span>PREWEDDING.mp4</span>
                        <span>0:15</span>
                      </div>
                    </div>
                  )}
                  {selectedFile === 'Mata_Ki_Chowki_Golden_Design.png' && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#222' }}>
                      <svg width="100%" height="100%" viewBox="0 0 300 170">
                        <defs>
                          <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#fef08a" />
                            <stop offset="50%" stopColor="#ca8a04" />
                            <stop offset="100%" stopColor="#450a0a" />
                          </radialGradient>
                        </defs>
                        <rect width="300" height="170" fill="url(#goldGrad)" />
                        {/* Traditional design element / Mandala outline */}
                        <circle cx="150" cy="85" r="45" fill="none" stroke="rgba(254, 240, 138, 0.4)" strokeWidth="2" strokeDasharray="5,5" />
                        <circle cx="150" cy="85" r="35" fill="none" stroke="rgba(254, 240, 138, 0.6)" strokeWidth="1" />
                        <path d="M150 40 L155 55 L170 60 L155 65 L150 80 L145 65 L130 60 L145 55 Z" fill="#fef08a" opacity="0.8" />
                        {/* Text representation */}
                        <rect x="50" y="130" width="200" height="24" rx="4" fill="rgba(0,0,0,0.6)" />
                        <text x="150" y="146" fill="#fef08a" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">MATA KI CHOWKI CEREMONY</text>
                      </svg>
                      <div className="mock-media-overlay">
                        <span>Mata_Ki_Chowki_Golden_Design.png</span>
                      </div>
                    </div>
                  )}
                  {selectedFile === 'VSCO Cam - Alchemy Collection - Q10.cube' && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#333' }}>
                      <svg width="100%" height="100%" viewBox="0 0 300 170">
                        {/* Left Side: Raw flat log, Right Side: Graded warm saturation */}
                        <rect x="0" y="0" width="150" height="170" fill="#4b5563" />
                        <rect x="150" y="0" width="150" height="170" fill="#f59e0b" />
                        {/* Gradient overlap */}
                        <defs>
                          <linearGradient id="splitGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#4b5563" />
                            <stop offset="100%" stopColor="#ca8a04" />
                          </linearGradient>
                        </defs>
                        <path d="M30 140 L150 30 L270 140 Z" fill="url(#splitGrad)" opacity="0.9" />
                        {/* Divider */}
                        <line x1="150" y1="0" x2="150" y2="170" stroke="#fff" strokeWidth="2" strokeDasharray="4,4" />
                        {/* Text overlays */}
                        <rect x="10" y="10" width="60" height="18" rx="3" fill="rgba(0,0,0,0.5)" />
                        <text x="40" y="22" fill="#fff" fontSize="8" textAnchor="middle" fontFamily="sans-serif">RAW LOG</text>
                        <rect x="230" y="10" width="60" height="18" rx="3" fill="rgba(0,0,0,0.5)" />
                        <text x="260" y="22" fill="#fff" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Q10 GRADED</text>
                      </svg>
                      <div className="mock-media-overlay">
                        <span>VSCO Q10 LUT Applied</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mock-footer">
                  <span>💬 0</span>
                  <span>🔁 0</span>
                  <span>❤️ 0</span>
                  <span>📊 Views</span>
                </div>
              </div>
            )}

            {platform === 'linkedin' && (
              <div className="social-mockup">
                <div className="mock-header">
                  <div className="mock-avatar">M</div>
                  <div className="mock-user-info">
                    <span className="mock-name" style={{ color: '#000' }}>Manoj Productions</span>
                    <span className="mock-handle" style={{ color: '#666' }}>Owner at Manoj Productions • Videography & Filmmaking</span>
                  </div>
                </div>
                <div className="mock-content" style={{ color: '#333' }}>
                  {caption}
                </div>
                
                {/* Media preview same for LinkedIn but light layout */}
                <div className="mock-media-preview" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
                  {selectedFile === 'PREWEDDING.mp4' && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="100%" height="100%" viewBox="0 0 300 170">
                        <defs>
                          <linearGradient id="sunsetGradL" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="60%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#0f172a" />
                          </linearGradient>
                        </defs>
                        <rect width="300" height="170" fill="url(#sunsetGradL)" />
                        <circle cx="150" cy="110" r="35" fill="#fef08a" opacity="0.9" />
                        <path d="M135 150 C135 125, 142 120, 142 105 C142 98, 137 98, 137 95 C137 92, 143 92, 143 95 C143 100, 148 105, 148 115 C148 125, 144 140, 144 150" fill="#000" />
                        <path d="M158 150 C158 128, 152 122, 152 110 C152 103, 148 102, 148 99 C148 96, 153 96, 153 99 C153 103, 156 108, 157 118 C157 128, 161 142, 161 150" fill="#000" />
                        <path d="M0 150 Q75 130 150 150 T300 140 L300 170 L0 170 Z" fill="#020617" />
                        <circle cx="150" cy="75" r="16" fill="rgba(0,0,0,0.6)" stroke="#fff" strokeWidth="2" />
                        <polygon points="146,69 146,81 157,75" fill="#fff" />
                      </svg>
                      <div className="mock-media-overlay">
                        <span>PREWEDDING.mp4</span>
                        <span>0:15</span>
                      </div>
                    </div>
                  )}
                  {selectedFile === 'Mata_Ki_Chowki_Golden_Design.png' && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="100%" height="100%" viewBox="0 0 300 170">
                        <defs>
                          <radialGradient id="goldGradL" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#fef08a" />
                            <stop offset="50%" stopColor="#ca8a04" />
                            <stop offset="100%" stopColor="#450a0a" />
                          </radialGradient>
                        </defs>
                        <rect width="300" height="170" fill="url(#goldGradL)" />
                        <circle cx="150" cy="85" r="45" fill="none" stroke="rgba(254, 240, 138, 0.4)" strokeWidth="2" strokeDasharray="5,5" />
                        <path d="M150 40 L155 55 L170 60 L155 65 L150 80 L145 65 L130 60 L145 55 Z" fill="#fef08a" opacity="0.8" />
                        <rect x="50" y="130" width="200" height="24" rx="4" fill="rgba(0,0,0,0.6)" />
                        <text x="150" y="146" fill="#fef08a" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">MATA KI CHOWKI CEREMONY</text>
                      </svg>
                      <div className="mock-media-overlay">
                        <span>Mata_Ki_Chowki_Golden_Design.png</span>
                      </div>
                    </div>
                  )}
                  {selectedFile === 'VSCO Cam - Alchemy Collection - Q10.cube' && (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="100%" height="100%" viewBox="0 0 300 170">
                        <rect x="0" y="0" width="150" height="170" fill="#4b5563" />
                        <rect x="150" y="0" width="150" height="170" fill="#f59e0b" />
                        <line x1="150" y1="0" x2="150" y2="170" stroke="#fff" strokeWidth="2" strokeDasharray="4,4" />
                        <rect x="10" y="10" width="60" height="18" rx="3" fill="rgba(0,0,0,0.5)" />
                        <text x="40" y="22" fill="#fff" fontSize="8" textAnchor="middle" fontFamily="sans-serif">RAW LOG</text>
                        <rect x="230" y="10" width="60" height="18" rx="3" fill="rgba(0,0,0,0.5)" />
                        <text x="260" y="22" fill="#fff" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Q10 GRADED</text>
                      </svg>
                      <div className="mock-media-overlay">
                        <span>VSCO Q10 LUT Applied</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mock-footer" style={{ borderTopColor: 'rgba(0,0,0,0.08)', color: '#666' }}>
                  <span>👍 Like</span>
                  <span>💬 Comment</span>
                  <span>🔁 Repost</span>
                  <span>✉️ Send</span>
                </div>
              </div>
            )}

            {platform === 'instagram' && (
              <div className="social-mockup" style={{ background: '#fff', color: '#000', padding: '0', overflow: 'hidden' }}>
                <div className="mock-header" style={{ padding: '12px' }}>
                  <div className="mock-avatar">M</div>
                  <div className="mock-user-info">
                    <span className="mock-name">manoj_productions</span>
                    <span className="mock-handle" style={{ fontSize: '10px', color: '#666' }}>Original Audio</span>
                  </div>
                </div>

                {/* Main Media is full size in Instagram */}
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', background: '#000', overflow: 'hidden' }}>
                  {selectedFile === 'PREWEDDING.mp4' && (
                    <div style={{ width: '100%', height: '100%' }}>
                      <svg width="100%" height="100%" viewBox="0 0 200 200">
                        <rect width="200" height="200" fill="url(#sunsetGradL)" />
                        <circle cx="100" cy="110" r="30" fill="#fef08a" opacity="0.9" />
                        <path d="M85 150 C85 125, 92 120, 92 105 C92 98, 87 98, 87 95 C87 92, 93 92, 93 95 C93 100, 98 105, 98 115 C98 125, 94 140, 94 150" fill="#000" />
                        <path d="M108 150 C108 128, 102 122, 102 110 C102 103, 98 102, 98 99 C98 96, 103 96, 103 99 C103 103, 106 108, 107 118 C107 128, 111 142, 111 150" fill="#000" />
                        <path d="M0 160 Q50 145 100 160 T200 150 L200 200 L0 200 Z" fill="#020617" />
                        <circle cx="100" cy="80" r="16" fill="rgba(0,0,0,0.6)" stroke="#fff" strokeWidth="2" />
                        <polygon points="96,74 96,86 107,80" fill="#fff" />
                      </svg>
                    </div>
                  )}
                  {selectedFile === 'Mata_Ki_Chowki_Golden_Design.png' && (
                    <div style={{ width: '100%', height: '100%' }}>
                      <svg width="100%" height="100%" viewBox="0 0 200 200">
                        <rect width="200" height="200" fill="url(#goldGradL)" />
                        <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(254, 240, 138, 0.4)" strokeWidth="2" strokeDasharray="5,5" />
                        <path d="M100 50 L105 70 L125 75 L105 80 L100 100 L95 80 L75 75 L95 70 Z" fill="#fef08a" opacity="0.8" />
                        <rect x="20" y="150" width="160" height="24" rx="4" fill="rgba(0,0,0,0.6)" />
                        <text x="100" y="166" fill="#fef08a" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">MATA KI CHOWKI</text>
                      </svg>
                    </div>
                  )}
                  {selectedFile === 'VSCO Cam - Alchemy Collection - Q10.cube' && (
                    <div style={{ width: '100%', height: '100%' }}>
                      <svg width="100%" height="100%" viewBox="0 0 200 200">
                        <rect x="0" y="0" width="100" height="200" fill="#4b5563" />
                        <rect x="100" y="0" width="100" height="200" fill="#f59e0b" />
                        <line x1="100" y1="0" x2="100" y2="200" stroke="#fff" strokeWidth="2" strokeDasharray="4,4" />
                        <rect x="10" y="10" width="50" height="18" rx="3" fill="rgba(0,0,0,0.5)" />
                        <text x="35" y="22" fill="#fff" fontSize="8" textAnchor="middle" fontFamily="sans-serif">LOG</text>
                        <rect x="140" y="10" width="50" height="18" rx="3" fill="rgba(0,0,0,0.5)" />
                        <text x="165" y="22" fill="#fff" fontSize="8" textAnchor="middle" fontFamily="sans-serif">GRADED</text>
                      </svg>
                    </div>
                  )}
                </div>

                <div style={{ padding: '12px' }}>
                  <div style={{ display: 'flex', gap: '14px', marginBottom: '8px', fontSize: '20px' }}>
                    <span>❤️</span>
                    <span>💬</span>
                    <span>✈️</span>
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '6px' }}>1,248 likes</div>
                  <div style={{ fontSize: '13px', lineHeight: '1.4' }}>
                    <span style={{ fontWeight: 'bold', marginRight: '6px' }}>manoj_productions</span>
                    {caption}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

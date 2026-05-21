import React, { useState } from 'react';

export default function AutopilotSettings({ autopilotEnabled, setAutopilotEnabled }) {
  const [scheduleType, setScheduleType] = useState('daily');
  const [selectedPlatforms, setSelectedPlatforms] = useState({
    twitter: true,
    linkedin: true,
    instagram: true
  });
  const [targetAudience, setTargetAudience] = useState('couples');
  const [systemPrompt, setSystemPrompt] = useState(
    "You are the lead AI content strategist for Manoj Productions, a premium wedding filmmaking and videography agency. Your voice is creative, sophisticated, warm, and tech-savvy. Focus on emotional storytelling, cinematic composition details (using S-Log3, Sony gear, DaVinci Resolve), custom color grading tips (utilizing VSCO Cam Alchemy collections), and sharing intimate behind-the-scenes set moments. Always emphasize luxury and timeless quality."
  );
  const [exclusions, setExclusions] = useState('cheap, discount, budget, amateur, free templates');
  const [isSaved, setIsSaved] = useState(false);

  const handlePlatformToggle = (platform) => {
    setSelectedPlatforms(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div>
      <div className="header-container">
        <div>
          <h1 className="page-title">Autopilot Settings</h1>
          <p className="page-subtitle">Configure AI agent behaviors, posting schedules, and personality prompt rules</p>
        </div>
      </div>

      <div className="section-grid">
        {/* Left Card: Configuration Form */}
        <div className="glass-card">
          <form onSubmit={handleSave}>
            
            {/* Toggle Autopilot Switch */}
            <div className="form-group" style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
              <label className="switch-label">
                <div>
                  <span style={{ fontSize: '15px', fontWeight: '700', display: 'block' }}>Enable AI Autopilot</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Allow the AI agent to draft and schedule posts automatically.</span>
                </div>
                <input 
                  type="checkbox" 
                  className="switch-input"
                  checked={autopilotEnabled}
                  onChange={(e) => setAutopilotEnabled(e.target.checked)}
                />
                <div className="switch-track">
                  <div className="switch-thumb" />
                </div>
              </label>
            </div>

            {/* Target Channels */}
            <div className="form-group">
              <label className="form-label">Active Publishing Channels</label>
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.twitter}
                    onChange={() => handlePlatformToggle('twitter')}
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  <span>Twitter / X</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.linkedin}
                    onChange={() => handlePlatformToggle('linkedin')}
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  <span>LinkedIn</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.instagram}
                    onChange={() => handlePlatformToggle('instagram')}
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  <span>Instagram</span>
                </label>
              </div>
            </div>

            {/* Posting Frequency */}
            <div className="form-group">
              <label className="form-label">Schedule Profile</label>
              <select 
                className="form-select"
                value={scheduleType}
                onChange={(e) => setScheduleType(e.target.value)}
              >
                <option value="high">Aggressive (3 posts / day - High engagement focus)</option>
                <option value="daily">Standard (1 post / day - Consistent pacing)</option>
                <option value="weekly">Curated (3 posts / week - Premium showcases only)</option>
                <option value="custom">Smart Autopilot (AI decides based on audience activity)</option>
              </select>
            </div>

            {/* Target Audience */}
            <div className="form-group">
              <label className="form-label">Primary Target Audience Focus</label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {[
                  { id: 'couples', label: 'Couples & Brides' },
                  { id: 'planners', label: 'Wedding Planners & Venues' },
                  { id: 'filmmakers', label: 'Filmmakers (Educational focus)' },
                  { id: 'broad', label: 'General Arts & Aesthetics' }
                ].map((aud) => (
                  <button
                    key={aud.id}
                    type="button"
                    className={`btn btn-sm ${targetAudience === aud.id ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setTargetAudience(aud.id)}
                  >
                    {aud.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Exclusions */}
            <div className="form-group">
              <label className="form-label">Negative Keywords / Avoid List</label>
              <input 
                type="text" 
                className="form-control"
                value={exclusions}
                onChange={(e) => setExclusions(e.target.value)}
                placeholder="Comma separated keywords to exclude..."
              />
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                The AI will bypass or reject draft formulations containing these terms.
              </span>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
              {isSaved ? 'Settings Saved Successfully!' : 'Save Agent Rules'}
            </button>

          </form>
        </div>

        {/* Right Card: Instruction Prompt Preview */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>AI System Persona Directive</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              This system prompt defines the behavioral bounds, brand identity, and vocabulary of your automated agent.
            </p>
          </div>

          <div className="form-group" style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
            <label className="form-label">Personality Prompt</label>
            <textarea
              className="form-control"
              style={{ flex: '1', fontFamily: 'monospace', fontSize: '12px', lineHeight: '1.5', minHeight: '180px' }}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
          </div>

          <div style={{ background: 'var(--primary-glow)', border: '1px solid rgba(139, 92, 246, 0.2)', padding: '16px', borderRadius: 'var(--border-radius-md)' }}>
            <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="3"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              Prompt Tip
            </h4>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              Keep instructions descriptive. By setting the agent's tone to professional and highlighting color-grading details, you ensure that automated content drafts showcase the cinematic quality of your films.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

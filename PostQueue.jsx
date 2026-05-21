import React, { useState } from 'react';

export default function PostQueue({ queueList, onDeleteQueueItem, onPublishNow }) {
  const [activeTab, setActiveTab] = useState('upcoming');

  const historyList = [
    {
      id: 'h1',
      platform: 'instagram',
      content: 'A love story written in golden hour light. ✨ Behind the scenes of yesterday’s pre-wedding shoot. We wanted this to feel cinematic, intimate, and timeless. Graded with our custom VSCO Alchemy profiles. #prewedding #weddingfilm #weddingvideography #cinematic #sunsetlovers',
      file: 'PREWEDDING.mp4',
      status: 'Sent',
      time: 'Yesterday, 6:00 PM',
      stats: { primary: '1,248 likes', secondary: '10.2K views' }
    },
    {
      id: 'h2',
      platform: 'linkedin',
      content: 'Why we choose Sony S-Log3 for our cinematic wedding films: \n\n1. Dynamic Range: Preserves details in high-contrast sunset skies.\n2. Color Grading Flexibility: Seamlessly matches with VSCO Alchemy LUTs.\n3. Shadow Detail: Retains clean shadows without heavy noise.\n\nRead our technical workflow breakdown in the link below. #filmmakingtech #colorgrading #learning',
      file: 'VSCO Cam - Alchemy Collection - Q10.cube',
      status: 'Sent',
      time: 'May 20, 11:30 AM',
      stats: { primary: '124 reactions', secondary: '3,480 impressions' }
    },
    {
      id: 'h3',
      platform: 'twitter',
      content: 'Blessed to capture the divine golden details of the Mata Ki Chowki ceremony. Traditional celebrations carry such vibrant energy and colors. 🙏✨ #weddingvideography #devotional #traditional #indianwedding',
      file: 'Mata_Ki_Chowki_Golden_Design.png',
      status: 'Sent',
      time: 'May 19, 4:00 PM',
      stats: { primary: '42 likes', secondary: '1,890 impressions' }
    }
  ];

  const formatTime = (timeStr) => {
    // If it's a date ISO string, format it nicely
    try {
      const date = new Date(timeStr);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    } catch(e) {}
    return timeStr;
  };

  return (
    <div>
      <div className="header-container">
        <div>
          <h1 className="page-title">Scheduler Queue</h1>
          <p className="page-subtitle">Manage queued content and review historical post performance</p>
        </div>
      </div>

      {/* Queue Tabs */}
      <div className="glass-card" style={{ marginBottom: '24px', padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <button 
            className={`btn ${activeTab === 'upcoming' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('upcoming')}
          >
            <span>Upcoming Queue ({queueList.length})</span>
          </button>
          <button 
            className={`btn ${activeTab === 'history' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('history')}
          >
            <span>Sent History ({historyList.length})</span>
          </button>
        </div>
      </div>

      {/* Queue/History List */}
      <div className="glass-card">
        {activeTab === 'upcoming' ? (
          <div>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Pending Schedule</h3>
            {queueList.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: '12px', opacity: 0.5 }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <p style={{ fontSize: '14px', fontWeight: '500' }}>No posts currently scheduled in the queue.</p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>Analyze files or use the Content Composer to add items.</p>
              </div>
            ) : (
              <div className="queue-list">
                {queueList.map((item, idx) => (
                  <div key={item.id || idx} className="queue-card">
                    {/* Time block */}
                    <div className="queue-time">
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scheduled</div>
                      <div style={{ fontSize: '13px', fontWeight: 'bold', marginTop: '2px', color: 'var(--primary)' }}>
                        {formatTime(item.scheduledTime).split(',')[0]}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                        {formatTime(item.scheduledTime).split(',')[1] || ''}
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="queue-details">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className={`badge badge-${item.platform}`}>
                          {item.platform}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                          File: {item.file} • Tone: {item.tone}
                        </span>
                      </div>
                      <p className="queue-content-text">{item.content}</p>
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => onPublishNow(item.id)}
                        title="Publish post immediately"
                      >
                        Publish Now
                      </button>
                      <button 
                        className="btn btn-secondary btn-sm"
                        style={{ borderColor: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)' }}
                        onClick={() => onDeleteQueueItem(item.id)}
                        title="Delete from schedule"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Published Archive</h3>
            <div className="queue-list">
              {historyList.map((item) => (
                <div key={item.id} className="queue-card" style={{ gridTemplateColumns: '100px 1fr auto' }}>
                  {/* Sent time */}
                  <div>
                    <span className="badge badge-sent">Sent</span>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {item.time}
                    </div>
                  </div>

                  {/* Content Details */}
                  <div className="queue-details">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className={`badge badge-${item.platform}`}>
                        {item.platform}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        File: {item.file}
                      </span>
                    </div>
                    <p className="queue-content-text">{item.content}</p>
                  </div>

                  {/* Performance stats */}
                  <div style={{ textAlign: 'right', paddingRight: '8px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--success)' }}>
                      {item.stats.primary}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      {item.stats.secondary}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

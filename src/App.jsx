import React, { useState } from 'react'
import { Sliders, FolderOpen, Workflow, LayoutDashboard, Sparkles, Video } from 'lucide-react'
import LUTStudio from './components/LUTStudio.jsx'
import N8NWorkflowPanel from './components/N8NWorkflowPanel.jsx'
import FileExplorer from './components/FileExplorer.jsx'
import Dashboard from './components/Dashboard.jsx'

export default function App() {
  const [activeTab, setActiveTab] = useState('studio')

  // Render components based on selected navigation tab
  const renderContent = () => {
    switch (activeTab) {
      case 'studio':
        return <LUTStudio />
      case 'n8n':
        return <N8NWorkflowPanel />
      case 'files':
        return <FileExplorer onSelectLut={() => setActiveTab('studio')} />
      case 'dashboard':
        return <Dashboard />
      default:
        return <LUTStudio />
    }
  }

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="avatar">
            <Video size={20} className="text-white" />
          </div>
          <div>
            <h1 className="logo-text">CREATOR HUB</h1>
            <div className="logo-subtitle">AI & Grading Studio</div>
          </div>
        </div>

        <nav className="sidebar-menu">
          <button 
            className={`menu-item ${activeTab === 'studio' ? 'active' : ''}`}
            onClick={() => setActiveTab('studio')}
          >
            <Sliders size={18} />
            <span>LUT Studio</span>
          </button>

          <button 
            className={`menu-item ${activeTab === 'n8n' ? 'active' : ''}`}
            onClick={() => setActiveTab('n8n')}
          >
            <Workflow size={18} />
            <span>n8n AI Workflow</span>
          </button>

          <button 
            className={`menu-item ${activeTab === 'files' ? 'active' : ''}`}
            onClick={() => setActiveTab('files')}
          >
            <FolderOpen size={18} />
            <span>Assets & Projects</span>
          </button>

          <button 
            className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Status Monitor</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">VC</div>
            <div className="profile-info">
              <span className="username">Manoj</span>
              <span className="user-role">Video Creator</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

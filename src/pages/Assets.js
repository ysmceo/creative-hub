import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Upload, FolderOpen, FileImage, FileVideo, FileText, Download, Tag, X, Image as ImageIcon } from 'lucide-react';
import './Assets.css';

const Assets = () => {
  const { assets, setAssets, projects } = useApp();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [newAsset, setNewAsset] = useState({
    name: '',
    type: 'image',
    size: '',
    projectId: '',
    tags: ''
  });

  const getFileIcon = (type) => {
    const iconStyle = {
      image: { icon: <ImageIcon size={32} />, color: '#667eea', bg: '#f0f4ff' },
      video: { icon: <FileVideo size={32} />, color: '#ef4444', bg: '#fef2f2' },
      document: { icon: <FileText size={32} />, color: '#10b981', bg: '#f0fdf4' },
      default: { icon: <FileText size={32} />, color: '#6b7280', bg: '#f9fafb' }
    };
    return iconStyle[type] || iconStyle.default;
  };

  const filteredAssets = filterType === 'all' 
    ? assets 
    : assets.filter(asset => asset.type === filterType);

  return (
    <div className="assets-page">
      <div className="page-header">
        <div>
          <h1>Asset Library</h1>
          <p className="subtitle">Manage all your creative files and media</p>
        </div>
        <button className="btn-primary" onClick={() => setShowUploadModal(true)}>
          <Upload size={18} />
          Upload Assets
        </button>
      </div>

      <div className="assets-toolbar">
        <div className="toolbar-section">
          <button className={`toolbar-btn ${filterType === 'all' ? 'active' : ''}`} onClick={() => setFilterType('all')}>
            <FolderOpen size={18} />
            All Files
          </button>
          <button className={`toolbar-btn ${filterType === 'image' ? 'active' : ''}`} onClick={() => setFilterType('image')}>
            <FileImage size={18} />
            Images
          </button>
          <button className={`toolbar-btn ${filterType === 'video' ? 'active' : ''}`} onClick={() => setFilterType('video')}>
            <FileVideo size={18} />
            Videos
          </button>
          <button className={`toolbar-btn ${filterType === 'document' ? 'active' : ''}`} onClick={() => setFilterType('document')}>
            <FileText size={18} />
            Documents
          </button>
        </div>
      </div>

      <div className="assets-grid">
        {filteredAssets.map(asset => {
          const project = projects.find(p => p.id === asset.projectId);
          const fileIcon = getFileIcon(asset.type);
          return (
            <div key={asset.id} className="asset-card">
              <div className="asset-preview" style={{ background: fileIcon.bg }}>
                <div className="asset-icon" style={{ color: fileIcon.color }}>
                  {fileIcon.icon}
                </div>
                <div className="asset-type-badge" style={{ background: fileIcon.color }}>
                  {asset.type}
                </div>
                <div className="asset-overlay">
                  <button className="icon-btn">
                    <Download size={18} />
                  </button>
                </div>
              </div>
              <div className="asset-info">
                <div className="asset-name">{asset.name}</div>
                <div className="asset-meta">
                  <span>{asset.size}</span>
                  <span>•</span>
                  <span>v{asset.version}</span>
                </div>
                {project && (
                  <div className="asset-project">{project.name}</div>
                )}
                <div className="asset-tags">
                  {asset.tags.map((tag, idx) => (
                    <span key={idx} className="tag">
                      <Tag size={12} />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="asset-date">
                  {new Date(asset.uploadDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showUploadModal && (
        <div className="asset-modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="asset-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Upload New Asset</h2>
              <button className="modal-close" onClick={() => setShowUploadModal(false)}>
                <X size={24} />
              </button>
            </div>

            <form className="asset-form" onSubmit={(e) => {
              e.preventDefault();
              const assetToAdd = {
                id: assets.length + 1,
                name: newAsset.name,
                type: newAsset.type,
                size: newAsset.size,
                projectId: parseInt(newAsset.projectId) || null,
                uploadDate: new Date().toISOString(),
                tags: newAsset.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
                version: 1
              };
              setAssets([...assets, assetToAdd]);
              setShowUploadModal(false);
              setNewAsset({
                name: '',
                type: 'image',
                size: '',
                projectId: '',
                tags: ''
              });
            }}>
              <div className="upload-area">
                <div className="upload-icon">
                  <Upload size={48} />
                </div>
                <h3>Drag and drop files here</h3>
                <p>or click to browse your files</p>
                <input type="file" className="file-input" />
              </div>

              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="assetName">File Name *</label>
                  <input
                    id="assetName"
                    type="text"
                    placeholder="Enter file name (e.g., logo-design.png)"
                    value={newAsset.name}
                    onChange={(e) => setNewAsset({...newAsset, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="assetType">File Type *</label>
                  <select
                    id="assetType"
                    value={newAsset.type}
                    onChange={(e) => setNewAsset({...newAsset, type: e.target.value})}
                    required
                  >
                    <option value="image">Image</option>
                    <option value="video">Video</option>
                    <option value="document">Document</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="assetSize">File Size *</label>
                  <input
                    id="assetSize"
                    type="text"
                    placeholder="e.g., 2.4 MB"
                    value={newAsset.size}
                    onChange={(e) => setNewAsset({...newAsset, size: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="assetProject">Link to Project (Optional)</label>
                  <select
                    id="assetProject"
                    value={newAsset.projectId}
                    onChange={(e) => setNewAsset({...newAsset, projectId: e.target.value})}
                  >
                    <option value="">No project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="assetTags">Tags (comma-separated)</label>
                  <input
                    id="assetTags"
                    type="text"
                    placeholder="e.g., logo, branding, final"
                    value={newAsset.tags}
                    onChange={(e) => setNewAsset({...newAsset, tags: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowUploadModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  <Upload size={18} />
                  Upload Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assets;

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Search, Filter, Calendar, Users as UsersIcon, DollarSign, X, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const { projects, setProjects, tasks } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [newProject, setNewProject] = useState({
    name: '',
    client: '',
    type: 'Branding',
    status: 'To Do',
    deadline: '',
    budget: '',
    team: []
  });

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="projects-page">
      <div className="page-header">
        <div>
          <h1>Projects</h1>
          <p className="subtitle">Manage and track all your creative projects</p>
        </div>
        <button className="btn-primary" onClick={() => setShowNewProjectModal(true)}>
          <Plus size={18} />
          New Project
        </button>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <button className="filter-btn">
            <Filter size={18} />
            Filter
          </button>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-filter"
          >
            <option>All</option>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Review</option>
            <option>Approved</option>
          </select>
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-card-header">
              <div>
                <h3>{project.name}</h3>
                <p className="project-client">{project.client}</p>
              </div>
              <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
            </div>
            
            <div className="project-type-tag">{project.type}</div>
            
            <div className="project-progress-section">
              <div className="progress-header">
                <span className="progress-label">Progress</span>
                <span className="progress-percentage">{project.progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="project-meta-grid">
              <div className="meta-item">
                <Calendar size={16} />
                <div>
                  <div className="meta-label">Deadline</div>
                  <div className="meta-value">{new Date(project.deadline).toLocaleDateString()}</div>
                </div>
              </div>
              <div className="meta-item">
                <DollarSign size={16} />
                <div>
                  <div className="meta-label">Budget</div>
                  <div className="meta-value">${project.budget.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="project-team">
              <UsersIcon size={16} />
              <div className="team-avatars">
                {project.team.slice(0, 3).map((member, idx) => (
                  <div key={idx} className="team-avatar" title={member}>
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                ))}
                {project.team.length > 3 && (
                  <div className="team-avatar more">+{project.team.length - 3}</div>
                )}
              </div>
            </div>

            <button className="view-project-btn" onClick={() => setSelectedProject(project)}>View Project</button>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal project-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>
              <X size={24} />
            </button>

            <div className="project-details-header">
              <div className="project-details-title">
                <h2>{selectedProject.name}</h2>
                <p className="project-details-client">{selectedProject.client}</p>
              </div>
              <span className={`status-badge-large ${selectedProject.status.toLowerCase().replace(' ', '-')}`}>
                {selectedProject.status}
              </span>
            </div>

            <div className="project-details-content">
              <div className="project-overview">
                <div className="overview-section">
                  <h3>Project Information</h3>
                  <div className="info-grid">
                    <div className="info-card">
                      <div className="info-icon" style={{ background: '#f0f4ff', color: '#667eea' }}>
                        <Calendar size={20} />
                      </div>
                      <div className="info-content">
                        <div className="info-label">Deadline</div>
                        <div className="info-value">{new Date(selectedProject.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                      </div>
                    </div>
                    <div className="info-card">
                      <div className="info-icon" style={{ background: '#fffbeb', color: '#f59e0b' }}>
                        <DollarSign size={20} />
                      </div>
                      <div className="info-content">
                        <div className="info-label">Budget</div>
                        <div className="info-value">${selectedProject.budget.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="info-card">
                      <div className="info-icon" style={{ background: '#f0fdf4', color: '#10b981' }}>
                        <TrendingUp size={20} />
                      </div>
                      <div className="info-content">
                        <div className="info-label">Spent</div>
                        <div className="info-value">${selectedProject.spent.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="info-card">
                      <div className="info-icon" style={{ background: '#faf5ff', color: '#8b5cf6' }}>
                        <UsersIcon size={20} />
                      </div>
                      <div className="info-content">
                        <div className="info-label">Team Size</div>
                        <div className="info-value">{selectedProject.team.length} members</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="overview-section">
                  <h3>Progress</h3>
                  <div className="progress-details">
                    <div className="progress-header-large">
                      <span className="progress-label-large">Overall Completion</span>
                      <span className="progress-percentage-large">{selectedProject.progress}%</span>
                    </div>
                    <div className="progress-bar-large">
                      <div 
                        className="progress-fill-large" 
                        style={{ width: `${selectedProject.progress}%` }}
                      />
                    </div>
                    <p className="progress-status">
                      {selectedProject.progress === 100 ? 'Project completed! Great work!' :
                       selectedProject.progress >= 75 ? 'Almost there! Final touches remaining.' :
                       selectedProject.progress >= 50 ? 'Halfway done. Keep up the momentum!' :
                       selectedProject.progress >= 25 ? 'Making steady progress.' :
                       'Just getting started. Let\'s build momentum!'}
                    </p>
                  </div>
                </div>

                <div className="overview-section">
                  <h3>Budget Overview</h3>
                  <div className="budget-details">
                    <div className="budget-bar">
                      <div className="budget-segment spent" style={{ width: `${(selectedProject.spent / selectedProject.budget) * 100}%` }}>
                        <span>Spent: ${selectedProject.spent.toLocaleString()}</span>
                      </div>
                      <div className="budget-segment remaining">
                        <span>Remaining: ${(selectedProject.budget - selectedProject.spent).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="budget-stats">
                      <div className="budget-stat">
                        <Clock size={16} />
                        <span>{Math.round((selectedProject.spent / selectedProject.budget) * 100)}% of budget used</span>
                      </div>
                      <div className="budget-stat">
                        {selectedProject.spent > selectedProject.budget ? (
                          <AlertCircle size={16} style={{ color: '#ef4444' }} />
                        ) : (
                          <CheckCircle size={16} style={{ color: '#10b981' }} />
                        )}
                        <span>
                          {selectedProject.spent > selectedProject.budget ? 'Over budget' : 'Within budget'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="overview-section">
                  <h3>Team Members</h3>
                  <div className="team-members-grid">
                    {selectedProject.team.map((member, index) => (
                      <div key={index} className="team-member-card">
                        <div className="member-avatar-small">
                          {member.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="member-name">{member}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overview-section">
                  <h3>Project Type</h3>
                  <div className="type-badge">{selectedProject.type}</div>
                </div>

                {tasks.filter(t => t.projectId === selectedProject.id).length > 0 && (
                  <div className="overview-section">
                    <h3>Related Tasks</h3>
                    <div className="tasks-list">
                      {tasks.filter(t => t.projectId === selectedProject.id).map(task => (
                        <div key={task.id} className="task-item-detail">
                          <div className="task-item-info">
                            <h4>{task.title}</h4>
                            <p>Assigned to: {task.assignee}</p>
                          </div>
                          <div className="task-item-meta">
                            <span className={`status-badge ${task.status.toLowerCase().replace(' ', '-')}`}>
                              {task.status}
                            </span>
                            <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                              {task.priority}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showNewProjectModal && (
        <div className="project-modal-overlay" onClick={() => setShowNewProjectModal(false)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Project Offer</h2>
              <button className="modal-close" onClick={() => setShowNewProjectModal(false)}>
                <X size={24} />
              </button>
            </div>

            <form className="project-form" onSubmit={(e) => {
              e.preventDefault();
              const projectToAdd = {
                id: projects.length + 1,
                name: newProject.name,
                client: newProject.client,
                type: newProject.type,
                status: newProject.status,
                deadline: newProject.deadline,
                progress: 0,
                budget: parseFloat(newProject.budget),
                spent: 0,
                team: newProject.team
              };
              setProjects([...projects, projectToAdd]);
              setShowNewProjectModal(false);
              setNewProject({
                name: '',
                client: '',
                type: 'Branding',
                status: 'To Do',
                deadline: '',
                budget: '',
                team: []
              });
            }}>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="projectName">Project Name *</label>
                  <input
                    id="projectName"
                    type="text"
                    placeholder="Enter project name"
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="clientName">Client Name *</label>
                  <input
                    id="clientName"
                    type="text"
                    placeholder="Enter client name"
                    value={newProject.client}
                    onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="projectType">Project Type *</label>
                  <select
                    id="projectType"
                    value={newProject.type}
                    onChange={(e) => setNewProject({...newProject, type: e.target.value})}
                    required
                  >
                    <option value="Branding">Branding</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Video">Video</option>
                    <option value="Web">Web Design</option>
                    <option value="Photography">Photography</option>
                    <option value="Marketing">Marketing Campaign</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="projectStatus">Initial Status *</label>
                  <select
                    id="projectStatus"
                    value={newProject.status}
                    onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                    required
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Review">Review</option>
                    <option value="Approved">Approved</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="deadline">Deadline *</label>
                  <input
                    id="deadline"
                    type="date"
                    value={newProject.deadline}
                    onChange={(e) => setNewProject({...newProject, deadline: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="budget">Budget ($) *</label>
                  <input
                    id="budget"
                    type="number"
                    placeholder="Enter budget amount"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                    required
                    min="0"
                    step="100"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowNewProjectModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  <Plus size={18} />
                  Accept Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;

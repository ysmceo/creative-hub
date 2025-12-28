import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, UserPlus, X, MapPin, Briefcase, Award } from 'lucide-react';
import './Team.css';

const Team = () => {
  const { teamMembers, setTeamMembers } = useApp();
  const [selectedMember, setSelectedMember] = useState(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    role: 'Designer',
    email: '',
    location: '',
    experience: '',
    bio: '',
    skills: ''
  });

  return (
    <div className="team-page">
      <div className="page-header">
        <div>
          <h1>Team Members</h1>
          <p className="subtitle">Manage your creative team and workload</p>
        </div>
        <button className="btn-primary" onClick={() => setShowInviteModal(true)}>
          <UserPlus size={18} />
          Invite Member
        </button>
      </div>

      <div className="team-grid">
        {teamMembers.map(member => (
          <div key={member.id} className="team-card">
            <div className="team-card-avatar">{member.avatar}</div>
            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>
            
            <div className="team-contact">
              <Mail size={14} />
              <span>{member.email}</span>
            </div>

            <div className="team-workload">
              <div className="workload-header">
                <span>Current Tasks</span>
                <span className="task-count">{member.tasksCount}</span>
              </div>
              <div className="workload-bar">
                <div 
                  className="workload-fill" 
                  style={{ 
                    width: `${Math.min((member.tasksCount / 10) * 100, 100)}%`,
                    background: member.tasksCount > 7 ? '#ef4444' : member.tasksCount > 5 ? '#f59e0b' : '#10b981'
                  }}
                />
              </div>
            </div>

            <button className="view-profile-btn" onClick={() => setSelectedMember(member)}>View Profile</button>
          </div>
        ))}
      </div>

      {showInviteModal && (
        <div className="profile-modal-overlay" onClick={() => setShowInviteModal(false)}>
          <div className="profile-modal invite-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowInviteModal(false)}>
              <X size={24} />
            </button>

            <div className="modal-header-simple">
              <h2>Invite New Team Member</h2>
              <p>Add a new member to your creative team</p>
            </div>

            <form className="invite-form" onSubmit={(e) => {
              e.preventDefault();
              const memberToAdd = {
                id: teamMembers.length + 1,
                name: newMember.name,
                role: newMember.role,
                email: newMember.email,
                tasksCount: 0,
                avatar: newMember.name.split(' ').map(n => n[0]).join('').toUpperCase(),
                bio: newMember.bio || `Professional ${newMember.role.toLowerCase()} joining the creative team.`,
                skills: newMember.skills ? newMember.skills.split(',').map(s => s.trim()) : [],
                experience: newMember.experience || '0 years',
                location: newMember.location || 'Remote'
              };
              setTeamMembers([...teamMembers, memberToAdd]);
              setShowInviteModal(false);
              setNewMember({
                name: '',
                role: 'Designer',
                email: '',
                location: '',
                experience: '',
                bio: '',
                skills: ''
              });
            }}>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="memberName">Full Name *</label>
                  <input
                    id="memberName"
                    type="text"
                    placeholder="Enter full name"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="memberRole">Role *</label>
                  <select
                    id="memberRole"
                    value={newMember.role}
                    onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                    required
                  >
                    <option value="Designer">Designer</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="Creative">Creative</option>
                    <option value="Editor">Editor</option>
                    <option value="Developer">Developer</option>
                    <option value="Copywriter">Copywriter</option>
                    <option value="Art Director">Art Director</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="memberEmail">Email Address *</label>
                  <input
                    id="memberEmail"
                    type="email"
                    placeholder="email@example.com"
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="memberLocation">Location</label>
                  <input
                    id="memberLocation"
                    type="text"
                    placeholder="City, Country or Remote"
                    value={newMember.location}
                    onChange={(e) => setNewMember({...newMember, location: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="memberExperience">Years of Experience</label>
                  <input
                    id="memberExperience"
                    type="text"
                    placeholder="e.g., 5 years"
                    value={newMember.experience}
                    onChange={(e) => setNewMember({...newMember, experience: e.target.value})}
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="memberSkills">Skills (comma-separated)</label>
                  <input
                    id="memberSkills"
                    type="text"
                    placeholder="e.g., Photoshop, Illustrator, UI Design"
                    value={newMember.skills}
                    onChange={(e) => setNewMember({...newMember, skills: e.target.value})}
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="memberBio">Bio (Optional)</label>
                  <textarea
                    id="memberBio"
                    rows="3"
                    placeholder="Brief description about the team member"
                    value={newMember.bio}
                    onChange={(e) => setNewMember({...newMember, bio: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowInviteModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  <UserPlus size={18} />
                  Add Team Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedMember && (
        <div className="profile-modal-overlay" onClick={() => setSelectedMember(null)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMember(null)}>
              <X size={24} />
            </button>
            
            <div className="profile-header">
              <div className="profile-avatar-large">{selectedMember.avatar}</div>
              <div className="profile-header-info">
                <h2>{selectedMember.name}</h2>
                <p className="profile-role">{selectedMember.role}</p>
                <div className="profile-meta">
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{selectedMember.location}</span>
                  </div>
                  <div className="meta-item">
                    <Briefcase size={16} />
                    <span>{selectedMember.experience} experience</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="profile-content">
              <div className="profile-section">
                <h3>About</h3>
                <p className="profile-bio">{selectedMember.bio}</p>
              </div>

              <div className="profile-section">
                <h3>Skills & Expertise</h3>
                <div className="skills-grid">
                  {selectedMember.skills.map((skill, index) => (
                    <div key={index} className="skill-tag">
                      <Award size={14} />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h3>Contact Information</h3>
                <div className="contact-info">
                  <Mail size={16} />
                  <a href={`mailto:${selectedMember.email}`}>{selectedMember.email}</a>
                </div>
              </div>

              <div className="profile-section">
                <h3>Current Workload</h3>
                <div className="workload-details">
                  <div className="workload-stat">
                    <span className="stat-label">Active Tasks</span>
                    <span className="stat-value">{selectedMember.tasksCount}</span>
                  </div>
                  <div className="workload-bar-large">
                    <div 
                      className="workload-fill-large" 
                      style={{ 
                        width: `${Math.min((selectedMember.tasksCount / 10) * 100, 100)}%`,
                        background: selectedMember.tasksCount > 7 ? '#ef4444' : selectedMember.tasksCount > 5 ? '#f59e0b' : '#10b981'
                      }}
                    />
                  </div>
                  <p className="workload-status">
                    {selectedMember.tasksCount > 7 ? 'High workload - consider redistributing tasks' : 
                     selectedMember.tasksCount > 5 ? 'Moderate workload - performing well' : 
                     'Light workload - available for new projects'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;

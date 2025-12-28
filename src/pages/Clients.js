import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Mail, Phone, Building, X, MapPin, Calendar, DollarSign, TrendingUp, FileText } from 'lucide-react';
import './Clients.css';

const Clients = () => {
  const { projects } = useApp();
  const [selectedClient, setSelectedClient] = useState(null);
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [clients, setClients] = useState([
    { 
      id: 1, 
      name: 'TechCorp Inc.', 
      contact: 'Sarah Johnson', 
      contactTitle: 'Chief Marketing Officer',
      email: 'sarah@techcorp.com',
      phone: '+1 234 567 8900',
      projects: projects.filter(p => p.client === 'TechCorp Inc.').length,
      revenue: '$45,000',
      status: 'Active',
      industry: 'Technology',
      address: '123 Tech Street, San Francisco, CA 94105',
      website: 'www.techcorp.com',
      description: 'Leading technology company specializing in enterprise software solutions. TechCorp has been our client since 2023 and consistently delivers challenging and rewarding projects that push creative boundaries.',
      contractStart: 'Jan 2023',
      contractValue: '$150,000',
      completedProjects: 8,
      nextProject: 'Q2 2025 Product Launch'
    },
    { 
      id: 2, 
      name: 'Fashion Brand Co.', 
      contact: 'Mike Davis', 
      contactTitle: 'Creative Director',
      email: 'mike@fashionbrand.com',
      phone: '+1 234 567 8901',
      projects: projects.filter(p => p.client === 'Fashion Brand Co.').length,
      revenue: '$28,000',
      status: 'Active',
      industry: 'Fashion & Retail',
      address: '456 Style Avenue, New York, NY 10013',
      website: 'www.fashionbrand.com',
      description: 'Premium fashion retailer focused on sustainable and ethical fashion. They value innovative social media campaigns and authentic brand storytelling that resonates with their environmentally conscious audience.',
      contractStart: 'Mar 2024',
      contractValue: '$85,000',
      completedProjects: 5,
      nextProject: 'Spring Collection Campaign'
    },
    { 
      id: 3, 
      name: 'Gadget Store', 
      contact: 'Emma Wilson', 
      contactTitle: 'Marketing Manager',
      email: 'emma@gadgetstore.com',
      phone: '+1 234 567 8902',
      projects: projects.filter(p => p.client === 'Gadget Store').length,
      revenue: '$32,000',
      status: 'Active',
      industry: 'E-commerce & Electronics',
      address: '789 Commerce Blvd, Austin, TX 78701',
      website: 'www.gadgetstore.com',
      description: 'Fast-growing online electronics retailer specializing in cutting-edge gadgets and tech accessories. Known for their dynamic marketing needs and quick turnaround requirements on product launch videos.',
      contractStart: 'Jun 2024',
      contractValue: '$95,000',
      completedProjects: 6,
      nextProject: 'Holiday Season Campaign'
    },
    { 
      id: 4, 
      name: 'EcoLife Foods', 
      contact: 'David Thompson', 
      contactTitle: 'Brand Director',
      email: 'david@ecolifefoods.com',
      phone: '+1 234 567 8903',
      projects: 4,
      revenue: '$52,000',
      status: 'Active',
      industry: 'Food & Beverage',
      address: '321 Green Valley Rd, Portland, OR 97201',
      website: 'www.ecolifefoods.com',
      description: 'Organic food brand committed to sustainability and healthy living. Focuses on authentic storytelling and community engagement. Values creative partnerships that align with their mission of making healthy food accessible.',
      contractStart: 'Sep 2023',
      contractValue: '$180,000',
      completedProjects: 12,
      nextProject: 'New Product Line Launch'
    },
    { 
      id: 5, 
      name: 'Zenith Fitness', 
      contact: 'Rachel Kim', 
      contactTitle: 'Head of Marketing',
      email: 'rachel@zenithfitness.com',
      phone: '+1 234 567 8904',
      projects: 3,
      revenue: '$38,000',
      status: 'Active',
      industry: 'Health & Wellness',
      address: '555 Wellness Ave, Miami, FL 33139',
      website: 'www.zenithfitness.com',
      description: 'Premium fitness center chain focused on holistic wellness and community building. Known for their engaging social media presence and member success stories. Seeking consistent content creation for multi-channel campaigns.',
      contractStart: 'Feb 2024',
      contractValue: '$125,000',
      completedProjects: 9,
      nextProject: 'Summer Membership Drive'
    },
    { 
      id: 6, 
      name: 'Lunar Real Estate', 
      contact: 'James Peterson', 
      contactTitle: 'CEO',
      email: 'james@lunarrealestate.com',
      phone: '+1 234 567 8905',
      projects: 2,
      revenue: '$65,000',
      status: 'Active',
      industry: 'Real Estate',
      address: '888 Skyline Dr, Seattle, WA 98101',
      website: 'www.lunarrealestate.com',
      description: 'Luxury real estate firm specializing in high-end properties. Requires sophisticated marketing materials including property videos, virtual tours, and premium branding collateral. Values attention to detail and luxury aesthetics.',
      contractStart: 'Apr 2024',
      contractValue: '$220,000',
      completedProjects: 7,
      nextProject: 'Downtown Towers Campaign'
    },
    { 
      id: 7, 
      name: 'Artisan Coffee Co.', 
      contact: 'Sofia Rodriguez', 
      contactTitle: 'Marketing Lead',
      email: 'sofia@artisancoffee.com',
      phone: '+1 234 567 8906',
      projects: 5,
      revenue: '$29,000',
      status: 'Active',
      industry: 'Food & Beverage',
      address: '123 Roast Street, Denver, CO 80202',
      website: 'www.artisancoffee.com',
      description: 'Specialty coffee roaster with a passion for quality and craftsmanship. Focuses on storytelling around coffee origins and brewing techniques. Looking for creative content that educates and engages their coffee enthusiast community.',
      contractStart: 'Nov 2024',
      contractValue: '$75,000',
      completedProjects: 4,
      nextProject: 'Winter Blend Campaign'
    },
    { 
      id: 8, 
      name: 'NovaTech Solutions', 
      contact: 'Marcus Chen', 
      contactTitle: 'VP of Marketing',
      email: 'marcus@novatech.com',
      phone: '+1 234 567 8907',
      projects: 6,
      revenue: '$78,000',
      status: 'Active',
      industry: 'Technology',
      address: '456 Innovation Park, Boston, MA 02108',
      website: 'www.novatech.com',
      description: 'Enterprise software company providing cutting-edge SaaS solutions. Needs regular content for thought leadership, product demos, and conference presentations. Values data-driven creative approaches and professional execution.',
      contractStart: 'Jan 2024',
      contractValue: '$285,000',
      completedProjects: 15,
      nextProject: 'Q1 Product Roadmap Video'
    }
  ]);

  const [newClient, setNewClient] = useState({
    name: '',
    contact: '',
    contactTitle: '',
    email: '',
    phone: '',
    industry: '',
    address: '',
    website: '',
    description: '',
    contractStart: new Date().toISOString().split('T')[0],
    contractValue: '',
    status: 'Active'
  });

  return (
    <div className="clients-page">
      <div className="page-header">
        <div>
          <h1>Clients</h1>
          <p className="subtitle">Manage client relationships and projects</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddClientModal(true)}>
          <Plus size={18} />
          Add Client
        </button>
      </div>

      <div className="clients-grid">
        {clients.map(client => (
          <div key={client.id} className="client-card">
            <div className="client-header">
              <div className="client-avatar">
                <Building size={24} />
              </div>
              <span className="status-badge active">{client.status}</span>
            </div>
            
            <div className="client-info">
              <h3>{client.name}</h3>
              <p className="client-contact">{client.contact}</p>
            </div>

            <div className="client-details">
              <div className="detail-item">
                <Mail size={16} />
                <span>{client.email}</span>
              </div>
              <div className="detail-item">
                <Phone size={16} />
                <span>{client.phone}</span>
              </div>
            </div>

            <div className="client-stats">
              <div className="stat-item">
                <div className="stat-value">{client.projects}</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-value">{client.revenue}</div>
                <div className="stat-label">Revenue</div>
              </div>
            </div>

            <button className="view-client-btn" onClick={() => setSelectedClient(client)}>View Details</button>
          </div>
        ))}
      </div>

      {showAddClientModal && (
        <div className="client-modal-overlay" onClick={() => setShowAddClientModal(false)}>
          <div className="client-modal add-client-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAddClientModal(false)}>
              <X size={24} />
            </button>

            <div className="add-client-header">
              <div className="add-client-icon">
                <Building size={40} />
              </div>
              <h2>Add New Client</h2>
              <p>Enter client information and start building your relationship</p>
            </div>

            <form className="add-client-form" onSubmit={(e) => {
              e.preventDefault();
              const clientToAdd = {
                id: Math.max(...clients.map(c => c.id), 0) + 1,
                name: newClient.name,
                contact: newClient.contact,
                contactTitle: newClient.contactTitle,
                email: newClient.email,
                phone: newClient.phone,
                projects: 0,
                revenue: '$0',
                status: newClient.status,
                industry: newClient.industry,
                address: newClient.address,
                website: newClient.website,
                description: newClient.description,
                contractStart: new Date(newClient.contractStart).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                contractValue: `$${parseFloat(newClient.contractValue).toLocaleString()}`,
                completedProjects: 0,
                nextProject: 'To be determined'
              };
              setClients([...clients, clientToAdd]);
              setShowAddClientModal(false);
              setNewClient({
                name: '',
                contact: '',
                contactTitle: '',
                email: '',
                phone: '',
                industry: '',
                address: '',
                website: '',
                description: '',
                contractStart: new Date().toISOString().split('T')[0],
                contractValue: '',
                status: 'Active'
              });
            }}>
              <div className="form-section">
                <h3>Company Information</h3>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label htmlFor="clientName">Company Name *</label>
                    <input
                      id="clientName"
                      type="text"
                      placeholder="Enter company name"
                      value={newClient.name}
                      onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="clientIndustry">Industry *</label>
                    <input
                      id="clientIndustry"
                      type="text"
                      placeholder="e.g., Technology, Fashion, E-commerce"
                      value={newClient.industry}
                      onChange={(e) => setNewClient({...newClient, industry: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="clientStatus">Status *</label>
                    <select
                      id="clientStatus"
                      value={newClient.status}
                      onChange={(e) => setNewClient({...newClient, status: e.target.value})}
                      required
                    >
                      <option value="Active">Active</option>
                      <option value="Potential">Potential</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="clientWebsite">Website</label>
                    <input
                      id="clientWebsite"
                      type="text"
                      placeholder="www.example.com"
                      value={newClient.website}
                      onChange={(e) => setNewClient({...newClient, website: e.target.value})}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="clientAddress">Address</label>
                    <input
                      id="clientAddress"
                      type="text"
                      placeholder="Street, City, State, ZIP"
                      value={newClient.address}
                      onChange={(e) => setNewClient({...newClient, address: e.target.value})}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="clientDescription">Description</label>
                    <textarea
                      id="clientDescription"
                      rows="3"
                      placeholder="Brief description about the client and their business"
                      value={newClient.description}
                      onChange={(e) => setNewClient({...newClient, description: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Contact Person</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="contactName">Full Name *</label>
                    <input
                      id="contactName"
                      type="text"
                      placeholder="Contact person name"
                      value={newClient.contact}
                      onChange={(e) => setNewClient({...newClient, contact: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactTitle">Job Title *</label>
                    <input
                      id="contactTitle"
                      type="text"
                      placeholder="e.g., Marketing Director"
                      value={newClient.contactTitle}
                      onChange={(e) => setNewClient({...newClient, contactTitle: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactEmail">Email *</label>
                    <input
                      id="contactEmail"
                      type="email"
                      placeholder="contact@company.com"
                      value={newClient.email}
                      onChange={(e) => setNewClient({...newClient, email: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactPhone">Phone *</label>
                    <input
                      id="contactPhone"
                      type="tel"
                      placeholder="+1 234 567 8900"
                      value={newClient.phone}
                      onChange={(e) => setNewClient({...newClient, phone: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Contract Details</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="contractStart">Start Date *</label>
                    <input
                      id="contractStart"
                      type="date"
                      value={newClient.contractStart}
                      onChange={(e) => setNewClient({...newClient, contractStart: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contractValue">Contract Value ($) *</label>
                    <input
                      id="contractValue"
                      type="number"
                      placeholder="Enter contract value"
                      value={newClient.contractValue}
                      onChange={(e) => setNewClient({...newClient, contractValue: e.target.value})}
                      required
                      min="0"
                      step="1000"
                    />
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowAddClientModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  <Plus size={18} />
                  Add Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedClient && (
        <div className="client-modal-overlay" onClick={() => setSelectedClient(null)}>
          <div className="client-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedClient(null)}>
              <X size={24} />
            </button>
            
            <div className="client-modal-header">
              <div className="client-icon-large">
                <Building size={40} />
              </div>
              <div className="client-header-info">
                <h2>{selectedClient.name}</h2>
                <p className="client-industry">{selectedClient.industry}</p>
                <span className="status-badge-large active">{selectedClient.status}</span>
              </div>
            </div>

            <div className="client-modal-content">
              <div className="client-section">
                <h3>About</h3>
                <p className="client-description">{selectedClient.description}</p>
              </div>

              <div className="client-section">
                <h3>Contact Person</h3>
                <div className="contact-person-card">
                  <div className="contact-person-info">
                    <h4>{selectedClient.contact}</h4>
                    <p className="contact-title">{selectedClient.contactTitle}</p>
                  </div>
                  <div className="contact-details-grid">
                    <div className="contact-detail">
                      <Mail size={16} />
                      <a href={`mailto:${selectedClient.email}`}>{selectedClient.email}</a>
                    </div>
                    <div className="contact-detail">
                      <Phone size={16} />
                      <a href={`tel:${selectedClient.phone}`}>{selectedClient.phone}</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="client-section">
                <h3>Company Information</h3>
                <div className="company-info-grid">
                  <div className="info-item">
                    <MapPin size={18} />
                    <div>
                      <div className="info-label">Address</div>
                      <div className="info-value">{selectedClient.address}</div>
                    </div>
                  </div>
                  <div className="info-item">
                    <Building size={18} />
                    <div>
                      <div className="info-label">Website</div>
                      <div className="info-value">
                        <a href={`https://${selectedClient.website}`} target="_blank" rel="noopener noreferrer">
                          {selectedClient.website}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="client-section">
                <h3>Business Metrics</h3>
                <div className="metrics-grid">
                  <div className="metric-card">
                    <div className="metric-icon" style={{ background: '#f0f4ff', color: '#667eea' }}>
                      <FileText size={20} />
                    </div>
                    <div className="metric-info">
                      <div className="metric-value">{selectedClient.projects}</div>
                      <div className="metric-label">Active Projects</div>
                    </div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-icon" style={{ background: '#f0fdf4', color: '#10b981' }}>
                      <DollarSign size={20} />
                    </div>
                    <div className="metric-info">
                      <div className="metric-value">{selectedClient.revenue}</div>
                      <div className="metric-label">Current Revenue</div>
                    </div>
                  </div>
                  <div className="metric-card">
                    <div className="metric-icon" style={{ background: '#fffbeb', color: '#f59e0b' }}>
                      <TrendingUp size={20} />
                    </div>
                    <div className="metric-info">
                      <div className="metric-value">{selectedClient.completedProjects}</div>
                      <div className="metric-label">Completed Projects</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="client-section">
                <h3>Contract Details</h3>
                <div className="contract-details">
                  <div className="contract-item">
                    <Calendar size={16} />
                    <div>
                      <span className="contract-label">Start Date:</span>
                      <span className="contract-value">{selectedClient.contractStart}</span>
                    </div>
                  </div>
                  <div className="contract-item">
                    <DollarSign size={16} />
                    <div>
                      <span className="contract-label">Total Contract Value:</span>
                      <span className="contract-value">{selectedClient.contractValue}</span>
                    </div>
                  </div>
                  <div className="contract-item">
                    <TrendingUp size={16} />
                    <div>
                      <span className="contract-label">Next Project:</span>
                      <span className="contract-value">{selectedClient.nextProject}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="client-section">
                <h3>Recent Projects</h3>
                <div className="recent-projects-list">
                  {projects.filter(p => p.client === selectedClient.name).map(project => (
                    <div key={project.id} className="project-item-modal">
                      <div className="project-item-info">
                        <h4>{project.name}</h4>
                        <p>{project.type}</p>
                      </div>
                      <div className="project-item-status">
                        <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                          {project.status}
                        </span>
                        <span className="progress-text">{project.progress}%</span>
                      </div>
                    </div>
                  ))}
                  {projects.filter(p => p.client === selectedClient.name).length === 0 && (
                    <p className="no-projects">No active projects at the moment</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { Save, User, Lock, Bell, Palette, Globe, Shield, Mail, X, Check, Copy, Smartphone, Plus, Trash2, Settings as SettingsIcon } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const { currentUser, setCurrentUser, websiteSettings, setWebsiteSettings } = useApp();
  const { isDarkMode, toggleTheme } = useTheme();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [setupStep, setSetupStep] = useState(0);
  const [emailForVerification, setEmailForVerification] = useState('');
  const [emailVerificationCode, setEmailVerificationCode] = useState('');
  const [emailCodeSent, setEmailCodeSent] = useState(false);
  const secretKey = 'JBSWY3DPEHPK3PXP'; // Mock secret key
  
  // Save state tracking
  const [saveStates, setSaveStates] = useState({
    profile: false,
    notifications: false,
    appearance: false,
    website: false
  });
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const [profileData, setProfileData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
    phone: '',
    company: 'CreativeHub',
    bio: ''
  });

  // Website settings handler
  const handleWebsiteSettingChange = (field, value) => {
    setWebsiteSettings({
      ...websiteSettings,
      [field]: value
    });
  };

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    projectUpdates: true,
    taskAssignments: true,
    clientMessages: false,
    weeklyReports: true
  });

  const [appearance, setAppearance] = useState({
    darkMode: isDarkMode,
    compactView: false,
    showAvatars: true
  });

  // Custom fields management
  const [customProfileFields, setCustomProfileFields] = useState(currentUser.customFields || []);
  const [customNotifications, setCustomNotifications] = useState([]);
  const [customAppearance, setCustomAppearance] = useState([]);
  
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState('text');
  const [showAddField, setShowAddField] = useState({
    profile: false,
    notifications: false,
    appearance: false
  });

  // Add custom field
  const addCustomField = (section) => {
    if (!newFieldName.trim()) return;
    
    const newField = {
      id: Date.now(),
      name: newFieldName,
      type: newFieldType,
      value: newFieldType === 'checkbox' ? false : ''
    };

    if (section === 'profile') {
      const updated = [...customProfileFields, newField];
      setCustomProfileFields(updated);
      // Save to context immediately
      setCurrentUser({
        ...currentUser,
        customFields: updated
      });
    } else if (section === 'notifications') {
      setCustomNotifications([...customNotifications, newField]);
    } else if (section === 'appearance') {
      setCustomAppearance([...customAppearance, newField]);
    }

    setNewFieldName('');
    setNewFieldType('text');
    setShowAddField({ ...showAddField, [section]: false });
    showSuccessToast(`✓ Custom field "${newField.name}" added!`, section);
  };

  // Remove custom field
  const removeCustomField = (section, fieldId) => {
    if (section === 'profile') {
      const updated = customProfileFields.filter(f => f.id !== fieldId);
      setCustomProfileFields(updated);
      // Save to context immediately
      setCurrentUser({
        ...currentUser,
        customFields: updated
      });
    } else if (section === 'notifications') {
      setCustomNotifications(customNotifications.filter(f => f.id !== fieldId));
    } else if (section === 'appearance') {
      setCustomAppearance(customAppearance.filter(f => f.id !== fieldId));
    }
    showSuccessToast('✓ Custom field removed!', section);
  };

  // Update custom field value
  const updateCustomFieldValue = (section, fieldId, value) => {
    if (section === 'profile') {
      const updated = customProfileFields.map(f => 
        f.id === fieldId ? { ...f, value } : f
      );
      setCustomProfileFields(updated);
      // Save to context immediately
      setCurrentUser({
        ...currentUser,
        customFields: updated
      });
    } else if (section === 'notifications') {
      setCustomNotifications(customNotifications.map(f => 
        f.id === fieldId ? { ...f, value } : f
      ));
    } else if (section === 'appearance') {
      setCustomAppearance(customAppearance.map(f => 
        f.id === fieldId ? { ...f, value } : f
      ));
    }
  };

  // Show toast notification
  const showSuccessToast = (message, section) => {
    setToastMessage(message);
    setShowToast(true);
    setSaveStates({ ...saveStates, [section]: true });
    
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
    
    setTimeout(() => {
      setSaveStates({ ...saveStates, [section]: false });
    }, 2000);
  };

  // Auto-save profile changes
  const handleProfileChange = (field, value) => {
    const updatedProfile = { ...profileData, [field]: value };
    setProfileData(updatedProfile);
    
    // Update context immediately for all profile fields
    setCurrentUser({
      ...currentUser,
      [field]: value
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    // Save custom fields to context
    setCurrentUser({
      ...currentUser,
      ...profileData,
      customFields: customProfileFields
    });
    showSuccessToast('✓ Profile saved successfully!', 'profile');
  };

  // Auto-save notification changes
  const handleNotificationChange = (field, value) => {
    setNotifications({
      ...notifications,
      [field]: value
    });
    // Changes are automatically saved
  };

  const handleSaveNotifications = (e) => {
    e.preventDefault();
    showSuccessToast('✓ Notification preferences saved!', 'notifications');
  };

  // Auto-apply appearance changes
  const handleAppearanceChange = (field, value) => {
    setAppearance({
      ...appearance,
      [field]: value
    });
    
    // Apply dark mode immediately
    if (field === 'darkMode' && value !== isDarkMode) {
      toggleTheme();
    }
  };

  const handleSaveAppearance = (e) => {
    e.preventDefault();
    showSuccessToast('✓ Appearance settings applied!', 'appearance');
  };

  const handleSaveWebsite = (e) => {
    e.preventDefault();
    showSuccessToast('✓ Website settings updated!', 'website');
  };

  const handleEnable2FA = () => {
    setShow2FAModal(true);
    setSetupStep(0);
    setVerificationCode('');
    setEmailForVerification(currentUser.email);
    setEmailCodeSent(false);
    setEmailVerificationCode('');
  };

  const handleSendEmailCode = () => {
    if (!emailForVerification) {
      alert('Please enter an email address.');
      return;
    }
    // Mock sending email verification code
    setEmailCodeSent(true);
    alert(`Verification code sent to ${emailForVerification}`);
  };

  const handleVerifyEmail = () => {
    if (emailVerificationCode === '999888') {
      setSetupStep(1);
      setEmailCodeSent(false);
    } else {
      alert('Invalid verification code. Please try again. (Use: 999888)');
    }
  };

  const handleVerify2FA = () => {
    if (verificationCode === '123456') {
      setTwoFactorEnabled(true);
      setShow2FAModal(false);
      alert('Two-Factor Authentication enabled successfully!');
    } else {
      alert('Invalid verification code. Please try again.');
    }
  };

  const handleDisable2FA = () => {
    if (window.confirm('Are you sure you want to disable Two-Factor Authentication?')) {
      setTwoFactorEnabled(false);
      alert('Two-Factor Authentication has been disabled.');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(secretKey);
    alert('Secret key copied to clipboard!');
  };


  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'website', label: 'Website Settings', icon: SettingsIcon }
  ];

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p className="subtitle">Manage your account and preferences</p>
        </div>
      </div>

      <div className="settings-container">
        <div className="settings-sidebar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="settings-content">
          {activeTab === 'profile' && (
            <div className="settings-section">
              <h2>Profile Information</h2>
              <p className="section-description">Update your personal details and information</p>

              <form onSubmit={handleSaveProfile}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      value={profileData.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="role">Role</label>
                    <input
                      id="role"
                      type="text"
                      value={profileData.role}
                      onChange={(e) => handleProfileChange('role', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+1 234 567 8900"
                      value={profileData.phone}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      type="text"
                      value={profileData.company}
                      onChange={(e) => handleProfileChange('company', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      id="bio"
                      rows="4"
                      placeholder="Tell us about yourself..."
                      value={profileData.bio}
                      onChange={(e) => handleProfileChange('bio', e.target.value)}
                    />
                  </div>

                  {/* Custom Profile Fields */}
                  {customProfileFields.map((field) => (
                    <div key={field.id} className="form-group full-width custom-field">
                      <div className="custom-field-header">
                        <label htmlFor={`custom-${field.id}`}>{field.name}</label>
                        <button 
                          type="button"
                          className="remove-field-btn"
                          onClick={() => removeCustomField('profile', field.id)}
                          title="Remove field"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {field.type === 'checkbox' ? (
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={(e) => updateCustomFieldValue('profile', field.id, e.target.checked)}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      ) : (
                        <input
                          id={`custom-${field.id}`}
                          type={field.type}
                          value={field.value}
                          onChange={(e) => updateCustomFieldValue('profile', field.id, e.target.value)}
                        />
                      )}
                    </div>
                  ))}

                  {/* Add Custom Field Button */}
                  {!showAddField.profile ? (
                    <div className="form-group full-width">
                      <button 
                        type="button"
                        className="add-field-btn"
                        onClick={() => setShowAddField({ ...showAddField, profile: true })}
                      >
                        <Plus size={16} />
                        Add Custom Field
                      </button>
                    </div>
                  ) : (
                    <div className="add-field-form">
                      <input
                        type="text"
                        placeholder="Field name (e.g., Twitter, LinkedIn)"
                        value={newFieldName}
                        onChange={(e) => setNewFieldName(e.target.value)}
                      />
                      <select value={newFieldType} onChange={(e) => setNewFieldType(e.target.value)}>
                        <option value="text">Text</option>
                        <option value="email">Email</option>
                        <option value="tel">Phone</option>
                        <option value="url">URL</option>
                        <option value="checkbox">Toggle</option>
                      </select>
                      <div className="add-field-actions">
                        <button type="button" onClick={() => addCustomField('profile')} className="btn-primary">
                          <Check size={16} /> Add
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            setShowAddField({ ...showAddField, profile: false });
                            setNewFieldName('');
                          }}
                          className="btn-secondary"
                        >
                          <X size={16} /> Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button type="submit" className={`btn-save ${saveStates.profile ? 'saved' : ''}`}>
                  {saveStates.profile ? <Check size={18} /> : <Save size={18} />}
                  {saveStates.profile ? 'Saved!' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>Security Settings</h2>
              <p className="section-description">Manage your password and security preferences</p>

              <form onSubmit={(e) => { e.preventDefault(); alert('Password updated!'); }}>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label htmlFor="currentPassword">Current Password</label>
                    <input
                      id="currentPassword"
                      type="password"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="newPassword">New Password</label>
                    <input
                      id="newPassword"
                      type="password"
                      placeholder="Enter new password"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-save">
                  <Shield size={18} />
                  Update Password
                </button>
              </form>

              <div className="security-options">
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security to your account</p>
                {twoFactorEnabled ? (
                  <div className="twofa-enabled">
                    <div className="twofa-status">
                      <Check size={20} style={{ color: '#10b981' }} />
                      <span>2FA is currently enabled</span>
                    </div>
                    <button className="btn-secondary btn-danger" onClick={handleDisable2FA}>Disable 2FA</button>
                  </div>
                ) : (
                  <button className="btn-secondary" onClick={handleEnable2FA}>Enable 2FA</button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              <p className="section-description">Choose what notifications you want to receive</p>

              <form onSubmit={handleSaveNotifications}>
                <div className="notification-settings">
                  <div className="notification-item">
                    <div className="notification-info">
                      <Mail size={20} />
                      <div>
                        <h4>Email Notifications</h4>
                        <p>Receive email updates about your activity</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifications.emailNotifications}
                        onChange={(e) => handleNotificationChange('emailNotifications', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div className="notification-info">
                      <Bell size={20} />
                      <div>
                        <h4>Project Updates</h4>
                        <p>Get notified when projects are updated</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifications.projectUpdates}
                        onChange={(e) => handleNotificationChange('projectUpdates', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div className="notification-info">
                      <User size={20} />
                      <div>
                        <h4>Task Assignments</h4>
                        <p>Notification when you are assigned a task</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifications.taskAssignments}
                        onChange={(e) => handleNotificationChange('taskAssignments', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div className="notification-info">
                      <Globe size={20} />
                      <div>
                        <h4>Client Messages</h4>
                        <p>Alerts for new client communications</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifications.clientMessages}
                        onChange={(e) => handleNotificationChange('clientMessages', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="notification-item">
                    <div className="notification-info">
                      <Bell size={20} />
                      <div>
                        <h4>Weekly Reports</h4>
                        <p>Receive weekly summary of your work</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifications.weeklyReports}
                        onChange={(e) => handleNotificationChange('weeklyReports', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  {/* Custom Notification Fields */}
                  {customNotifications.map((field) => (
                    <div key={field.id} className="notification-item custom-notification">
                      <div className="notification-info">
                        <Bell size={20} />
                        <div>
                          <h4>{field.name}</h4>
                          <button 
                            type="button"
                            className="remove-field-btn-inline"
                            onClick={() => removeCustomField('notifications', field.id)}
                            title="Remove notification"
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => updateCustomFieldValue('notifications', field.id, e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  ))}

                  {/* Add Custom Notification */}
                  {!showAddField.notifications ? (
                    <button 
                      type="button"
                      className="add-field-btn"
                      onClick={() => setShowAddField({ ...showAddField, notifications: true })}
                    >
                      <Plus size={16} />
                      Add Custom Notification
                    </button>
                  ) : (
                    <div className="add-field-form">
                      <input
                        type="text"
                        placeholder="Notification name (e.g., Team Updates, Budget Alerts)"
                        value={newFieldName}
                        onChange={(e) => setNewFieldName(e.target.value)}
                      />
                      <div className="add-field-actions">
                        <button 
                          type="button" 
                          onClick={() => {
                            setNewFieldType('checkbox');
                            addCustomField('notifications');
                          }} 
                          className="btn-primary"
                        >
                          <Check size={16} /> Add
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            setShowAddField({ ...showAddField, notifications: false });
                            setNewFieldName('');
                          }}
                          className="btn-secondary"
                        >
                          <X size={16} /> Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button type="submit" className={`btn-save ${saveStates.notifications ? 'saved' : ''}`}>
                  {saveStates.notifications ? <Check size={18} /> : <Save size={18} />}
                  {saveStates.notifications ? 'Saved!' : 'Save Preferences'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="settings-section">
              <h2>Appearance Settings</h2>
              <p className="section-description">Customize how CreativeHub looks for you</p>

              <form onSubmit={handleSaveAppearance}>
                <div className="appearance-settings">
                  <div className="appearance-item">
                    <div className="appearance-info">
                      <Palette size={20} />
                      <div>
                        <h4>Dark Mode</h4>
                        <p>Use dark theme across the application</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={appearance.darkMode}
                        onChange={(e) => handleAppearanceChange('darkMode', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="appearance-item">
                    <div className="appearance-info">
                      <Globe size={20} />
                      <div>
                        <h4>Compact View</h4>
                        <p>Display more content in less space</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={appearance.compactView}
                        onChange={(e) => handleAppearanceChange('compactView', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="appearance-item">
                    <div className="appearance-info">
                      <User size={20} />
                      <div>
                        <h4>Show Avatars</h4>
                        <p>Display user avatars throughout the app</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={appearance.showAvatars}
                        onChange={(e) => handleAppearanceChange('showAvatars', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  {/* Custom Appearance Fields */}
                  {customAppearance.map((field) => (
                    <div key={field.id} className="appearance-item custom-appearance">
                      <div className="appearance-info">
                        <Palette size={20} />
                        <div>
                          <h4>{field.name}</h4>
                          <button 
                            type="button"
                            className="remove-field-btn-inline"
                            onClick={() => removeCustomField('appearance', field.id)}
                            title="Remove setting"
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => updateCustomFieldValue('appearance', field.id, e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  ))}

                  {/* Add Custom Appearance Setting */}
                  {!showAddField.appearance ? (
                    <button 
                      type="button"
                      className="add-field-btn"
                      onClick={() => setShowAddField({ ...showAddField, appearance: true })}
                    >
                      <Plus size={16} />
                      Add Custom Setting
                    </button>
                  ) : (
                    <div className="add-field-form">
                      <input
                        type="text"
                        placeholder="Setting name (e.g., Animations, Sound Effects)"
                        value={newFieldName}
                        onChange={(e) => setNewFieldName(e.target.value)}
                      />
                      <div className="add-field-actions">
                        <button 
                          type="button" 
                          onClick={() => {
                            setNewFieldType('checkbox');
                            addCustomField('appearance');
                          }} 
                          className="btn-primary"
                        >
                          <Check size={16} /> Add
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            setShowAddField({ ...showAddField, appearance: false });
                            setNewFieldName('');
                          }}
                          className="btn-secondary"
                        >
                          <X size={16} /> Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button type="submit" className={`btn-save ${saveStates.appearance ? 'saved' : ''}`}>
                  {saveStates.appearance ? <Check size={18} /> : <Save size={18} />}
                  {saveStates.appearance ? 'Applied!' : 'Apply Settings'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'website' && (
            <div className="settings-section">
              <h2>Website Settings</h2>
              <p className="section-description">Configure global website settings that affect the entire site</p>

              <form onSubmit={handleSaveWebsite}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="siteName">Site Name</label>
                    <input
                      id="siteName"
                      type="text"
                      value={websiteSettings.siteName}
                      onChange={(e) => handleWebsiteSettingChange('siteName', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="tagline">Tagline</label>
                    <input
                      id="tagline"
                      type="text"
                      value={websiteSettings.tagline}
                      onChange={(e) => handleWebsiteSettingChange('tagline', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactEmail">Contact Email</label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={websiteSettings.contactEmail}
                      onChange={(e) => handleWebsiteSettingChange('contactEmail', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactPhone">Contact Phone</label>
                    <input
                      id="contactPhone"
                      type="tel"
                      value={websiteSettings.contactPhone}
                      onChange={(e) => handleWebsiteSettingChange('contactPhone', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="address">Address</label>
                    <input
                      id="address"
                      type="text"
                      value={websiteSettings.address}
                      onChange={(e) => handleWebsiteSettingChange('address', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="heroTitle">Hero Title</label>
                    <input
                      id="heroTitle"
                      type="text"
                      value={websiteSettings.heroTitle}
                      onChange={(e) => handleWebsiteSettingChange('heroTitle', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="heroSubtitle">Hero Subtitle</label>
                    <input
                      id="heroSubtitle"
                      type="text"
                      value={websiteSettings.heroSubtitle}
                      onChange={(e) => handleWebsiteSettingChange('heroSubtitle', e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="companyDescription">Company Description</label>
                    <textarea
                      id="companyDescription"
                      rows="3"
                      value={websiteSettings.companyDescription}
                      onChange={(e) => handleWebsiteSettingChange('companyDescription', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="primaryColor">Primary Color</label>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <input
                        id="primaryColor"
                        type="color"
                        value={websiteSettings.primaryColor}
                        onChange={(e) => handleWebsiteSettingChange('primaryColor', e.target.value)}
                        style={{ width: '60px', height: '40px', border: '1px solid #d1d5db', borderRadius: '6px' }}
                      />
                      <input
                        type="text"
                        value={websiteSettings.primaryColor}
                        onChange={(e) => handleWebsiteSettingChange('primaryColor', e.target.value)}
                        style={{ flex: 1 }}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="secondaryColor">Secondary Color</label>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <input
                        id="secondaryColor"
                        type="color"
                        value={websiteSettings.secondaryColor}
                        onChange={(e) => handleWebsiteSettingChange('secondaryColor', e.target.value)}
                        style={{ width: '60px', height: '40px', border: '1px solid #d1d5db', borderRadius: '6px' }}
                      />
                      <input
                        type="text"
                        value={websiteSettings.secondaryColor}
                        onChange={(e) => handleWebsiteSettingChange('secondaryColor', e.target.value)}
                        style={{ flex: 1 }}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="facebook">Facebook URL</label>
                    <input
                      id="facebook"
                      type="url"
                      placeholder="https://facebook.com/yourpage"
                      value={websiteSettings.facebook}
                      onChange={(e) => handleWebsiteSettingChange('facebook', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="twitter">Twitter URL</label>
                    <input
                      id="twitter"
                      type="url"
                      placeholder="https://twitter.com/yourhandle"
                      value={websiteSettings.twitter}
                      onChange={(e) => handleWebsiteSettingChange('twitter', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="instagram">Instagram URL</label>
                    <input
                      id="instagram"
                      type="url"
                      placeholder="https://instagram.com/yourhandle"
                      value={websiteSettings.instagram}
                      onChange={(e) => handleWebsiteSettingChange('instagram', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="linkedin">LinkedIn URL</label>
                    <input
                      id="linkedin"
                      type="url"
                      placeholder="https://linkedin.com/company/yourcompany"
                      value={websiteSettings.linkedin}
                      onChange={(e) => handleWebsiteSettingChange('linkedin', e.target.value)}
                    />
                  </div>
                </div>

                {/* Additional Contact Numbers Section */}
                <div className="settings-subsection">
                  <h3>Additional Contact Numbers</h3>
                  <p className="subsection-description">Add multiple contact numbers for different departments or purposes</p>
                  
                  {websiteSettings.additionalNumbers && websiteSettings.additionalNumbers.map((num, index) => (
                    <div key={index} className="number-item">
                      <div className="number-fields">
                        <input
                          type="text"
                          placeholder="Label (e.g., Support, Sales)"
                          value={num.label}
                          onChange={(e) => {
                            const updated = [...websiteSettings.additionalNumbers];
                            updated[index].label = e.target.value;
                            handleWebsiteSettingChange('additionalNumbers', updated);
                          }}
                        />
                        <input
                          type="tel"
                          placeholder="Phone number"
                          value={num.number}
                          onChange={(e) => {
                            const updated = [...websiteSettings.additionalNumbers];
                            updated[index].number = e.target.value;
                            handleWebsiteSettingChange('additionalNumbers', updated);
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        className="remove-number-btn"
                        onClick={() => {
                          const updated = websiteSettings.additionalNumbers.filter((_, i) => i !== index);
                          handleWebsiteSettingChange('additionalNumbers', updated);
                          showSuccessToast('✓ Number removed!', 'website');
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    className="add-field-btn"
                    onClick={() => {
                      const updated = [...(websiteSettings.additionalNumbers || []), { label: '', number: '' }];
                      handleWebsiteSettingChange('additionalNumbers', updated);
                      showSuccessToast('✓ Number field added!', 'website');
                    }}
                  >
                    <Plus size={16} />
                    Add Contact Number
                  </button>
                </div>

                {/* Feature Toggles Section */}
                <div className="settings-subsection">
                  <h3>Feature Toggles</h3>
                  <p className="subsection-description">Enable or disable website features</p>
                  
                  <div className="feature-toggles">
                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Blog Section</h4>
                        <p>Show blog and articles section</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.enableBlog || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            enableBlog: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Live Chat</h4>
                        <p>Enable live chat support widget</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.enableChat || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            enableChat: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Newsletter Signup</h4>
                        <p>Show newsletter subscription form</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.enableNewsletter || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            enableNewsletter: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Testimonials</h4>
                        <p>Display client testimonials section</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.enableTestimonials || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            enableTestimonials: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Case Studies</h4>
                        <p>Show portfolio and case studies</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.enableCaseStudies || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            enableCaseStudies: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Pricing Table</h4>
                        <p>Display pricing and packages</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.showPricing || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            showPricing: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Statistics Counter</h4>
                        <p>Show company statistics and achievements</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.showStats || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            showStats: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item">
                      <div className="feature-info">
                        <h4>Online Booking</h4>
                        <p>Enable appointment booking system</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.enableBooking || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            enableBooking: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="feature-item feature-critical">
                      <div className="feature-info">
                        <h4>🔧 Maintenance Mode</h4>
                        <p>Put website in maintenance mode (visitors see maintenance page)</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={websiteSettings.featureToggles?.maintenanceMode || false}
                          onChange={(e) => handleWebsiteSettingChange('featureToggles', {
                            ...websiteSettings.featureToggles,
                            maintenanceMode: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>

                <button type="submit" className={`btn-save ${saveStates.website ? 'saved' : ''}`}>
                  {saveStates.website ? <Check size={18} /> : <Save size={18} />}
                  {saveStates.website ? 'Saved!' : 'Save Website Settings'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* 2FA Setup Modal */}
      {show2FAModal && (
        <div className="modal-overlay" onClick={() => setShow2FAModal(false)}>
          <div className="modal twofa-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Enable Two-Factor Authentication</h2>
              <button className="modal-close" onClick={() => setShow2FAModal(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-content">
              {setupStep === 0 && (
                <div className="twofa-step">
                  <div className="step-indicator">Security Setup</div>
                  <h3>Verify Your Email</h3>
                  <p>To enable Two-Factor Authentication, please verify your email address first:</p>
                  
                  <div className="email-verification-section">
                    <div className="email-input-group">
                      <label htmlFor="verifyEmail">Email Address</label>
                      <div className="email-display">
                        <Mail size={20} />
                        <input
                          id="verifyEmail"
                          type="email"
                          value={emailForVerification}
                          onChange={(e) => setEmailForVerification(e.target.value)}
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>

                    {!emailCodeSent ? (
                      <button className="btn-primary" onClick={handleSendEmailCode}>
                        Send Verification Code
                      </button>
                    ) : (
                      <div className="verification-section">
                        <div className="success-message">
                          <Check size={20} />
                          <span>Verification code sent to {emailForVerification}</span>
                        </div>
                        <div className="verification-input">
                          <label>Enter 6-digit code:</label>
                          <input
                            type="text"
                            placeholder="000000"
                            maxLength="6"
                            value={emailVerificationCode}
                            onChange={(e) => setEmailVerificationCode(e.target.value)}
                          />
                        </div>
                        <div className="modal-actions">
                          <button className="btn-secondary" onClick={handleSendEmailCode}>
                            Resend Code
                          </button>
                          <button className="btn-primary" onClick={handleVerifyEmail}>
                            Verify Email
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {setupStep === 1 && (
                <div className="twofa-step">
                  <div className="step-indicator">Step 1 of 2</div>
                  <h3>Install Authenticator App</h3>
                  <p>Download and install an authenticator app on your mobile device:</p>
                  <ul className="app-list">
                    <li>Google Authenticator</li>
                    <li>Microsoft Authenticator</li>
                    <li>Authy</li>
                  </ul>
                  <button className="btn-primary" onClick={() => setSetupStep(2)}>
                    Continue
                  </button>
                </div>
              )}
              {setupStep === 2 && (
                <div className="twofa-step">
                  <div className="step-indicator">Step 2 of 2</div>
                  <h3>Scan QR Code</h3>
                  <p>Scan this QR code with your authenticator app:</p>
                  <div className="qr-code-placeholder">
                    <div className="qr-box">
                      <Smartphone size={48} />
                      <p>QR Code Placeholder</p>
                    </div>
                  </div>
                  <div className="secret-key">
                    <p>Or enter this key manually:</p>
                    <div className="key-display">
                      <code>{secretKey}</code>
                      <button className="copy-btn" onClick={copyToClipboard}>
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="verification-input">
                    <label>Enter verification code:</label>
                    <input
                      type="text"
                      placeholder="000000"
                      maxLength="6"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                    />
                  </div>
                  <div className="modal-actions">
                    <button className="btn-secondary" onClick={() => setSetupStep(1)}>Back</button>
                    <button className="btn-primary" onClick={handleVerify2FA}>Verify & Enable</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Success Toast Notification */}
      {showToast && (
        <div className="toast-notification">
          <Check size={20} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default Settings;

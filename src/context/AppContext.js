import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// Load data from localStorage
const loadFromLocalStorage = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => loadFromLocalStorage('currentUser', {
    id: 1,
    name: 'ysm ceo',
    email: 'ysm@creativehub.com',
    role: 'Admin',
    avatar: 'YC',
    avatarImage: 'https://i.imgur.com/placeholder-admin.jpg',
    phone: '',
    company: 'CreativeHub',
    bio: '',
    customFields: []
  }));

  // Website Settings
  const [websiteSettings, setWebsiteSettings] = useState(() => loadFromLocalStorage('websiteSettings', {
    siteName: 'ysmceo hub',
    tagline: 'Your Creative Partner',
    contactEmail: 'ysm@creativehub.com',
    contactPhone: '07036939125',
    address: '24 Lagos Ikeja Off Maryland 23401',
    primaryColor: '#667eea',
    secondaryColor: '#764ba2',
    heroTitle: 'We Design Brands That Stand Out',
    heroSubtitle: 'Creative solutions for modern businesses',
    companyDescription: 'Transform your brand with our professional creative services',
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
    additionalNumbers: [],
    featureToggles: {
      enableBlog: false,
      enableChat: false,
      enableNewsletter: true,
      enableTestimonials: true,
      enableCaseStudies: true,
      showPricing: false,
      showStats: true,
      enableBooking: false,
      maintenanceMode: false
    }
  }));

  // Save currentUser to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } catch (error) {
      console.error('Error saving currentUser to localStorage:', error);
    }
  }, [currentUser]);

  // Save websiteSettings to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('websiteSettings', JSON.stringify(websiteSettings));
    } catch (error) {
      console.error('Error saving websiteSettings to localStorage:', error);
    }
  }, [websiteSettings]);

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Brand Redesign for Tech Startup',
      client: 'TechCorp Inc.',
      type: 'Branding',
      status: 'In Progress',
      deadline: '2025-01-15',
      progress: 65,
      budget: 15000,
      spent: 9750,
      team: ['Sarah Kim', 'Mike Chen', 'Lisa Park']
    },
    {
      id: 2,
      name: 'Social Media Campaign Q1',
      client: 'Fashion Brand Co.',
      type: 'Social Media',
      status: 'Review',
      deadline: '2025-01-10',
      progress: 85,
      budget: 8000,
      spent: 6800,
      team: ['Alex Johnson', 'Emma Davis']
    },
    {
      id: 3,
      name: 'Product Launch Video',
      client: 'Gadget Store',
      type: 'Video',
      status: 'To Do',
      deadline: '2025-02-01',
      progress: 20,
      budget: 25000,
      spent: 5000,
      team: ['Chris Martinez', 'Sarah Kim']
    },
    {
      id: 4,
      name: 'Organic Food Branding',
      client: 'EcoLife Foods',
      type: 'Branding',
      status: 'In Progress',
      deadline: '2025-01-20',
      progress: 55,
      budget: 18000,
      spent: 9900,
      team: ['Sarah Kim', 'Julia Anderson', 'Kenji Yamamoto']
    },
    {
      id: 5,
      name: 'Fitness App UI Design',
      client: 'Zenith Fitness',
      type: 'Web Design',
      status: 'In Progress',
      deadline: '2025-02-10',
      progress: 40,
      budget: 22000,
      spent: 8800,
      team: ['Rachel Thompson', 'Mike Chen', 'Lisa Park']
    },
    {
      id: 6,
      name: 'Luxury Property Virtual Tour',
      client: 'Lunar Real Estate',
      type: 'Video',
      status: 'Review',
      deadline: '2025-01-25',
      progress: 75,
      budget: 32000,
      spent: 24000,
      team: ['Chris Martinez', 'Omar Hassan', 'Nina Patel']
    },
    {
      id: 7,
      name: 'Coffee Brand Photography',
      client: 'Artisan Coffee Co.',
      type: 'Photography',
      status: 'In Progress',
      deadline: '2025-02-05',
      progress: 60,
      budget: 12000,
      spent: 7200,
      team: ['Nina Patel', 'Emma Davis', 'Julia Anderson']
    },
    {
      id: 8,
      name: 'SaaS Platform Demo Video',
      client: 'NovaTech Solutions',
      type: 'Video',
      status: 'Review',
      deadline: '2025-01-18',
      progress: 90,
      budget: 28000,
      spent: 25200,
      team: ['Chris Martinez', 'Rachel Thompson', 'Diego Santos']
    },
    {
      id: 9,
      name: 'E-commerce Website Redesign',
      client: 'Gadget Store',
      type: 'Web Design',
      status: 'To Do',
      deadline: '2025-03-01',
      progress: 15,
      budget: 35000,
      spent: 5250,
      team: ['Rachel Thompson', 'Kenji Yamamoto']
    },
    {
      id: 10,
      name: 'Annual Report Design',
      client: 'TechCorp Inc.',
      type: 'Print',
      status: 'In Progress',
      deadline: '2025-02-15',
      progress: 45,
      budget: 16000,
      spent: 7200,
      team: ['Mike Chen', 'Julia Anderson', 'Lisa Park']
    }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design logo concepts', projectId: 1, assignee: 'Sarah Kim', status: 'In Progress', priority: 'High', dueDate: '2025-01-05' },
    { id: 2, title: 'Create brand guidelines', projectId: 1, assignee: 'Mike Chen', status: 'To Do', priority: 'Medium', dueDate: '2025-01-08' },
    { id: 3, title: 'Design Instagram posts', projectId: 2, assignee: 'Alex Johnson', status: 'Review', priority: 'High', dueDate: '2025-01-03' },
    { id: 4, title: 'Video storyboard', projectId: 3, assignee: 'Chris Martinez', status: 'To Do', priority: 'High', dueDate: '2025-01-12' }
  ]);

  const [assets, setAssets] = useState([
    { id: 1, name: 'logo-v1.png', type: 'image', size: '2.4 MB', projectId: 1, uploadDate: '2024-12-20', tags: ['logo', 'branding'], version: 1 },
    { id: 2, name: 'logo-v2.png', type: 'image', size: '2.6 MB', projectId: 1, uploadDate: '2024-12-22', tags: ['logo', 'branding'], version: 2 },
    { id: 3, name: 'brand-colors.pdf', type: 'document', size: '856 KB', projectId: 1, uploadDate: '2024-12-18', tags: ['guidelines'], version: 1 },
    { id: 4, name: 'instagram-post-1.jpg', type: 'image', size: '1.8 MB', projectId: 2, uploadDate: '2024-12-25', tags: ['social media'], version: 1 },
    { id: 5, name: 'product-teaser.mp4', type: 'video', size: '45.2 MB', projectId: 3, uploadDate: '2024-12-26', tags: ['video', 'promo'], version: 1 },
    { id: 6, name: 'storyboard-v1.pdf', type: 'document', size: '3.2 MB', projectId: 3, uploadDate: '2024-12-23', tags: ['planning', 'video'], version: 1 },
    { id: 7, name: 'organic-logo-concepts.ai', type: 'document', size: '12.5 MB', projectId: 4, uploadDate: '2024-12-28', tags: ['branding', 'design'], version: 1 },
    { id: 8, name: 'packaging-mockup.jpg', type: 'image', size: '5.8 MB', projectId: 4, uploadDate: '2024-12-27', tags: ['packaging', 'mockup'], version: 1 },
    { id: 9, name: 'app-wireframes.fig', type: 'document', size: '8.4 MB', projectId: 5, uploadDate: '2024-12-24', tags: ['UI', 'wireframe'], version: 1 },
    { id: 10, name: 'app-ui-screens.png', type: 'image', size: '4.2 MB', projectId: 5, uploadDate: '2024-12-26', tags: ['UI', 'design'], version: 1 },
    { id: 11, name: 'property-aerial-shots.mp4', type: 'video', size: '128.5 MB', projectId: 6, uploadDate: '2024-12-25', tags: ['video', 'real estate'], version: 1 },
    { id: 12, name: 'interior-renders.jpg', type: 'image', size: '6.7 MB', projectId: 6, uploadDate: '2024-12-24', tags: ['photography', 'interior'], version: 1 },
    { id: 13, name: 'coffee-product-shots.jpg', type: 'image', size: '15.3 MB', projectId: 7, uploadDate: '2024-12-27', tags: ['photography', 'product'], version: 1 },
    { id: 14, name: 'lifestyle-photos.zip', type: 'document', size: '78.4 MB', projectId: 7, uploadDate: '2024-12-26', tags: ['photography', 'lifestyle'], version: 1 },
    { id: 15, name: 'platform-demo-v1.mp4', type: 'video', size: '92.1 MB', projectId: 8, uploadDate: '2024-12-28', tags: ['video', 'demo'], version: 1 },
    { id: 16, name: 'demo-script.pdf', type: 'document', size: '1.2 MB', projectId: 8, uploadDate: '2024-12-23', tags: ['script', 'planning'], version: 1 },
    { id: 17, name: 'website-mockups.psd', type: 'document', size: '34.6 MB', projectId: 9, uploadDate: '2024-12-22', tags: ['web design', 'mockup'], version: 1 },
    { id: 18, name: 'annual-report-draft.pdf', type: 'document', size: '18.9 MB', projectId: 10, uploadDate: '2024-12-27', tags: ['print', 'report'], version: 1 },
    { id: 19, name: 'infographics.ai', type: 'document', size: '9.2 MB', projectId: 10, uploadDate: '2024-12-26', tags: ['design', 'infographic'], version: 1 },
    { id: 20, name: 'facebook-ads.jpg', type: 'image', size: '3.1 MB', projectId: 2, uploadDate: '2024-12-28', tags: ['social media', 'ads'], version: 1 }
  ]);

  const [teamMembers, setTeamMembers] = useState([
    { 
      id: 1, 
      name: 'Sarah Kim', 
      role: 'Designer', 
      email: 'sarah@agency.com', 
      tasksCount: 5, 
      avatar: 'SK',
      bio: 'Creative designer with 8+ years of experience in brand identity and visual design. Specializes in creating memorable brand experiences that resonate with audiences. Passionate about minimalist design and typography.',
      skills: ['Brand Identity', 'UI/UX Design', 'Typography', 'Illustration'],
      experience: '8 years',
      location: 'Seoul, South Korea'
    },
    { 
      id: 2, 
      name: 'Mike Chen', 
      role: 'Designer', 
      email: 'mike@agency.com', 
      tasksCount: 3, 
      avatar: 'MC',
      bio: 'Versatile graphic designer focused on creating visually stunning designs. Expert in color theory and composition. Known for delivering high-quality work under tight deadlines and collaborating effectively with cross-functional teams.',
      skills: ['Graphic Design', 'Print Design', 'Packaging', 'Adobe Creative Suite'],
      experience: '5 years',
      location: 'Toronto, Canada'
    },
    { 
      id: 3, 
      name: 'Lisa Park', 
      role: 'Project Manager', 
      email: 'lisa@agency.com', 
      tasksCount: 8, 
      avatar: 'LP',
      bio: 'Strategic project manager with a proven track record of delivering complex creative projects on time and within budget. Excellent at stakeholder communication and team coordination. PMP certified with strong leadership skills.',
      skills: ['Project Management', 'Agile Methodology', 'Team Leadership', 'Client Relations'],
      experience: '10 years',
      location: 'New York, USA'
    },
    { 
      id: 4, 
      name: 'Alex Johnson', 
      role: 'Creative', 
      email: 'alex@agency.com', 
      tasksCount: 4, 
      avatar: 'AJ',
      bio: 'Innovative creative strategist who blends art and commerce to create impactful campaigns. Expertise in social media strategy and content creation. Always exploring new trends and pushing creative boundaries.',
      skills: ['Creative Strategy', 'Copywriting', 'Social Media', 'Campaign Development'],
      experience: '6 years',
      location: 'London, UK'
    },
    { 
      id: 5, 
      name: 'Emma Davis', 
      role: 'Creative', 
      email: 'emma@agency.com', 
      tasksCount: 6, 
      avatar: 'ED',
      bio: 'Multi-talented creative professional with expertise in content creation and digital marketing. Strong storytelling abilities with a keen eye for detail. Passionate about creating engaging content that drives results.',
      skills: ['Content Creation', 'Digital Marketing', 'Photography', 'Video Editing'],
      experience: '7 years',
      location: 'Los Angeles, USA'
    },
    { 
      id: 6, 
      name: 'Chris Martinez', 
      role: 'Editor', 
      email: 'chris@agency.com', 
      tasksCount: 2, 
      avatar: 'CM',
      bio: 'Professional video editor and motion graphics artist with a cinematic approach. Experienced in creating compelling video content from concept to final delivery. Proficient in color grading and sound design.',
      skills: ['Video Editing', 'Motion Graphics', 'Color Grading', 'After Effects'],
      experience: '9 years',
      location: 'Vancouver, Canada'
    },
    { 
      id: 7, 
      name: 'Rachel Thompson', 
      role: 'Developer', 
      email: 'rachel@agency.com', 
      tasksCount: 7, 
      avatar: 'RT',
      bio: 'Full-stack developer specializing in modern web technologies and interactive experiences. Passionate about creating seamless user experiences through clean code and elegant solutions. Expert in React and Node.js.',
      skills: ['React', 'Node.js', 'JavaScript', 'API Development'],
      experience: '6 years',
      location: 'San Francisco, USA'
    },
    { 
      id: 8, 
      name: 'Omar Hassan', 
      role: 'Animator', 
      email: 'omar@agency.com', 
      tasksCount: 5, 
      avatar: 'OH',
      bio: 'Creative animator bringing ideas to life through motion design and 3D animation. Specializes in character animation and explainer videos. Known for unique storytelling approach and attention to timing.',
      skills: ['3D Animation', 'Character Design', 'Cinema 4D', 'Illustration'],
      experience: '7 years',
      location: 'Dubai, UAE'
    },
    { 
      id: 9, 
      name: 'Julia Anderson', 
      role: 'Copywriter', 
      email: 'julia@agency.com', 
      tasksCount: 4, 
      avatar: 'JA',
      bio: 'Strategic copywriter with a knack for crafting compelling brand narratives. Experienced in both long-form content and snappy advertising copy. Background in journalism with strong research skills.',
      skills: ['Copywriting', 'Brand Strategy', 'Content Marketing', 'SEO'],
      experience: '8 years',
      location: 'Chicago, USA'
    },
    { 
      id: 10, 
      name: 'Kenji Yamamoto', 
      role: 'Art Director', 
      email: 'kenji@agency.com', 
      tasksCount: 6, 
      avatar: 'KY',
      bio: 'Award-winning art director with a minimalist aesthetic and strong conceptual thinking. Leads creative teams to deliver outstanding visual campaigns. Expert in art direction for both digital and print media.',
      skills: ['Art Direction', 'Creative Leadership', 'Visual Design', 'Brand Identity'],
      experience: '12 years',
      location: 'Tokyo, Japan'
    },
    { 
      id: 11, 
      name: 'Nina Patel', 
      role: 'Photographer', 
      email: 'nina@agency.com', 
      tasksCount: 3, 
      avatar: 'NP',
      bio: 'Professional photographer specializing in commercial and lifestyle photography. Known for capturing authentic moments and creating visually stunning imagery. Experienced in both studio and location shoots.',
      skills: ['Photography', 'Photo Editing', 'Lighting', 'Retouching'],
      experience: '10 years',
      location: 'Mumbai, India'
    },
    { 
      id: 12, 
      name: 'Diego Santos', 
      role: 'Sound Designer', 
      email: 'diego@agency.com', 
      tasksCount: 2, 
      avatar: 'DS',
      bio: 'Audio specialist creating immersive soundscapes for video and interactive media. Expert in sound design, mixing, and music composition. Brings projects to life through strategic audio enhancement.',
      skills: ['Sound Design', 'Audio Mixing', 'Music Production', 'Voice Over Direction'],
      experience: '9 years',
      location: 'São Paulo, Brazil'
    }
  ]);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const value = {
    isAuthenticated,
    login,
    logout,
    currentUser,
    setCurrentUser,
    projects,
    setProjects,
    tasks,
    setTasks,
    assets,
    setAssets,
    teamMembers,
    setTeamMembers,
    websiteSettings,
    setWebsiteSettings
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

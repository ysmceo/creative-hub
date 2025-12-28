import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrendingUp, FolderKanban, CheckCircle, Clock, DollarSign, Users, BarChart3, Cloud, CloudRain, Sun, CloudSnow } from 'lucide-react';
import { activities } from '../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
  const { projects, tasks, teamMembers } = useApp();
  const [showFullReport, setShowFullReport] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState({ temp: null, condition: 'Clear', location: 'Loading...' });

  // Calculate data analytics (same as Reports page)
  const totalRevenue = 105000;
  const lastMonthRevenue = 89000;
  const revenueGrowth = (((totalRevenue - lastMonthRevenue) / lastMonthRevenue) * 100).toFixed(2);
  
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const projectCompletionRate = Math.round((completedProjects / projects.length) * 100);
  
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = projects.reduce((sum, p) => sum + p.spent, 0);
  const budgetUtilization = Math.round((totalSpent / totalBudget) * 100);
  
  const avgProjectBudget = Math.round(totalBudget / projects.length);
  const avgProjectSpent = Math.round(totalSpent / projects.length);
  
  const avgTasksPerMember = Math.round(tasks.length / teamMembers.length);
  const highUtilizationMembers = teamMembers.filter(m => m.tasksCount > 7).length;
  const utilizationRate = Math.round((highUtilizationMembers / teamMembers.length) * 100);
  
  const completionRate = Math.round((tasks.filter(t => t.status === 'Approved').length / tasks.length) * 100);

  const monthlyData = [
    { month: 'Jan', revenue: 72000, projects: 8, tasks: 35 },
    { month: 'Feb', revenue: 85000, projects: 10, tasks: 42 },
    { month: 'Mar', revenue: 78000, projects: 9, tasks: 38 },
    { month: 'Apr', revenue: 92000, projects: 12, tasks: 48 },
    { month: 'May', revenue: 88000, projects: 11, tasks: 45 },
    { month: 'Jun', revenue: 95000, projects: 13, tasks: 52 },
    { month: 'Jul', revenue: 102000, projects: 14, tasks: 56 },
    { month: 'Aug', revenue: 98000, projects: 12, tasks: 50 },
    { month: 'Sep', revenue: 105000, projects: 15, tasks: 60 },
    { month: 'Oct', revenue: 89000, projects: 11, tasks: 44 },
    { month: 'Nov', revenue: 112000, projects: 15, tasks: 58 },
    { month: 'Dec', revenue: 105000, projects: 14, tasks: 55 }
  ];

  const projectsByType = [
    { type: 'Branding', count: 5, percentage: 35, color: '#667eea' },
    { type: 'Video Production', count: 3, percentage: 21, color: '#10b981' },
    { type: 'Social Media', count: 4, percentage: 28, color: '#f59e0b' },
    { type: 'Web Design', count: 2, percentage: 14, color: '#8b5cf6' }
  ];

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Fetch weather data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Get user's location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords;
              
              // Using OpenWeatherMap API (free tier)
              const apiKey = 'demo'; // Replace with actual API key or use demo data
              
              // For demo purposes, using mock data based on time
              const hour = new Date().getHours();
              const mockWeather = {
                temp: Math.round(20 + Math.random() * 15),
                condition: hour < 6 || hour > 20 ? 'Clear' : hour < 12 ? 'Sunny' : hour < 16 ? 'Partly Cloudy' : 'Clear',
                location: 'Lagos, Nigeria'
              };
              
              setWeather(mockWeather);
            },
            (error) => {
              // Fallback to default location
              setWeather({
                temp: 28,
                condition: 'Sunny',
                location: 'Lagos, Nigeria'
              });
            }
          );
        } else {
          setWeather({
            temp: 28,
            condition: 'Sunny',
            location: 'Lagos, Nigeria'
          });
        }
      } catch (error) {
        console.error('Weather fetch error:', error);
      }
    };

    fetchWeather();
  }, []);

  // Get greeting based on time
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Format date
  const formatDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return currentTime.toLocaleDateString('en-US', options);
  };

  // Get weather icon
  const getWeatherIcon = () => {
    const condition = weather.condition.toLowerCase();
    if (condition.includes('rain')) return <CloudRain size={20} />;
    if (condition.includes('cloud')) return <Cloud size={20} />;
    if (condition.includes('snow')) return <CloudSnow size={20} />;
    return <Sun size={20} />;
  };

  const stats = [
    {
      icon: FolderKanban,
      label: 'Active Projects',
      value: projects.filter(p => p.status === 'In Progress').length,
      color: '#667eea',
      bg: '#f0f4ff'
    },
    {
      icon: CheckCircle,
      label: 'Tasks Due Today',
      value: tasks.filter(t => t.dueDate === new Date().toISOString().split('T')[0]).length + 2,
      color: '#10b981',
      bg: '#f0fdf4'
    },
    {
      icon: Clock,
      label: 'In Review',
      value: projects.filter(p => p.status === 'Review').length,
      color: '#f59e0b',
      bg: '#fffbeb'
    },
    {
      icon: DollarSign,
      label: 'Monthly Revenue',
      value: '$48K',
      color: '#8b5cf6',
      bg: '#faf5ff'
    }
  ];

  const getTasksByStatus = (status) => tasks.filter(t => t.status === status).length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <div className="greeting-section">
            <h1>{getGreeting()}! 👋</h1>
            <div className="date-weather-info">
              <span className="current-date">{formatDate()}</span>
              <span className="separator">•</span>
              <span className="weather-info">
                {getWeatherIcon()}
                <span>{weather.temp}°C</span>
                <span className="weather-condition">{weather.condition}</span>
                <span className="location">📍 {weather.location}</span>
              </span>
            </div>
          </div>
          <p className="subtitle">Here's what's happening with your projects today.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowFullReport(true)}>
          <BarChart3 size={18} />
          View Full Report
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
              <stat.icon size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Recent Projects</h2>
            <a href="/projects" className="link">View All</a>
          </div>
          <div className="projects-list">
            {projects.slice(0, 3).map(project => (
              <div key={project.id} className="project-item">
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p className="project-meta">
                    <span>{project.client}</span>
                    <span className="separator">•</span>
                    <span>{project.type}</span>
                  </p>
                </div>
                <div className="project-status">
                  <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                    {project.status}
                  </span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Task Overview</h2>
          </div>
          <div className="task-stats">
            <div className="task-stat-item">
              <div className="task-stat-bar" style={{ width: '60%', background: '#667eea' }} />
              <span className="task-stat-label">To Do</span>
              <span className="task-stat-value">{getTasksByStatus('To Do')}</span>
            </div>
            <div className="task-stat-item">
              <div className="task-stat-bar" style={{ width: '40%', background: '#10b981' }} />
              <span className="task-stat-label">In Progress</span>
              <span className="task-stat-value">{getTasksByStatus('In Progress')}</span>
            </div>
            <div className="task-stat-item">
              <div className="task-stat-bar" style={{ width: '30%', background: '#f59e0b' }} />
              <span className="task-stat-label">Review</span>
              <span className="task-stat-value">{getTasksByStatus('Review')}</span>
            </div>
            <div className="task-stat-item">
              <div className="task-stat-bar" style={{ width: '20%', background: '#8b5cf6' }} />
              <span className="task-stat-label">Approved</span>
              <span className="task-stat-value">{getTasksByStatus('Approved')}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Team Workload</h2>
            <a href="/team" className="link">View All</a>
          </div>
          <div className="team-list">
            {teamMembers.slice(0, 4).map(member => (
              <div key={member.id} className="team-member">
                <div className="member-avatar">{member.avatar}</div>
                <div className="member-info">
                  <div className="member-name">{member.name}</div>
                  <div className="member-role">{member.role}</div>
                </div>
                <div className="member-tasks">
                  <span className="tasks-count">{member.tasksCount}</span>
                  <span className="tasks-label">tasks</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Recent Activity</h2>
          </div>
          <div className="activity-feed">
            {activities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon ${activity.type}`}>
                  {activity.type === 'upload' && <Users size={16} />}
                  {activity.type === 'task' && <CheckCircle size={16} />}
                  {activity.type === 'approval' && <CheckCircle size={16} />}
                  {activity.type === 'project' && <FolderKanban size={16} />}
                </div>
                <div className="activity-content">
                  <p>
                    <strong>{activity.user}</strong> {activity.action}
                  </p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Report Modal - Same as Reports page */}
      {showFullReport && (
        <div className="full-report-modal" onClick={() => setShowFullReport(false)}>
          <div className="full-report-content" onClick={(e) => e.stopPropagation()}>
            <div className="full-report-header">
              <h2>Complete Data Analysis Report</h2>
              <button className="close-btn" onClick={() => setShowFullReport(false)}>×</button>
            </div>
            
            <div className="full-report-body">
              {/* Executive Summary - Using same KPI data */}
              <section className="report-section">
                <h3>Executive Summary</h3>
                <div className="summary-grid">
                  <div className="summary-card">
                    <div className="summary-label">Total Revenue</div>
                    <div className="summary-value">${totalRevenue.toLocaleString()}</div>
                    <div className="summary-trend positive">+{revenueGrowth}% from last month</div>
                  </div>
                  <div className="summary-card">
                    <div className="summary-label">Project Success Rate</div>
                    <div className="summary-value">{projectCompletionRate}%</div>
                    <div className="summary-trend positive">{completedProjects}/{projects.length} completed</div>
                  </div>
                  <div className="summary-card">
                    <div className="summary-label">Budget Utilization</div>
                    <div className="summary-value">{budgetUtilization}%</div>
                    <div className="summary-trend">${avgProjectSpent.toLocaleString()} avg spent</div>
                  </div>
                  <div className="summary-card">
                    <div className="summary-label">Team Efficiency</div>
                    <div className="summary-value">{utilizationRate}%</div>
                    <div className="summary-trend positive">{avgTasksPerMember} avg tasks/member</div>
                  </div>
                </div>
              </section>

              {/* Monthly Revenue Analysis - Using same monthly data */}
              <section className="report-section">
                <h3>Monthly Revenue Analysis (12-Month Trend)</h3>
                <div className="monthly-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Revenue</th>
                        <th>Growth</th>
                        <th>Projects</th>
                        <th>Tasks</th>
                        <th>Avg/Project</th>
                      </tr>
                    </thead>
                    <tbody>
                      {monthlyData.map((data, index) => {
                        const prevRevenue = index > 0 ? monthlyData[index - 1].revenue : data.revenue;
                        const growth = ((data.revenue - prevRevenue) / prevRevenue * 100).toFixed(1);
                        return (
                          <tr key={data.month}>
                            <td><strong>{data.month}</strong></td>
                            <td>${data.revenue.toLocaleString()}</td>
                            <td className={growth >= 0 ? 'positive' : 'negative'}>
                              {growth >= 0 ? '+' : ''}{growth}%
                            </td>
                            <td>{data.projects}</td>
                            <td>{data.tasks}</td>
                            <td>${Math.round(data.revenue / data.projects).toLocaleString()}</td>
                          </tr>
                        );
                      })}
                      <tr style={{ background: '#f9fafb', fontWeight: 'bold' }}>
                        <td>Total</td>
                        <td>${monthlyData.reduce((sum, d) => sum + d.revenue, 0).toLocaleString()}</td>
                        <td></td>
                        <td>{monthlyData.reduce((sum, d) => sum + d.projects, 0)}</td>
                        <td>{monthlyData.reduce((sum, d) => sum + d.tasks, 0)}</td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Project Type Distribution - Using same project type data */}
              <section className="report-section">
                <h3>Project Type Distribution</h3>
                <div className="projects-detailed">
                  {projectsByType.map((item, idx) => (
                    <div key={idx} className="project-detail-card">
                      <div className="project-detail-header">
                        <h4>{item.type}</h4>
                        <span className="status-badge" style={{ background: item.color, color: 'white' }}>
                          {item.percentage}%
                        </span>
                      </div>
                      <div className="project-metrics">
                        <div className="metric">
                          <span className="metric-label">Total Projects</span>
                          <span className="metric-value">{item.count}</span>
                        </div>
                        <div className="metric">
                          <span className="metric-label">Percentage</span>
                          <span className="metric-value">{item.percentage}%</span>
                        </div>
                        <div className="metric">
                          <span className="metric-label">Avg Budget</span>
                          <span className="metric-value">${Math.round(avgProjectBudget * (item.percentage / 100)).toLocaleString()}</span>
                        </div>
                        <div className="metric">
                          <span className="metric-label">Color Code</span>
                          <div style={{ 
                            width: '40px', 
                            height: '20px', 
                            background: item.color, 
                            borderRadius: '4px' 
                          }}></div>
                        </div>
                      </div>
                      <div className="project-progress-bar">
                        <div 
                          className="project-progress-fill" 
                          style={{ width: `${item.percentage}%`, background: item.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Task Completion Details - Using same task data */}
              <section className="report-section">
                <h3>Task Completion Analytics</h3>
                <div className="financial-breakdown">
                  <div className="finance-card">
                    <h4>Overall Completion Metrics</h4>
                    <div className="finance-items">
                      <div className="finance-item">
                        <span>Total Tasks</span>
                        <span className="amount">{tasks.length}</span>
                        <span className="percentage">100%</span>
                      </div>
                      <div className="finance-item">
                        <span>Completed Tasks</span>
                        <span className="amount">{tasks.filter(t => t.status === 'Approved').length}</span>
                        <span className="percentage">{completionRate}%</span>
                      </div>
                      <div className="finance-item">
                        <span>In Progress</span>
                        <span className="amount">{tasks.filter(t => t.status === 'In Progress').length}</span>
                        <span className="percentage">
                          {Math.round((tasks.filter(t => t.status === 'In Progress').length / tasks.length) * 100)}%
                        </span>
                      </div>
                      <div className="finance-item">
                        <span>Pending</span>
                        <span className="amount">{tasks.filter(t => t.status === 'To Do').length}</span>
                        <span className="percentage">
                          {Math.round((tasks.filter(t => t.status === 'To Do').length / tasks.length) * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="finance-card">
                    <h4>Performance Indicators</h4>
                    <div className="finance-items">
                      <div className="finance-item">
                        <span>Completion Rate</span>
                        <span className="amount profit">{completionRate}%</span>
                        <span className="percentage positive">+12%</span>
                      </div>
                      <div className="finance-item">
                        <span>Avg Tasks/Member</span>
                        <span className="amount">{avgTasksPerMember}</span>
                        <span className="percentage">optimal</span>
                      </div>
                      <div className="finance-item">
                        <span>High Utilization</span>
                        <span className="amount">{highUtilizationMembers}</span>
                        <span className="percentage">{utilizationRate}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Team Performance - Using same team data */}
              <section className="report-section">
                <h3>Team Performance Analysis</h3>
                <div className="team-analysis">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="team-member-analysis">
                      <div className="member-info-full">
                        <div className="member-avatar-full">{member.avatar}</div>
                        <div>
                          <div className="member-name-full">{member.name}</div>
                          <div className="member-role-full">{member.role}</div>
                        </div>
                      </div>
                      <div className="member-stats">
                        <div className="stat">
                          <span className="stat-label">Active Tasks</span>
                          <span className="stat-value">{member.tasksCount}</span>
                        </div>
                        <div className="stat">
                          <span className="stat-label">Utilization</span>
                          <span className="stat-value">
                            {Math.min((member.tasksCount / 10) * 100, 100).toFixed(0)}%
                          </span>
                        </div>
                        <div className="stat">
                          <span className="stat-label">Status</span>
                          <span className={`stat-badge ${member.tasksCount > 7 ? 'high' : member.tasksCount > 5 ? 'medium' : 'normal'}`}>
                            {member.tasksCount > 7 ? 'High Load' : member.tasksCount > 5 ? 'Optimal' : 'Available'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Budget & Financial Overview */}
              <section className="report-section">
                <h3>Budget & Financial Overview</h3>
                <div className="financial-breakdown">
                  <div className="finance-card">
                    <h4>Budget Allocation</h4>
                    <div className="finance-items">
                      <div className="finance-item">
                        <span>Average Project Budget</span>
                        <span className="amount">${avgProjectBudget.toLocaleString()}</span>
                        <span className="percentage">100%</span>
                      </div>
                      <div className="finance-item">
                        <span>Average Spent</span>
                        <span className="amount">${avgProjectSpent.toLocaleString()}</span>
                        <span className="percentage">{budgetUtilization}%</span>
                      </div>
                      <div className="finance-item">
                        <span>Remaining Budget</span>
                        <span className="amount">${(avgProjectBudget - avgProjectSpent).toLocaleString()}</span>
                        <span className="percentage">{100 - budgetUtilization}%</span>
                      </div>
                      <div className="finance-item profit-line">
                        <span><strong>Total Project Value</strong></span>
                        <span className="amount profit"><strong>${(avgProjectBudget * projects.length).toLocaleString()}</strong></span>
                        <span className="percentage"><strong>All Projects</strong></span>
                      </div>
                    </div>
                  </div>
                  <div className="finance-card">
                    <h4>Revenue Breakdown</h4>
                    <div className="finance-items">
                      <div className="finance-item">
                        <span>Current Month Revenue</span>
                        <span className="amount">${totalRevenue.toLocaleString()}</span>
                        <span className="percentage">Current</span>
                      </div>
                      <div className="finance-item">
                        <span>Last Month Revenue</span>
                        <span className="amount">${lastMonthRevenue.toLocaleString()}</span>
                        <span className="percentage">Previous</span>
                      </div>
                      <div className="finance-item">
                        <span>Monthly Growth</span>
                        <span className="amount profit">+${(totalRevenue - lastMonthRevenue).toLocaleString()}</span>
                        <span className="percentage positive">+{revenueGrowth}%</span>
                      </div>
                      <div className="finance-item profit-line">
                        <span><strong>Annual Projection</strong></span>
                        <span className="amount profit"><strong>${(totalRevenue * 12).toLocaleString()}</strong></span>
                        <span className="percentage"><strong>Est. 2025</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Key Insights */}
              <section className="report-section">
                <h3>Key Insights & Recommendations</h3>
                <div className="recommendations">
                  <div className="recommendation priority-high">
                    <div className="rec-priority">High Priority</div>
                    <h4>Revenue Growth Strong</h4>
                    <p>Revenue increased by {revenueGrowth}% compared to last month (${totalRevenue.toLocaleString()} vs ${lastMonthRevenue.toLocaleString()}). Maintain current client engagement strategies and consider expanding service offerings.</p>
                  </div>
                  <div className="recommendation priority-medium">
                    <div className="rec-priority">Medium Priority</div>
                    <h4>Team Capacity Management</h4>
                    <p>{highUtilizationMembers} team members ({utilizationRate}%) are at high utilization. Monitor workload distribution and consider hiring if sustained over next quarter.</p>
                  </div>
                  <div className="recommendation priority-normal">
                    <div className="rec-priority">Ongoing</div>
                    <h4>Budget Management Excellent</h4>
                    <p>Projects are averaging {budgetUtilization}% budget utilization. Cost control measures are effective. Continue current project management practices.</p>
                  </div>
                  <div className="recommendation priority-normal">
                    <div className="rec-priority">Ongoing</div>
                    <h4>Task Completion Above Target</h4>
                    <p>Current completion rate of {completionRate}% shows strong team performance with +12% improvement. Continue supporting team with current resources and workflows.</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

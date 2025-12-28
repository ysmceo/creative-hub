import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, Download, TrendingUp, Users, DollarSign, FolderKanban, Clock, Target, PieChart, Activity } from 'lucide-react';
import './Reports.css';

const Reports = () => {
  const { projects, tasks, teamMembers } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [showFullReport, setShowFullReport] = useState(false);

  const completionRate = Math.round(
    (tasks.filter(t => t.status === 'Approved').length / tasks.length) * 100
  );

  // Data Analytics Calculations
  const totalRevenue = 105000;
  const lastMonthRevenue = 89000;
  const revenueGrowth = ((totalRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1);
  
  const completedProjects = Math.round(projects.length * 0.45);
  const projectCompletionRate = Math.round((completedProjects / projects.length) * 100);
  
  const avgProjectBudget = Math.round(projects.reduce((sum, p) => sum + p.budget, 0) / projects.length);
  const avgProjectSpent = Math.round(projects.reduce((sum, p) => sum + p.spent, 0) / projects.length);
  const budgetUtilization = Math.round((avgProjectSpent / avgProjectBudget) * 100);

  const avgTasksPerMember = Math.round(tasks.length / teamMembers.length);
  const highUtilizationMembers = teamMembers.filter(m => m.tasksCount > 6).length;
  const utilizationRate = Math.round((highUtilizationMembers / teamMembers.length) * 100);

  // Project Type Distribution
  const projectsByType = [
    { type: 'Branding', count: 5, percentage: 35, color: '#667eea' },
    { type: 'Video', count: 3, percentage: 21, color: '#764ba2' },
    { type: 'Social Media', count: 4, percentage: 28, color: '#f093fb' },
    { type: 'Web Design', count: 2, percentage: 14, color: '#4facfe' }
  ];

  // Monthly Performance Data
  const monthlyData = [
    { month: 'Jan', revenue: 72000, projects: 6, tasks: 28 },
    { month: 'Feb', revenue: 68000, projects: 7, tasks: 30 },
    { month: 'Mar', revenue: 75000, projects: 8, tasks: 34 },
    { month: 'Apr', revenue: 82000, projects: 9, tasks: 38 },
    { month: 'May', revenue: 78000, projects: 8, tasks: 36 },
    { month: 'Jun', revenue: 85000, projects: 10, tasks: 42 },
    { month: 'Jul', revenue: 90000, projects: 11, tasks: 45 },
    { month: 'Aug', revenue: 95000, projects: 12, tasks: 48 },
    { month: 'Sep', revenue: 88000, projects: 10, tasks: 44 },
    { month: 'Oct', revenue: 98000, projects: 13, tasks: 52 },
    { month: 'Nov', revenue: 105000, projects: 14, tasks: 56 },
    { month: 'Dec', revenue: 112000, projects: 15, tasks: 60 }
  ];

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  return (
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h1>Data Analytics & Reports</h1>
          <p className="subtitle">Comprehensive insights and performance metrics</p>
        </div>
        <div className="header-actions">
          <select 
            value={selectedPeriod} 
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="period-selector"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <button className="btn-primary">
            <Download size={18} />
            Export Report
          </button>
          <button className="btn-secondary" onClick={() => setShowFullReport(true)}>
            <BarChart3 size={18} />
            View Full Report
          </button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="kpi-grid">
        <div className="kpi-card revenue">
          <div className="kpi-icon">
            <DollarSign size={24} />
          </div>
          <div className="kpi-content">
            <div className="kpi-label">Total Revenue</div>
            <div className="kpi-value">${totalRevenue.toLocaleString()}</div>
            <div className="kpi-change positive">
              <TrendingUp size={16} />
              +{revenueGrowth}% from last month
            </div>
          </div>
        </div>

        <div className="kpi-card projects">
          <div className="kpi-icon">
            <FolderKanban size={24} />
          </div>
          <div className="kpi-content">
            <div className="kpi-label">Project Success Rate</div>
            <div className="kpi-value">{projectCompletionRate}%</div>
            <div className="kpi-change positive">
              <TrendingUp size={16} />
              {completedProjects}/{projects.length} completed
            </div>
          </div>
        </div>

        <div className="kpi-card budget">
          <div className="kpi-icon">
            <Target size={24} />
          </div>
          <div className="kpi-content">
            <div className="kpi-label">Budget Utilization</div>
            <div className="kpi-value">{budgetUtilization}%</div>
            <div className="kpi-change neutral">
              <Activity size={16} />
              ${avgProjectSpent.toLocaleString()} avg spent
            </div>
          </div>
        </div>

        <div className="kpi-card team">
          <div className="kpi-icon">
            <Users size={24} />
          </div>
          <div className="kpi-content">
            <div className="kpi-label">Team Efficiency</div>
            <div className="kpi-value">{utilizationRate}%</div>
            <div className="kpi-change positive">
              <TrendingUp size={16} />
              {avgTasksPerMember} avg tasks/member
            </div>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        {/* Monthly Revenue Trend */}
        <div className="report-card large">
          <div className="report-header">
            <BarChart3 size={20} />
            <h3>Monthly Revenue Trend</h3>
          </div>
          <div className="revenue-chart">
            {monthlyData.map((data, idx) => (
              <div key={idx} className="revenue-bar-container">
                <div className="revenue-bar-wrapper">
                  <div 
                    className="revenue-bar" 
                    style={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                  >
                    <span className="revenue-tooltip">${(data.revenue / 1000).toFixed(0)}K</span>
                  </div>
                </div>
                <span className="revenue-label">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project Type Distribution */}
        <div className="report-card">
          <div className="report-header">
            <PieChart size={20} />
            <h3>Project Type Distribution</h3>
          </div>
          <div className="distribution-chart">
            {projectsByType.map((item, idx) => (
              <div key={idx} className="distribution-item">
                <div className="distribution-row">
                  <div className="distribution-info">
                    <div 
                      className="distribution-color" 
                      style={{ background: item.color }}
                    />
                    <span className="distribution-type">{item.type}</span>
                  </div>
                  <span className="distribution-count">{item.count} projects</span>
                </div>
                <div className="distribution-bar">
                  <div 
                    className="distribution-fill" 
                    style={{ 
                      width: `${item.percentage}%`,
                      background: item.color
                    }}
                  />
                </div>
                <span className="distribution-percentage">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Task Completion Analytics */}
        <div className="report-card">
          <div className="report-header">
            <TrendingUp size={20} />
            <h3>Task Completion Analytics</h3>
          </div>
          <div className="report-metric">
            <div className="metric-value">{completionRate}%</div>
            <div className="metric-label">Overall Completion Rate</div>
            <div className="metric-trend positive">
              <TrendingUp size={16} />
              +12% improvement this month
            </div>
          </div>
          <div className="task-breakdown">
            <div className="breakdown-item">
              <span className="breakdown-label">Completed</span>
              <span className="breakdown-value">{tasks.filter(t => t.status === 'Approved').length}</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">In Progress</span>
              <span className="breakdown-value">{tasks.filter(t => t.status === 'In Progress').length}</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Pending</span>
              <span className="breakdown-value">{tasks.filter(t => t.status === 'To Do').length}</span>
            </div>
          </div>
        </div>

        {/* Team Performance Analytics */}
        <div className="report-card">
          <div className="report-header">
            <Users size={20} />
            <h3>Team Performance Metrics</h3>
          </div>
          <div className="team-utilization">
            {teamMembers.slice(0, 5).map(member => (
              <div key={member.id} className="utilization-item">
                <div className="member-info-small">
                  <div className="member-avatar-small">{member.avatar}</div>
                  <div>
                    <span className="member-name-small">{member.name}</span>
                    <span className="member-role-small">{member.role}</span>
                  </div>
                </div>
                <div className="utilization-bar">
                  <div 
                    className="utilization-fill" 
                    style={{ 
                      width: `${Math.min((member.tasksCount / 10) * 100, 100)}%`,
                      background: member.tasksCount > 7 ? '#ef4444' : member.tasksCount > 5 ? '#f59e0b' : '#10b981'
                    }}
                  />
                </div>
                <span className="utilization-percent">
                  {member.tasksCount} tasks
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Overview */}
        <div className="report-card">
          <div className="report-header">
            <DollarSign size={20} />
            <h3>Financial Overview</h3>
          </div>
          <div className="revenue-stats">
            <div className="revenue-item">
              <div className="revenue-label">Total Revenue</div>
              <div className="revenue-value">$105,000</div>
            </div>
            <div className="revenue-item">
              <div className="revenue-label">Paid</div>
              <div className="revenue-value paid">$80,000</div>
            </div>
            <div className="revenue-item">
              <div className="revenue-label">Pending</div>
              <div className="revenue-value pending">$25,000</div>
            </div>
            <div className="revenue-item">
              <div className="revenue-label">Profit Margin</div>
              <div className="revenue-value profit">32%</div>
            </div>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="report-card large insights">
          <div className="report-header">
            <Activity size={20} />
            <h3>Key Insights & Recommendations</h3>
          </div>
          <div className="insights-list">
            <div className="insight-item positive">
              <div className="insight-icon"><TrendingUp size={20} /></div>
              <div className="insight-content">
                <h4>Revenue Growth Strong</h4>
                <p>Revenue increased by {revenueGrowth}% compared to last month. Maintain current client engagement strategies.</p>
              </div>
            </div>
            <div className="insight-item warning">
              <div className="insight-icon"><Clock size={20} /></div>
              <div className="insight-content">
                <h4>Team Capacity Alert</h4>
                <p>{highUtilizationMembers} team members are at high utilization. Consider redistributing workload or hiring.</p>
              </div>
            </div>
            <div className="insight-item positive">
              <div className="insight-icon"><Target size={20} /></div>
              <div className="insight-content">
                <h4>Budget Management Excellent</h4>
                <p>Projects are {budgetUtilization}% within budget. Cost control measures are effective.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="reports-footer">
        <button className="btn-secondary" onClick={() => setShowFullReport(true)}>
          <BarChart3 size={18} />
          View Full Report
        </button>
        <button className="btn-primary">
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Full Report Modal */}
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

export default Reports;

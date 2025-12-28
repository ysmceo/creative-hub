import React from 'react';
import { MessageSquare, CheckCircle, XCircle, Clock } from 'lucide-react';
import './Reviews.css';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      projectName: 'Brand Redesign for Tech Startup',
      assetName: 'logo-v2.png',
      client: 'TechCorp Inc.',
      status: 'Pending',
      comments: 3,
      dueDate: '2025-01-05',
      submittedDate: '2024-12-28'
    },
    {
      id: 2,
      projectName: 'Social Media Campaign Q1',
      assetName: 'instagram-post-1.jpg',
      client: 'Fashion Brand Co.',
      status: 'Approved',
      comments: 2,
      dueDate: '2025-01-03',
      submittedDate: '2024-12-26'
    },
    {
      id: 3,
      projectName: 'Brand Redesign for Tech Startup',
      assetName: 'brand-colors.pdf',
      client: 'TechCorp Inc.',
      status: 'Revision Requested',
      comments: 5,
      dueDate: '2025-01-06',
      submittedDate: '2024-12-25'
    },
    {
      id: 4,
      projectName: 'Product Launch Video',
      assetName: 'product-teaser.mp4',
      client: 'Gadget Store',
      status: 'Approved',
      comments: 1,
      dueDate: '2025-01-08',
      submittedDate: '2024-12-27'
    },
    {
      id: 5,
      projectName: 'Organic Food Campaign',
      assetName: 'hero-banner.jpg',
      client: 'EcoLife Foods',
      status: 'Pending',
      comments: 0,
      dueDate: '2025-01-10',
      submittedDate: '2024-12-28'
    },
    {
      id: 6,
      projectName: 'Membership Drive Assets',
      assetName: 'gym-promo-video.mp4',
      client: 'Zenith Fitness',
      status: 'Approved',
      comments: 2,
      dueDate: '2025-01-07',
      submittedDate: '2024-12-26'
    },
    {
      id: 7,
      projectName: 'Luxury Property Tour',
      assetName: 'penthouse-walkthrough.mp4',
      client: 'Lunar Real Estate',
      status: 'Pending',
      comments: 1,
      dueDate: '2025-01-12',
      submittedDate: '2024-12-28'
    },
    {
      id: 8,
      projectName: 'Winter Blend Packaging',
      assetName: 'coffee-bag-design.ai',
      client: 'Artisan Coffee Co.',
      status: 'Revision Requested',
      comments: 4,
      dueDate: '2025-01-09',
      submittedDate: '2024-12-27'
    },
    {
      id: 9,
      projectName: 'SaaS Product Demo',
      assetName: 'platform-overview.mp4',
      client: 'NovaTech Solutions',
      status: 'Approved',
      comments: 3,
      dueDate: '2025-01-11',
      submittedDate: '2024-12-28'
    },
    {
      id: 10,
      projectName: 'Social Media Campaign Q1',
      assetName: 'facebook-ad-set.jpg',
      client: 'Fashion Brand Co.',
      status: 'Pending',
      comments: 2,
      dueDate: '2025-01-13',
      submittedDate: '2024-12-28'
    },
    {
      id: 11,
      projectName: 'Brand Guidelines Update',
      assetName: 'brand-book-v2.pdf',
      client: 'TechCorp Inc.',
      status: 'Revision Requested',
      comments: 6,
      dueDate: '2025-01-14',
      submittedDate: '2024-12-27'
    },
    {
      id: 12,
      projectName: 'Product Photography',
      assetName: 'gadget-lifestyle-shots.zip',
      client: 'Gadget Store',
      status: 'Approved',
      comments: 1,
      dueDate: '2025-01-15',
      submittedDate: '2024-12-28'
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Approved': return <CheckCircle size={18} />;
      case 'Revision Requested': return <XCircle size={18} />;
      default: return <Clock size={18} />;
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'Approved': return 'approved';
      case 'Revision Requested': return 'revision';
      default: return 'pending';
    }
  };

  return (
    <div className="reviews-page">
      <div className="page-header">
        <div>
          <h1>Reviews & Approvals</h1>
          <p className="subtitle">Track client feedback and approvals</p>
        </div>
      </div>

      <div className="reviews-stats">
        <div className="review-stat">
          <Clock size={20} />
          <div>
            <div className="stat-number">
              {reviews.filter(r => r.status === 'Pending').length}
            </div>
            <div className="stat-text">Pending Reviews</div>
          </div>
        </div>
        <div className="review-stat">
          <CheckCircle size={20} />
          <div>
            <div className="stat-number">
              {reviews.filter(r => r.status === 'Approved').length}
            </div>
            <div className="stat-text">Approved</div>
          </div>
        </div>
        <div className="review-stat">
          <XCircle size={20} />
          <div>
            <div className="stat-number">
              {reviews.filter(r => r.status === 'Revision Requested').length}
            </div>
            <div className="stat-text">Needs Revision</div>
          </div>
        </div>
      </div>

      <div className="reviews-list">
        {reviews.map(review => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <div className="review-main-info">
                <h3>{review.assetName}</h3>
                <p className="review-project">{review.projectName}</p>
                <p className="review-client">{review.client}</p>
              </div>
              <span className={`review-status ${getStatusClass(review.status)}`}>
                {getStatusIcon(review.status)}
                {review.status}
              </span>
            </div>

            <div className="review-details">
              <div className="review-detail-item">
                <span className="detail-label">Submitted</span>
                <span className="detail-value">
                  {new Date(review.submittedDate).toLocaleDateString()}
                </span>
              </div>
              <div className="review-detail-item">
                <span className="detail-label">Due Date</span>
                <span className="detail-value">
                  {new Date(review.dueDate).toLocaleDateString()}
                </span>
              </div>
              <div className="review-detail-item">
                <span className="detail-label">Comments</span>
                <span className="detail-value">
                  <MessageSquare size={14} />
                  {review.comments}
                </span>
              </div>
            </div>

            <div className="review-actions">
              <button className="btn-secondary">View Feedback</button>
              {review.status === 'Pending' && (
                <>
                  <button className="btn-approve">Approve</button>
                  <button className="btn-revision">Request Revision</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;

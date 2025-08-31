import React from 'react';
import logoImage from '../../assets/logo.png';
import aboutPageImage from '../../assets/about.jpg';
import '@/styles/AboutPage.css';
import '@/styles/CommonTitleBox.css';

const AboutPage = () => {
  return (
    <div className="about-page-container">
      <div className="max-w-7xl mx-auto">
        <div className="title-container">
          <h1 className="common-title">About CarryWave</h1>
          <p className="common-subtitle">Connecting senders and travelers for efficient parcel delivery.</p>
        </div>

        <div className="about-content">
          <div className="about-image-section">
            <div className="about-images-wrapper">
              <img src={logoImage} alt="CarryWave Logo" className="about-image-small" />
              <img src={aboutPageImage} alt="About CarryWave" className="about-image-large" />
            </div>
          </div>

          <div className="about-section">
            <h2>Our Vision</h2>
            <p>
              CarryWave is a revolutionary platform designed to simplify and optimize parcel delivery. We connect individuals who need to send parcels with travelers who are already heading in the same direction. This innovative approach offers a cost-effective, faster, and more reliable alternative to traditional shipping methods, while also helping travelers monetize their unused luggage space.
            </p>
            <p>
              Our mission is to build a trusted community where users can confidently send and receive items, fostering a network of mutual benefit and convenience.
            </p>
          </div>

          <div className="about-section features-section">
            <h2>Key Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <h3>For Senders</h3>
                <ul>
                  <li><strong>Easy Parcel Creation:</strong> Quickly post your parcel details, including item type, weight, and destination.</li>
                  <li><strong>Flexible Pricing:</strong> Set your own offer price for delivery.</li>
                  <li><strong>Secure Tracking:</strong> Monitor your parcel's status from pickup to delivery.</li>
                  <li><strong>Trusted Travelers:</strong> Connect with verified travelers heading your way.</li>
                </ul>
              </div>
              <div className="feature-card">
                <h3>For Travelers</h3>
                <ul>
                  <li><strong>Monetize Your Trip:</strong> Earn money by delivering parcels along your planned route.</li>
                  <li><strong>Flexible Deliveries:</strong> Choose parcels that fit your schedule and destination.</li>
                  <li><strong>Verified Senders:</strong> Deliver for trusted individuals.</li>
                  <li><strong>Reward Points:</strong> Earn points for successful deliveries and redeem bonuses.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="about-section contact-section">
            <h2>Contact Us</h2>
            <p>Have questions or need support? Reach out to us!</p>
            <ul>
              <li><strong>Email:</strong> admin@carrywave.com</li>
              <li><strong>Phone:</strong> +880 1XXXXXXXXX</li>
              <li><strong>Address:</strong> BRAC University</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
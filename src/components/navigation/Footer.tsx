import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <Container>
        <Row>
          <Col lg={4} className="mb-4 mb-lg-0">
            <div className="mb-4">
              <img src="/img/logo-white.png" alt="TripLink Logo" height="40" />
              <h4 className="mt-2">TripLink</h4>
            </div>
            <p className="mb-4">
              Connecting carriers and shippers for efficient logistics management,
              real-time tracking, and seamless communication.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="social-link">
                <FaFacebookF />
              </a>
              <a href="#" className="social-link">
                <FaTwitter />
              </a>
              <a href="#" className="social-link">
                <FaLinkedinIn />
              </a>
              <a href="#" className="social-link">
                <FaInstagram />
              </a>
            </div>
          </Col>
          <Col lg={2} md={4} className="mb-4 mb-md-0">
            <h5 className="mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="footer-link">About</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="footer-link">Contact</Link>
              </li>
              <li className="mb-2">
                <Link to="/login" className="footer-link">Login</Link>
              </li>
              <li className="mb-2">
                <Link to="/register" className="footer-link">Register</Link>
              </li>
            </ul>
          </Col>
          <Col lg={2} md={4} className="mb-4 mb-md-0">
            <h5 className="mb-4">For Carriers</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="footer-link">Register Vehicle</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Find Loads</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Tracking Tools</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Mobile App</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Pricing</a>
              </li>
            </ul>
          </Col>
          <Col lg={2} md={4} className="mb-4 mb-md-0">
            <h5 className="mb-4">For Shippers</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="footer-link">Find Carriers</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Request Quotes</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Track Shipments</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Integration</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Enterprise</a>
              </li>
            </ul>
          </Col>
          <Col lg={2} md={4}>
            <h5 className="mb-4">Support</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="footer-link">Help Center</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Documentation</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">API</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Privacy Policy</a>
              </li>
              <li className="mb-2">
                <a href="#" className="footer-link">Terms of Service</a>
              </li>
            </ul>
          </Col>
        </Row>
        <hr className="my-4 bg-secondary" />
        <Row>
          <Col md={6}>
            <p className="mb-0">&copy; {new Date().getFullYear()} TripLink. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-0">Designed with <span className="text-danger">♥</span> for the logistics industry</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
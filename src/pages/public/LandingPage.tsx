import React, { useState } from 'react';
import { Container, Row, Col, Button, Modal, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTruck, FaRoute, FaExchangeAlt, FaFileInvoiceDollar, FaComments, FaMobileAlt } from 'react-icons/fa';
import PublicNavbar from '../../components/navigation/PublicNavbar';
import Footer from '../../components/navigation/Footer';

const LandingPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);

  const handleCloseLoginModal = () => setShowLoginModal(false);
  const handleShowLoginModal = () => setShowLoginModal(true);

  const handleCloseRegisterModal = () => setShowRegisterModal(false);
  const handleShowRegisterModal = () => setShowRegisterModal(true);

  const handleCloseDemoModal = () => setShowDemoModal(false);
  const handleShowDemoModal = () => setShowDemoModal(true);

  const handleSwitchToRegister = () => {
    handleCloseLoginModal();
    handleShowRegisterModal();
  };

  const handleSwitchToLogin = () => {
    handleCloseRegisterModal();
    handleShowLoginModal();
  };

  return (
    <>
      <PublicNavbar onLoginClick={handleShowLoginModal} />

      {/* Hero Section */}
      <section className="hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1>Connecting Carriers & Shippers for Efficient Logistics</h1>
              <p className="lead">
                TripLink is a comprehensive logistics platform that streamlines freight management,
                real-time tracking, and communication between carriers and shippers.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Button variant="light" size="lg" onClick={handleShowRegisterModal}>
                  Register Your Vehicle
                </Button>
                <Button variant="outline-light" size="lg" onClick={handleShowDemoModal}>
                  Request Demo
                </Button>
              </div>
            </Col>
            <Col lg={6} className="mt-5 mt-lg-0">
              <img
                src="/img/hero-image.png"
                alt="TripLink Platform"
                className="img-fluid"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2>Key Features</h2>
            <p className="lead">Everything you need to manage your logistics operations efficiently</p>
          </div>
          <Row className="g-4">
            <Col md={4}>
              <div className="card h-100 p-4">
                <div className="text-center mb-3">
                  <div className="icon-wrapper bg-primary-light rounded-circle p-3 d-inline-block">
                    <FaTruck className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="h4 text-center">Fleet Management</h3>
                <p className="text-muted">
                  Easily manage your vehicles, drivers, and capacity with our comprehensive fleet management tools.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className="card h-100 p-4">
                <div className="text-center mb-3">
                  <div className="icon-wrapper bg-primary-light rounded-circle p-3 d-inline-block">
                    <FaRoute className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="h4 text-center">Real-time Tracking</h3>
                <p className="text-muted">
                  Monitor your shipments in real-time with accurate GPS tracking and automatic status updates.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className="card h-100 p-4">
                <div className="text-center mb-3">
                  <div className="icon-wrapper bg-primary-light rounded-circle p-3 d-inline-block">
                    <FaExchangeAlt className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="h4 text-center">Load Matching</h3>
                <p className="text-muted">
                  Connect carriers with available capacity to shippers with freight that needs to be moved.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className="card h-100 p-4">
                <div className="text-center mb-3">
                  <div className="icon-wrapper bg-primary-light rounded-circle p-3 d-inline-block">
                    <FaFileInvoiceDollar className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="h4 text-center">Quote Management</h3>
                <p className="text-muted">
                  Generate, send, and manage quotes with our streamlined pricing and negotiation system.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className="card h-100 p-4">
                <div className="text-center mb-3">
                  <div className="icon-wrapper bg-primary-light rounded-circle p-3 d-inline-block">
                    <FaComments className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="h4 text-center">Integrated Messaging</h3>
                <p className="text-muted">
                  Communicate directly with partners through our secure in-app messaging system.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className="card h-100 p-4">
                <div className="text-center mb-3">
                  <div className="icon-wrapper bg-primary-light rounded-circle p-3 d-inline-block">
                    <FaMobileAlt className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="h4 text-center">Mobile App</h3>
                <p className="text-muted">
                  Access all features on the go with our powerful mobile application for iOS and Android.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-5">
        <Container className="text-center">
          <h2>Ready to optimize your logistics operations?</h2>
          <p className="lead mb-4">
            Join thousands of carriers and shippers who trust TripLink for their freight management needs.
          </p>
          <Button variant="light" size="lg" onClick={handleShowRegisterModal}>
            Register Your Vehicle Today
          </Button>
        </Container>
      </section>

      <Footer />

      {/* Login Modal */}
      <Modal show={showLoginModal} onHide={handleCloseLoginModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Login to TripLink</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="loginEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="loginPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="rememberMe">
              <Form.Check type="checkbox" label="Remember me" />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">
                Login
              </Button>
            </div>
            <div className="text-center mt-3">
              <a href="#" className="text-decoration-none">Forgot password?</a>
            </div>
          </Form>
          <hr />
          <div className="text-center">
            <p>Don't have an account? <Button variant="link" className="p-0" onClick={handleSwitchToRegister}>Register now</Button></p>
          </div>
        </Modal.Body>
      </Modal>

      {/* Register Modal */}
      <Modal show={showRegisterModal} onHide={handleCloseRegisterModal} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Register Your Vehicle</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <h6 className="mb-3">Account Information</h6>
                <Form.Group className="mb-3" controlId="companyName">
                  <Form.Label>Company Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter company name" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="contactName">
                  <Form.Label>Contact Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter contact name" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="phone">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control type="tel" placeholder="Enter phone number" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="confirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" placeholder="Confirm password" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <h6 className="mb-3">Vehicle Information</h6>
                <Form.Group className="mb-3" controlId="vehicleType">
                  <Form.Label>Vehicle Type</Form.Label>
                  <Form.Select>
                    <option value="">Select vehicle type</option>
                    <option value="semi">Semi-Truck</option>
                    <option value="box">Box Truck</option>
                    <option value="flatbed">Flatbed</option>
                    <option value="refrigerated">Refrigerated</option>
                    <option value="tanker">Tanker</option>
                    <option value="other">Other</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3" controlId="licensePlate">
                  <Form.Label>License Plate</Form.Label>
                  <Form.Control type="text" placeholder="Enter license plate" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="vin">
                  <Form.Label>VIN</Form.Label>
                  <Form.Control type="text" placeholder="Enter VIN" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="make">
                  <Form.Label>Make</Form.Label>
                  <Form.Control type="text" placeholder="Enter make" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="model">
                  <Form.Label>Model</Form.Label>
                  <Form.Control type="text" placeholder="Enter model" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="year">
                  <Form.Label>Year</Form.Label>
                  <Form.Control type="number" placeholder="Enter year" min="1900" max="2025" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="capacity">
                  <Form.Label>Capacity (tons)</Form.Label>
                  <Form.Control type="number" placeholder="Enter capacity" step="0.1" />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3" controlId="termsCheck">
              <Form.Check 
                type="checkbox" 
                label={<>I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link></>} 
              />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">
                Register Vehicle
              </Button>
            </div>
          </Form>
          <hr />
          <div className="text-center">
            <p>Already have an account? <Button variant="link" className="p-0" onClick={handleSwitchToLogin}>Login</Button></p>
          </div>
        </Modal.Body>
      </Modal>

      {/* Demo Modal */}
      <Modal show={showDemoModal} onHide={handleCloseDemoModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Request a Demo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="demoName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="demoCompany">
              <Form.Label>Company Name</Form.Label>
              <Form.Control type="text" placeholder="Enter company name" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="demoEmail">
              <Form.Label>Business Email</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="demoPhone">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="tel" placeholder="Enter phone number" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="demoType">
              <Form.Label>I am a:</Form.Label>
              <Form.Select>
                <option value="">Select option</option>
                <option value="carrier">Carrier</option>
                <option value="shipper">Shipper</option>
                <option value="both">Both</option>
                <option value="other">Other</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3" controlId="demoMessage">
              <Form.Label>What are you most interested in?</Form.Label>
              <Form.Control as="textarea" rows={3} />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">
                Request Demo
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default LandingPage;
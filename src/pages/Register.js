import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const getPasswordStrengthLabel = (strength) => {
    if (strength < 25) return { label: 'Weak', variant: 'danger' };
    if (strength < 50) return { label: 'Fair', variant: 'warning' };
    if (strength < 75) return { label: 'Good', variant: 'info' };
    return { label: 'Strong', variant: 'success' };
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthInfo = getPasswordStrengthLabel(passwordStrength);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (passwordStrength < 50) {
      setError('Please choose a stronger password');
      return;
    }

    setLoading(true);

    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });
    
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6} xl={5}>
            <Card className="shadow-lg border-0" style={{ borderRadius: '15px' }}>
              <Card.Body className="p-5">
                {/* Header */}
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-dark mb-2">Create Account</h2>
                  <p className="text-muted">Join us to find your dream property</p>
                </div>
                
                {error && (
                  <Alert variant="danger" className="border-0" style={{ borderRadius: '10px' }}>
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </Alert>
                )}
                
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold text-dark">Full Name</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="border-0 shadow-sm"
                        style={{ 
                          borderRadius: '10px', 
                          padding: '12px 20px',
                          fontSize: '16px',
                          backgroundColor: '#f8f9fa'
                        }}
                        placeholder="Enter your full name"
                      />
                      <span 
                        className="position-absolute top-50 end-0 translate-middle-y me-3"
                        style={{ color: '#6c757d' }}
                      >
                        👤
                      </span>
                    </div>
                  </Form.Group>
                  
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold text-dark">Email Address</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border-0 shadow-sm"
                        style={{ 
                          borderRadius: '10px', 
                          padding: '12px 20px',
                          fontSize: '16px',
                          backgroundColor: '#f8f9fa'
                        }}
                        placeholder="Enter your email"
                      />
                      <span 
                        className="position-absolute top-50 end-0 translate-middle-y me-3"
                        style={{ color: '#6c757d' }}
                      >
                        📧
                      </span>
                    </div>
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold text-dark">Password</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="border-0 shadow-sm"
                        style={{ 
                          borderRadius: '10px', 
                          padding: '12px 20px',
                          fontSize: '16px',
                          backgroundColor: '#f8f9fa'
                        }}
                        placeholder="Create a strong password"
                      />
                      <Button
                        variant="link"
                        className="position-absolute top-50 end-0 translate-middle-y border-0 p-0 me-3"
                        style={{ textDecoration: 'none' }}
                        onClick={() => setShowPassword(!showPassword)}
                        type="button"
                      >
                        {showPassword ? '🙈' : '👁️'}
                      </Button>
                    </div>
                    {formData.password && (
                      <div className="mt-2">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <small className="text-muted">Password strength:</small>
                          <small className={`text-${strengthInfo.variant}`}>
                            {strengthInfo.label}
                          </small>
                        </div>
                        <ProgressBar 
                          variant={strengthInfo.variant} 
                          now={passwordStrength} 
                          style={{ height: '4px' }}
                        />
                      </div>
                    )}
                  </Form.Group>
                  
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold text-dark">Confirm Password</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        className="border-0 shadow-sm"
                        style={{ 
                          borderRadius: '10px', 
                          padding: '12px 20px',
                          fontSize: '16px',
                          backgroundColor: '#f8f9fa'
                        }}
                        placeholder="Confirm your password"
                      />
                      <Button
                        variant="link"
                        className="position-absolute top-50 end-0 translate-middle-y border-0 p-0 me-3"
                        style={{ textDecoration: 'none' }}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        type="button"
                      >
                        {showConfirmPassword ? '🙈' : '👁️'}
                      </Button>
                    </div>
                    {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                      <small className="text-danger mt-1 d-block">
                        Passwords do not match
                      </small>
                    )}
                  </Form.Group>
                  
                  <div className="d-grid mb-4">
                    <Button
                      variant="primary"
                      type="submit"
                      disabled={loading}
                      className="fw-semibold border-0 shadow-sm"
                      style={{ 
                        borderRadius: '10px', 
                        padding: '12px',
                        fontSize: '16px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </Button>
                  </div>
                </Form>
                
                <hr className="my-4" />
                
                <div className="text-center">
                  <p className="text-muted mb-0">
                    Already have an account?{' '}
                    <Link 
                      to="/login" 
                      className="text-decoration-none fw-semibold"
                      style={{ color: '#667eea' }}
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;

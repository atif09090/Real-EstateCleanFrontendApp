import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert, Carousel } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { propertiesAPI, favoritesAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  useEffect(() => {
    fetchProperty();
    if (isAuthenticated) {
      checkFavoriteStatus();
    }
  }, [id, isAuthenticated]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const response = await propertiesAPI.getPropertyById(id);
      setProperty(response.data);
    } catch (error) {
      setError('Failed to fetch property details');
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkFavoriteStatus = async () => {
    try {
      const response = await favoritesAPI.getFavorites();
      const favoriteIds = response.data.map(fav => fav.propertyId || fav.id);
      setIsFavorite(favoriteIds.includes(parseInt(id)));
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setFavoriteLoading(true);
    try {
      await favoritesAPI.toggleFavorite(id);
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <Container>
        <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  if (error || !property) {
    return (
      <Container>
        <Alert variant="danger">
          {error || 'Property not found'}
        </Alert>
        <Button variant="primary" onClick={() => navigate('/')}>
          Back to Properties
        </Button>
      </Container>
    );
  }

  return (
    <Container>
      <Row>
        <Col>
          <Button variant="outline-secondary" className="mb-3" onClick={() => navigate('/')}>
            ← Back to Properties
          </Button>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          {/* Image Carousel */}
          {property.imageUrls && property.imageUrls.length > 0 ? (
            <Carousel className="mb-4">
              {property.imageUrls.map((imageUrl, index) => (
                <Carousel.Item key={index}>
                  <img
                    className="d-block w-100"
                    src={imageUrl || `/placeholder.svg?height=400&width=600&query=house-${index}`}
                    alt={`${property.title} - Image ${index + 1}`}
                    style={{ height: '400px', objectFit: 'cover' }}
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          ) : (
            <img
              src="/cozy-suburban-house.png"
              alt={property.title}
              className="img-fluid mb-4"
              style={{ height: '400px', width: '100%', objectFit: 'cover' }}
            />
          )}

          {/* Property Description */}
          <Card>
            <Card.Body>
              <Card.Title>Description</Card.Title>
              <Card.Text>{property.description}</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Property Details Card */}
          <Card className="mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <Card.Title className="h4 mb-0">{property.title}</Card.Title>
                <Badge bg="primary">{property.listingType}</Badge>
              </div>

              <Card.Text className="text-muted mb-3">
                📍 {property.address}
              </Card.Text>

              <div className="mb-4">
                <div className="fw-bold text-success" style={{ fontSize: '2rem' }}>
                  {formatPrice(property.price)}
                </div>
              </div>

              {/* Property Features */}
              <Row className="mb-4">
                <Col xs={4} className="text-center">
                  <div className="fw-bold">{property.bedrooms}</div>
                  <small className="text-muted">Bedrooms</small>
                </Col>
                <Col xs={4} className="text-center">
                  <div className="fw-bold">{property.bathrooms}</div>
                  <small className="text-muted">Bathrooms</small>
                </Col>
                <Col xs={4} className="text-center">
                  <div className="fw-bold">{property.carSpots}</div>
                  <small className="text-muted">Parking</small>
                </Col>
              </Row>

              {/* Action Buttons */}
              <div className="d-grid gap-2">
                <Button variant="primary" size="lg">
                  Contact Agent
                </Button>
                
                {isAuthenticated && (
                  <Button
                    variant={isFavorite ? "danger" : "outline-danger"}
                    onClick={handleFavoriteToggle}
                    disabled={favoriteLoading}
                  >
                    {favoriteLoading ? 'Loading...' : (isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites')}
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>

          {/* Additional Info Card */}
          <Card>
            <Card.Body>
              <Card.Title>Property Information</Card.Title>
              <div className="mb-2">
                <strong>Listing Type:</strong> {property.listingType}
              </div>
              <div className="mb-2">
                <strong>Bedrooms:</strong> {property.bedrooms}
              </div>
              <div className="mb-2">
                <strong>Bathrooms:</strong> {property.bathrooms}
              </div>
              <div className="mb-2">
                <strong>Parking Spots:</strong> {property.carSpots}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PropertyDetail;

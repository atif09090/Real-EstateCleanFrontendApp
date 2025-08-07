import React, { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { favoritesAPI } from '../api/api';

const PropertyCard = ({ property, isFavorite = false, onFavoriteToggle }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  const handleViewDetails = () => {
    navigate(`/property/${property.id}`);
  };

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setFavoriteLoading(true);
    try {
      await favoritesAPI.toggleFavorite(property.id);
      if (onFavoriteToggle) {
        onFavoriteToggle(property.id);
      }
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

  return (
    <Card className="h-100 shadow-sm">
      <div style={{ height: '200px', overflow: 'hidden' }}>
        <Card.Img
          variant="top"
          src={property.imageUrls?.[0]}
          style={{ height: '100%', objectFit: 'cover' }}
          alt={property.title}
        />
      </div>
      
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h5 mb-0">{property.title}</Card.Title>
          <Badge bg="primary">{property.listingType}</Badge>
        </div>
        
        <Card.Text className="text-muted mb-2">
          📍 {property.address}
        </Card.Text>
        
        <div className="mb-3">
          <div className="fw-bold text-success fs-4">
            {formatPrice(property.price)}
          </div>
        </div>
        
        <div className="mb-3">
          <small className="text-muted">
            🛏️ {property.bedrooms} bed • 🚿 {property.bathrooms} bath • 🚗 {property.carSpots} parking
          </small>
        </div>
        
        <Card.Text className="text-muted small mb-3" style={{ 
          overflow: 'hidden', 
          textOverflow: 'ellipsis', 
          display: '-webkit-box', 
          WebkitLineClamp: 2, 
          WebkitBoxOrient: 'vertical' 
        }}>
          {property.description}
        </Card.Text>
        
        <div className="mt-auto d-flex gap-2">
          <Button 
            variant="primary" 
            className="flex-grow-1"
            onClick={handleViewDetails}
          >
            View Details
          </Button>
          
          {isAuthenticated && (
            <Button
              variant={isFavorite ? "danger" : "outline-danger"}
              onClick={handleFavoriteToggle}
              disabled={favoriteLoading}
            >
              {favoriteLoading ? '...' : (isFavorite ? '❤️' : '🤍')}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default PropertyCard;

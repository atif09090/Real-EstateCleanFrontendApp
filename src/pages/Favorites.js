import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { favoritesAPI } from '../api/api';
import PropertyCard from '../components/PropertyCard';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const response = await favoritesAPI.getFavorites();
      setFavorites(response.data);
    } catch (error) {
      setError('Failed to fetch favorites');
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = (propertyId) => {
    setFavorites(favorites.filter(fav => (fav.property?.id || fav.id) !== propertyId));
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

  return (
    <Container>
      <Row>
        <Col>
          <h2 className="mb-4">My Favorites ({favorites.length})</h2>
          
          {error && <Alert variant="danger">{error}</Alert>}
          
          {favorites.length === 0 ? (
            <Alert variant="info">
              You haven't added any properties to your favorites yet. 
              <br />
              Browse properties and click the heart icon to add them to your favorites!
            </Alert>
          ) : (
            <Row>
              {favorites.map((favorite) => {
                const property = favorite.property || favorite;
                return (
                  <Col md={6} lg={4} key={property.id} className="mb-4">
                    <PropertyCard
                      property={property}
                      isFavorite={true}
                      onFavoriteToggle={handleFavoriteToggle}
                    />
                  </Col>
                );
              })}
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Favorites;

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { propertiesAPI, favoritesAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';

const Search = () => {
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    title: '',
    city: '',
    minPrice: '',
    maxPrice: '',
    minBedrooms: '',
    maxBedrooms: '',
    propertyType: '',
  });

  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchProperties();
    if (isAuthenticated) {
      fetchFavorites();
    }
  }, [isAuthenticated]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await propertiesAPI.getAllProperties();
      setProperties(response.data);
    } catch (error) {
      setError('Failed to fetch properties');
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await favoritesAPI.getFavorites();
      setFavorites(response.data.map(fav => fav.propertyId || fav.id));
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      // Filter out empty values
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== '')
      );

      let response;
      if (Object.keys(activeFilters).length > 0) {
        response = await propertiesAPI.getPropertiesByFilters(activeFilters);
      } else {
        response = await propertiesAPI.getAllProperties();
      }
      
      setProperties(response.data);
    } catch (error) {
      setError('Failed to search properties');
      console.error('Error searching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setFilters({
      title: '',
      city: '',
      minPrice: '',
      maxPrice: '',
      minBedrooms: '',
      maxBedrooms: '',
      propertyType: '',
    });
    fetchProperties();
  };

  const handleFavoriteToggle = (propertyId) => {
    if (favorites.includes(propertyId)) {
      setFavorites(favorites.filter(id => id !== propertyId));
    } else {
      setFavorites([...favorites, propertyId]);
    }
  };

  if (loading && properties.length === 0) {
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
        <Col lg={3} className="mb-4">
          <Card>
            <Card.Header>
              <h5 className="mb-0">Search Filters</h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSearch}>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={filters.title}
                    onChange={handleFilterChange}
                    placeholder="Property title..."
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={filters.city}
                    onChange={handleFilterChange}
                    placeholder="City name..."
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Listing Type</Form.Label>
                  <Form.Select
                    name="listingType"
                    value={filters.listingType}
                    onChange={handleFilterChange}
                  >
                    <option value="">All Types</option>
                    <option value="Rent">Rent</option>
                    <option value="sale">Sale</option>
                  </Form.Select>
                </Form.Group>

                <Row>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Min Price</Form.Label>
                      <Form.Control
                        type="number"
                        name="minPrice"
                        value={filters.minPrice}
                        onChange={handleFilterChange}
                        placeholder="0"
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Max Price</Form.Label>
                      <Form.Control
                        type="number"
                        name="maxPrice"
                        value={filters.maxPrice}
                        onChange={handleFilterChange}
                        placeholder="Any"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Min Bedrooms</Form.Label>
                      <Form.Control
                        type="number"
                        name="minBedrooms"
                        value={filters.minBedrooms}
                        onChange={handleFilterChange}
                        placeholder="0"
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Max Bedrooms</Form.Label>
                      <Form.Control
                        type="number"
                        name="maxBedrooms"
                        value={filters.maxBedrooms}
                        onChange={handleFilterChange}
                        placeholder="Any"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Searching...' : 'Search'}
                  </Button>
                  <Button variant="outline-secondary" onClick={handleClearFilters}>
                    Clear Filters
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={9}>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Properties ({properties.length})</h2>
          </div>

          {properties.length === 0 ? (
            <Alert variant="info">
              No properties found. Try adjusting your search filters.
            </Alert>
          ) : (
            <Row>
              {properties.map((property) => (
                <Col md={6} xl={4} key={property.id} className="mb-4">
                  <PropertyCard
                    property={property}
                    isFavorite={favorites.includes(property.id)}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Search;

import React from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Favorites({ favorites, removeFromFavorites }) {
  if (favorites.length === 0) {
    return (
      <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh' }}>
        <Container className="text-center py-5">
          <div style={{ fontSize: '5rem' }}>💔</div>
          <h2 style={{ color: 'white', marginTop: '20px' }}>
            Избранное пусто
          </h2>
          <p style={{ color: '#aaa', fontSize: '1.1rem' }}>
            Добавляй фильмы в избранное и они появятся здесь
          </p>
          <Button
            as={Link}
            to="/catalog"
            size="lg"
            style={{ backgroundColor: '#e94560', border: 'none', marginTop: '20px' }}
          >
            🎬 Перейти в каталог
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh', paddingTop: '30px' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ color: 'white' }}>
            ❤️ Избранное
            <Badge
              style={{ backgroundColor: '#e94560', marginLeft: '10px', fontSize: '1rem' }}
            >
              {favorites.length}
            </Badge>
          </h2>
          <Button
            as={Link}
            to="/catalog"
            variant="outline-light"
          >
            + Добавить ещё
          </Button>
        </div>

        <Row>
          {favorites.map(movie => (
            <Col key={movie.id} xs={6} md={4} lg={3} className="mb-4">
              <Card style={{
                backgroundColor: '#1a1a2e',
                border: 'none',
                borderRadius: '10px',
                overflow: 'hidden',
                height: '100%'
              }}>
                <Link to={`/movie/${movie.id}`}>
                  <Card.Img
                    variant="top"
                    src={movie.poster}
                    style={{ height: '280px', objectFit: 'cover' }}
                  />
                </Link>
                <Card.Body style={{ color: 'white' }}>
                  <Card.Title style={{ fontSize: '0.95rem' }}>
                    {movie.title}
                  </Card.Title>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Badge bg="secondary">{movie.genre}</Badge>
                    <span style={{ color: '#e94560' }}>⭐ {movie.rating}</span>
                  </div>
                  <Button
                    className="w-100"
                    onClick={() => removeFromFavorites(movie.id)}
                    variant="outline-danger"
                    size="sm"
                  >
                    🗑️ Удалить
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Favorites;
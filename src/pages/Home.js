import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import movies from '../data/movies';

function Home() {
  return (
    <div>
      {/* Главный баннер */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        color: 'white'
      }}>
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <h1 style={{ fontSize: '3rem', fontWeight: 'bold' }}>
                🎬 Добро пожаловать в <span style={{ color: '#e94560' }}>CineWave</span>
              </h1>
              <p style={{ fontSize: '1.2rem', marginTop: '20px', color: '#ccc' }}>
                Лучшие фильмы и сериалы в одном месте. Ищи, добавляй в избранное и наслаждайся!
              </p>
              <div className="mt-4">
                <Button
                  as={Link}
                  to="/catalog"
                  size="lg"
                  style={{ backgroundColor: '#e94560', border: 'none', marginRight: '15px' }}
                >
                  Смотреть каталог
                </Button>
                <Button
                  as={Link}
                  to="/favorites"
                  size="lg"
                  variant="outline-light"
                >
                  Моё избранное
                </Button>
              </div>
            </Col>
            <Col md={5} className="text-center mt-4 mt-md-0">
              <div style={{ fontSize: '8rem' }}>🎥</div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Популярные фильмы */}
      <div style={{ backgroundColor: '#0f0f0f', padding: '60px 0' }}>
        <Container>
          <h2 style={{ color: 'white', marginBottom: '30px' }}>
            🔥 Популярные фильмы
          </h2>
          <Row>
            {movies.slice(0, 4).map(movie => (
              <Col key={movie.id} xs={6} md={3} className="mb-4">
                <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    borderRadius: '10px',
                    overflow: 'hidden',
                    transition: 'transform 0.3s',
                    cursor: 'pointer'
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      style={{ width: '100%', height: '300px', objectFit: 'cover' }}
                    />
                    <div style={{ backgroundColor: '#1a1a2e', padding: '10px' }}>
                      <p style={{ color: 'white', margin: 0, fontWeight: 'bold' }}>
                        {movie.title}
                      </p>
                      <p style={{ color: '#e94560', margin: 0 }}>
                        ⭐ {movie.rating}
                      </p>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <Button
              as={Link}
              to="/catalog"
              style={{ backgroundColor: '#e94560', border: 'none' }}
              size="lg"
            >
              Все фильмы →
            </Button>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Home;
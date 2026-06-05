import React from 'react';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import movies from '../data/movies';

function MovieDetail({ addToFavorites, favorites }) {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  const isFavorite = favorites.some(f => f.id === movie?.id);

  if (!movie) {
    return (
      <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh' }}>
        <Container className="text-center py-5">
          <h2 style={{ color: 'white' }}>😢 Фильм не найден</h2>
          <Button as={Link} to="/catalog" style={{ backgroundColor: '#e94560', border: 'none' }}>
            Вернуться в каталог
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh', paddingTop: '40px' }}>
      <Container>
        {/* Кнопка назад */}
        <Button
          as={Link}
          to="/catalog"
          variant="outline-light"
          className="mb-4"
        >
          ← Назад в каталог
        </Button>

        <Row>
          {/* Постер */}
          <Col md={4} className="mb-4">
            <img
              src={movie.poster}
              alt={movie.title}
              style={{
                width: '100%',
                borderRadius: '15px',
                boxShadow: '0 10px 40px rgba(233, 69, 96, 0.3)'
              }}
            />
          </Col>

          {/* Информация */}
          <Col md={8}>
            <h1 style={{ color: 'white', fontWeight: 'bold' }}>
              {movie.title}
            </h1>

            <div className="my-3" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Badge style={{ backgroundColor: '#e94560', fontSize: '1rem', padding: '8px 15px' }}>
                {movie.genre}
              </Badge>
              <Badge bg="secondary" style={{ fontSize: '1rem', padding: '8px 15px' }}>
                📅 {movie.year}
              </Badge>
              <Badge bg="warning" text="dark" style={{ fontSize: '1rem', padding: '8px 15px' }}>
                ⭐ {movie.rating}
              </Badge>
            </div>

            <p style={{
              color: '#ccc',
              fontSize: '1.1rem',
              lineHeight: '1.8',
              marginTop: '20px'
            }}>
              {movie.description}
            </p>

            <div className="mt-4">
              <Button
                size="lg"
                onClick={() => addToFavorites(movie)}
                disabled={isFavorite}
                style={{
                  backgroundColor: isFavorite ? '#555' : '#e94560',
                  border: 'none',
                  marginRight: '15px'
                }}
              >
                {isFavorite ? '✅ Уже в избранном' : '❤️ Добавить в избранное'}
              </Button>

              <Button
                size="lg"
                variant="outline-light"
                as={Link}
                to="/catalog"
              >
                🎬 Все фильмы
              </Button>
            </div>
          </Col>
        </Row>

        {/* Похожие фильмы */}
        <div className="mt-5">
          <h3 style={{ color: 'white', marginBottom: '20px' }}>
            🎯 Похожие фильмы
          </h3>
          <Row>
            {movies
              .filter(m => m.genre === movie.genre && m.id !== movie.id)
              .slice(0, 4)
              .map(m => (
                <Col key={m.id} xs={6} md={3} className="mb-3">
                  <Link to={`/movie/${m.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{
                      borderRadius: '10px',
                      overflow: 'hidden',
                      transition: 'transform 0.3s'
                    }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      <img
                        src={m.poster}
                        alt={m.title}
                        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                      />
                      <div style={{ backgroundColor: '#1a1a2e', padding: '8px' }}>
                        <p style={{ color: 'white', margin: 0, fontSize: '0.9rem' }}>
                          {m.title}
                        </p>
                        <p style={{ color: '#e94560', margin: 0, fontSize: '0.85rem' }}>
                          ⭐ {m.rating}
                        </p>
                      </div>
                    </div>
                  </Link>
                </Col>
              ))}
          </Row>
        </div>
      </Container>
    </div>
  );
}

export default MovieDetail;
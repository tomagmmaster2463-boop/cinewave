import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import movies from '../data/movies';

function Catalog({ addToFavorites, favorites }) {
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Все');

  const genres = ['Все', ...new Set(movies.map(m => m.genre))];

  const filtered = movies.filter(movie => {
    const matchSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchGenre = selectedGenre === 'Все' || movie.genre === selectedGenre;
    return matchSearch && matchGenre;
  });

  const isFavorite = (id) => favorites.some(f => f.id === id);

  return (
    <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh', paddingTop: '30px' }}>
      <Container>
        <h2 style={{ color: 'white', marginBottom: '30px' }}>🎬 Каталог фильмов</h2>

        {/* Поиск */}
        <Form.Control
          type="text"
          placeholder="🔍 Поиск фильма..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            backgroundColor: '#1a1a2e',
            border: '1px solid #e94560',
            color: 'white',
            marginBottom: '20px',
            padding: '12px'
          }}
        />

        {/* Фильтр по жанрам */}
        <div className="mb-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {genres.map(genre => (
            <Button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              style={{
                backgroundColor: selectedGenre === genre ? '#e94560' : '#1a1a2e',
                border: '1px solid #e94560',
                color: 'white'
              }}
            >
              {genre}
            </Button>
          ))}
        </div>

        {/* Результат поиска */}
        <p style={{ color: '#aaa', marginBottom: '20px' }}>
          Найдено: {filtered.length} фильмов
        </p>

        {/* Карточки фильмов */}
        <Row>
          {filtered.length === 0 ? (
            <Col>
              <p style={{ color: 'white', textAlign: 'center', fontSize: '1.5rem' }}>
                😢 Ничего не найдено
              </p>
            </Col>
          ) : (
            filtered.map(movie => (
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
                    <Card.Title style={{ fontSize: '0.95rem' }}>{movie.title}</Card.Title>
                    <div className="d-flex justify-content-between align-items-center">
                      <Badge bg="secondary">{movie.genre}</Badge>
                      <span style={{ color: '#e94560' }}>⭐ {movie.rating}</span>
                    </div>
                    <Button
                      className="w-100 mt-2"
                      onClick={() => addToFavorites(movie)}
                      style={{
                        backgroundColor: isFavorite(movie.id) ? '#555' : '#e94560',
                        border: 'none',
                        fontSize: '0.85rem'
                      }}
                      disabled={isFavorite(movie.id)}
                    >
                      {isFavorite(movie.id) ? '✅ В избранном' : '❤️ В избранное'}
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      </Container>
    </div>
  );
}

export default Catalog;
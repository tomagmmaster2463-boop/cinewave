import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

function AppNavbar({ favoritesCount }) {
  const location = useLocation();

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          🎬 CineWave
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              as={Link}
              to="/"
              active={location.pathname === '/'}
            >
              Главная
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/catalog"
              active={location.pathname === '/catalog'}
            >
              Каталог
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/favorites"
              active={location.pathname === '/favorites'}
            >
              Избранное{' '}
              {favoritesCount > 0 && (
                <Badge bg="danger">{favoritesCount}</Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
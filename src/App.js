import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import MovieDetail from './pages/MovieDetail';
import Favorites from './pages/Favorites';

function App() {
  const [favorites, setFavorites] = React.useState([]);

  const addToFavorites = (movie) => {
    if (!favorites.find(f => f.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFromFavorites = (id) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  return (
    <Router>
      <Navbar favoritesCount={favorites.length} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={
          <Catalog
            addToFavorites={addToFavorites}
            favorites={favorites}
          />}
        />
        <Route path="/movie/:id" element={
          <MovieDetail
            addToFavorites={addToFavorites}
            favorites={favorites}
          />}
        />
        <Route path="/favorites" element={
          <Favorites
            favorites={favorites}
            removeFromFavorites={removeFromFavorites}
          />}
        />
      </Routes>
    </Router>
  );
}

export default App;
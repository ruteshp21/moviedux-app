import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Footer from './component/Footer'
import Header from './component/Header'
import MoviesGrid from './component/MoviesGrid'
import './styles.css'
import Wishlist from './component/Wishlist'

function App() {
  const[movies, setMovies] = useState([]);
  
  useEffect(() => {
        fetch("movies.json")
        .then(response => response.json())
        .then(data => setMovies(data));
    }, [])

  return (
    <div className='App'>

      <div className='container'>
        <Header />
        <Router>
          <nav>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/wishlist">Wishlist</Link>
              </li>
            </ul>
          </nav>
          <Routes>
            <Route path="/" element={<MoviesGrid movies={movies}/>} />
            <Route path="/wishlist" element={<Wishlist movies={movies}/>} />
          </Routes>
        </Router>
      </div>

      <Footer />
    </div>
  )
}

export default App

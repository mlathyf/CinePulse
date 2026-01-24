import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import NavBar from "./components/NavBar";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const BASE_URL = "https://api.themoviedb.org/3/movie/popular";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}`);
        const data = await response.json();
        setMovies(data.results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movies: ", error);
        setLoading(false);
      }
    };

    fetchMovies();
  }, [API_KEY]);

  return (
    <div className="bg-slate-700 min-h-screen">
      <NavBar />

      {loading ? (
        <div className="flex justify-center mt-20 text-white animate-pulse">
          Loading Movies...
        </div>
      ) : (
        <main className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {/* Using () instead of {} for implicit return */}
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </main>
      )}
    </div>
  );
}

export default App;

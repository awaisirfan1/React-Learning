
import { useEffect, useRef, useState } from "react";
import MovieList from "../components/MovieList";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const fetchMovies = async (query) => {
    setLoading(true);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=6c343482&s=${encodeURIComponent(query)}`
      );

      const data = await res.json();

      setMovies(data.Search || []);
    } catch (error) {
      console.log("Error fetching movies:", error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadMovies = async () => {
      await fetchMovies("Avengers");
    };

    loadMovies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const query = inputRef.current.value.trim();

    if (query) {
      fetchMovies(query);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch}>
        <input
          ref={inputRef}
          className="searchInput"
          placeholder="Search for a movie..."
        />

        <button type="submit">Search 🔎</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <MovieList movies={movies} />
      )}
    </div>
  );
};

export default Home;



// import { useEffect, useRef, useState } from "react";
// import MovieList from "../components/MovieList";

// const Home = () => {
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const inputRef = useRef();

//   useEffect(() => {
//     const fetchMovies = async (query) => {
//       setLoading(true);
//       const res = await fetch(
//         `http://www.omdbapi.com/?apikey=6c343482&s=${query}`,
//       );
//       const data = await res.json();
//       console.log(data);
//       setMovies(data.Search || []);
//       setLoading(false);
//     };

//     fetchMovies("Avengers");
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const query = inputRef.current.value.trim();
//     if (query) fetchMovies(query);
//   };
//   return (
//     <div className="home">
//       <form onSubmit={handleSearch}>
//         <input
//           ref={inputRef}
//           className="searchInput"
//           placeholder="Search for a movie..."
//         />
//         <button type="submit">Search 🔎</button>
//       </form>
//       {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
//     </div>
//   );
// };

// export default Home;

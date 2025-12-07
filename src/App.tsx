import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./page/Home";
import RQSuperheroPage from "./page/RQSuperhero";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import RQMovieDetailPage from "./page/RQMovieDetail";
import RQDynamicParallelPage from "./page/DynamicParallel";
import DependentQueriesPage from "./page/DependentQueries";
import RQMoviesPage from "./page/RQMovies";
import PaginatedQueriesPage from "./page/PaginatedQueries";
import InfiniteQueries from "./page/InfiniteQueries";

const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {/* Navigation Bar */}
        <nav style={{ padding: "1rem", background: "#f0f0f0" }}>
          <Link to="/" style={{ marginRight: "1rem" }}>
            Home
          </Link>
          <Link to="/rqsuperhero" style={{ marginRight: "1rem" }}>
            Superhero
          </Link>
          <Link to="/rqmovies" style={{ marginRight: "1rem" }}>
            Movies
          </Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rqsuperhero" element={<RQSuperheroPage />} />
          <Route path="/rqmovies" element={<RQMoviesPage />} />
          <Route path="/rqmovies/:movieId" element={<RQMovieDetailPage />} />
          <Route
            path="/rq-dynamic-parallel"
            element={<RQDynamicParallelPage movieIds={[1, 3]} />}
          />
          <Route
            path="/dependent-queries"
            element={<DependentQueriesPage email="merocharts@gmail.com" />}
          />
          <Route path="/paginated-queries" element={<PaginatedQueriesPage />} />
          <Route path="/infinite-queries" element={<InfiniteQueries />} />
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
    </QueryClientProvider>
  );
}

export default App;

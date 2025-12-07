import { useMovieData } from "../hooks/useMovieData";
import { Link } from "react-router-dom";

const RQMoviesPage = () => {
  const { isLoading, data, isError, error, isFetching, refetch } =
    useMovieData();

  console.log({ isLoading, isFetching });
  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  console.log({ data });
  return (
    <div>
      <h2>Movie page</h2>
      <button onClick={() => refetch()}>Fetch Movies</button>

      {data?.map((movie) => {
        return (
          <div key={movie.id}>
            <Link to={`/rqmovies/${movie.id}`}>{movie.name}</Link>
          </div>
        );
      })}
    </div>
  );
};

export default RQMoviesPage;

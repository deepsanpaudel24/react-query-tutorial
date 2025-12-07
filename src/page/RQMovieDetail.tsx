import { useMovieDataById } from "../hooks/useMovieData";
import { useParams } from "react-router-dom";
const RQMovieDetailPage = () => {
  const { movieId } = useParams();
  const { isLoading, data, isError, error } = useMovieDataById(movieId);

  if (isLoading) {
    return <h2>Loading....</h2>;
  }
  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <div>
      {data?.name}-{data?.rating}
    </div>
  );
};

export default RQMovieDetailPage;

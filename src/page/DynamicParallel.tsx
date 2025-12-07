import { useQueries } from "@tanstack/react-query";
import axios from "axios";

const getMovieById = ({ queryKey }) => {
  const movieId = queryKey[1];

  return axios.get(`http://localhost:4000/movies/${movieId}`);
};
type Props = { movieIds: number[] };

const RQDynamicParallelPage = ({ movieIds }: Props) => {
  const queryResults = useQueries({
    queries: movieIds.map((id) => ({
      queryKey: ["movie", id],
      queryFn: getMovieById,
    })),
  });

  return (
    <div>
      {queryResults.map((qr, index) => {
        if (qr.isLoading)
          return <p key={index}>Loading movie {movieIds[index]}...</p>;
        if (qr.isError)
          return <p key={index}>Error loading movie {movieIds[index]}</p>;
        return <div key={index}>{qr.data?.data.name}</div>;
      })}
    </div>
  );
};

export default RQDynamicParallelPage;

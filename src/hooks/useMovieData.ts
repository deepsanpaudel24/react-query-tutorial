import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const getMovies = () => {
  return axios.get("http://localhost:4000/movies");
};

//choose any method
// const getMovieById = (movieId: string) => {
//   return axios.get(`http://localhost:4000/movies/${movieId}`);
// };

const getMovieById = ({ queryKey }) => {
  const movieId = queryKey[1];

  return axios.get(`http://localhost:4000/movies/${movieId}`);
};

export const useMovieData = () => {
  return useQuery({
    queryKey: ["movie"],
    queryFn: getMovies,
    enabled: false,
    select: (data) => {
      //select is used for data transformation
      const movieList = data.data.map((movie) => ({ ...movie }));
      return movieList;
    },
  });
};

// export const useMovieDataById = (movieId: string) => {
//   return useQuery({
//     queryKey: ["movie", movieId],
//     queryFn: () => getMovieById(movieId),
//   });
// };

// export const useMovieDataById = (movieId: string) => {
//   return useQuery({
//     queryKey: ["movie", movieId],
//     queryFn: getMovieById,
//   });
// };

export const useMovieDataById = (movieId: string) => {
  const queryClient = useQueryClient(); //this queryClient instance has access to query cache
  return useQuery({
    queryKey: ["movie", movieId],
    queryFn: getMovieById,
    select: (res) => res.data,

    // 👇 seed from cached movie list if present
    initialData: () => {
      // assume you have a list query with key ['movie']
      const movies = queryClient.getQueryData(["movie"]);
      return movies?.data?.find((m) => m.id === movieId);
    },
  });
};

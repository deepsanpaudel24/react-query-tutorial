import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const addSuperHero = async (hero) => {
  const { data } = await axios.post("http://localhost:4000/superheroesss", hero);
  if (!data) {
    throw new Error("Invalid response: missing hero ID");
  }
  return data;
};
// export const useAddSuperHeroData = () => {
//   const querClient = useQueryClient();
//   return useMutation({
//     mutationFn: addSuperHero,
//     onSuccess: () => {
//       querClient.invalidateQueries({ queryKey: ["super-heroes"] });
//     },
//   });
// };

// export const useAddSuperHeroData = () => {
//   const querClient = useQueryClient();
//   return useMutation({
//     mutationFn: addSuperHero,
//     onSuccess: (data) => {
//       querClient.setQueryData(["super-heroes"], (oldQueryData: []) => {
//         return [...oldQueryData, data];
//       });
//     },
//   });
// };

export const useAddSuperHeroData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addSuperHero,
    onMutate: async (newHero) => {
      await queryClient.cancelQueries({ queryKey: ["super-heroes"] });
      const previousHeroes = queryClient.getQueryData(["super-heroes"]);
      queryClient.setQueryData(["super-heroes"], (oldQueryData: []) => {
        return [...oldQueryData, { ...newHero, id: Math.random() }] // temp id];
      });
      return {previousHeroes}
    },
    onError: (_err, _newHero,context) => {
        if (context?.previousHeroes) {
            queryClient.setQueryData(["super-heroes"], context.previousHeroes);
          }
    },
    onSettled: () => {
        queryClient.invalidateQueries({queryKey:["super-heroes"]})
    },
  });
};

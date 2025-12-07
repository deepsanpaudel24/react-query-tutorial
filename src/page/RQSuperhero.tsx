import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useAddSuperHeroData } from "../hooks/useSuperheroData";

const getSuperheros = async () => {
  const { data } = await axios.get("http://localhost:4000/superheroes");
  if (!data) {
    throw new Error("No data found");
  }
  return data;
};

const RQSuperheroPage = () => {
  const [name, setName] = useState("");
  const [universe, setUniverse] = useState("");
  const [power, setPower] = useState("");

  // query
  const {
    isLoading: isQueryLoading,
    data,
    isError: isQueryError,
    error: queryError,
    isFetching,
  } = useQuery({
    queryKey: ["super-heroes"],
    queryFn: getSuperheros,
  });

  // mutation
  const {
    mutate: addHero,
    isPending: isMutationPending,
    isError: isMutationError,
    error: mutationError,
  } = useAddSuperHeroData();

  const handleAddHeroClick = () => {
    const heroPayload = { name, universe, power };
    addHero(heroPayload);
  };

  if (isQueryLoading) {
    return <h2>Loading superheroes...</h2>;
  }

  if (isQueryError) {
    return <h2>{queryError.message}</h2>;
  }

  return (
    <div>
      <h2>RQSuperhero page</h2>
      <div>
        <input
          type="text"
          placeholder="Hero name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Universe"
          value={universe}
          onChange={(e) => setUniverse(e.target.value)}
        />
        <input
          type="text"
          placeholder="Power"
          value={power}
          onChange={(e) => setPower(e.target.value)}
        />

        <button onClick={handleAddHeroClick} disabled={isMutationPending}>
          {isMutationPending ? "Adding..." : "Add Hero"}
        </button>
        {isMutationError && (
          <p style={{ color: "red" }}>{mutationError.message}</p>
        )}
      </div>

      <div>
        {data?.map((hero) => (
          <div key={hero.id}>{hero.name}</div>
        ))}
        {isFetching && <span> Refreshing...</span>}
      </div>
    </div>
  );
};

export default RQSuperheroPage;

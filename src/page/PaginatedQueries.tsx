import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Color {
  id: number;
  name: string;
  hex: string;
  rgb: string;
}

const PAGE_SIZE = 2;

const fetchColors = async (page: number) => {
  const res = await axios.get<Color[]>("http://localhost:4000/colors", {
    params: { _limit: PAGE_SIZE, _page: page },
  });
  const total = Number(res.headers["x-total-count"] ?? 0);
  return {
    colors: res.data,
    total,
  };
};

export default function PaginatedQueriesPage() {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, isFetching, isPlaceholderData } =
    useQuery({
      queryKey: ["colors", page],
      queryFn: () => fetchColors(page),
      placeholderData: (prev) => prev,
    });

  if (isLoading) return <p>Loading colors...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  const colors = data?.colors ?? [];
  const total = data?.total ?? 0;
  const hasMore = page * PAGE_SIZE < total;

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {colors.map((color) => (
          <div
            key={color.id}
            style={{
              width: "150px",
              padding: "1rem",
              border: "1px solid #ccc",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                backgroundColor: color.hex,
                height: "50px",
                borderRadius: "4px",
                marginBottom: "0.5rem",
              }}
            />
            <p>{color.name}</p>
            <p>{color.hex}</p>
            <p>{color.rgb}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
        <span>Page: {page}</span>
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1 || isFetching}
        >
          Previous
        </button>
        <button
          onClick={() => !isPlaceholderData && hasMore && setPage((p) => p + 1)}
          disabled={isPlaceholderData || !hasMore}
        >
          Next
        </button>
        {isFetching && <span> Loading...</span>}
      </div>
    </div>
  );
}

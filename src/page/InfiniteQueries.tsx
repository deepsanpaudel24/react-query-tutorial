import React, { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

interface Color {
  id: number;
  name: string;
  hex: string;
  rgb: string;
}

const PAGE_SIZE = 2;

const fetchColors = async (
  context
): Promise<{ data: Color[]; nextPage?: number }> => {
  const { pageParam = 1 } = context;
  console.log({ context });
  const res = await axios.get<Color[]>("http://localhost:4000/colors", {
    params: { _limit: PAGE_SIZE, _page: pageParam },
  });

  // total count is returned only if you're using json-server@0.17.x
  const total = Number(res.headers["x-total-count"] ?? 0);
  const nextPage = pageParam * PAGE_SIZE < total ? pageParam + 1 : undefined;

  return { data: res.data, nextPage };
};
export default function InfiniteQueries() {
  const {
    data,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetching,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["colors"],
    queryFn: fetchColors,
    initialPageParam: 1,
    getNextPageParam: (lastPage, _pages) => lastPage.nextPage,
  });

  if (isLoading) return <p>Loading colors...</p>;
  if (isError) return <p>Error: {error.message}</p>;
  //   const colors = data?.pages.flatMap((page) => page.data) ?? [];
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {data?.pages.map((group, i) => (
          <React.Fragment key={i}>
            {group.data.map((color) => (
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
          </React.Fragment>
        ))}
      </div>

      <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetching}
        >
          {isFetchingNextPage
            ? "Loading more..."
            : hasNextPage
            ? "Load More"
            : "Nothing more to load"}
        </button>
      </div>
      <div>{isFetching && !isFetchingNextPage ? "Fetching..." : null}</div>
    </div>
  );
}

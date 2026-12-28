import "../../config/env.ts";

const apiKey = process.env.OMDB_API_KEY;

export const getMedia = async (search: string) => {
  const res = await fetch(
    `http://www.omdbapi.com/?apikey=${apiKey}&t=${search}&plot=full`,
  );
  if (!res.ok) {
    throw new Error(`Error: ${res.status}`);
  }
  const data = await res.json();
  return data;
};

const results = await getMedia("Avengers Endgame");
console.log(results);

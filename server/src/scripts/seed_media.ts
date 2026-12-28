import { isNotNull } from "drizzle-orm";
import { readFileSync } from "node:fs";
import { parse } from "csv-parse/sync";
import { db } from "../index.ts";
import { media } from "../db/schema.ts";
import type { MovieLensLink } from "../types/movielens.ts";
import "../../config/env.ts";

export const seed_media = async () => {
  const key = process.env.OMDB_API_KEY;
  if (!key) throw new Error("Missing OMDB_API_KEY");

  const csv = readFileSync(
    new URL("../../data/sorted_links.csv", import.meta.url),
  );
  const links: MovieLensLink[] = parse(csv, { columns: true });

  const existing = await db
    .select({ movieId: media.movieLensId })
    .from(media)
    .where(isNotNull(media.title));
  const completed = new Set(existing.map((row) => row.movieId));

  for (const link of links) {
    const movieId = Number(link.movieId);
    if (completed.has(movieId)) continue;
    console.log(`INSERTING ${link.imdbId}`);
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${key}&i=tt${link.imdbId}&plot=full`,
    );
    if (!res.ok) {
      const error = await res.json().catch(() => null);
      if (error?.Error === "Request limit reached!") {
        throw new Error(
          "OMDb request limit reached. Rerun after your quota resets.",
        );
      }
      if (error?.Error === "Invalid API key!") {
        throw new Error("OMDb rejected your API key. Check OMDB_API_KEY.");
      }
      throw new Error(`OMDb HTTP ${res.status} for tt${link.imdbId}`);
    }
    const data = await res.json();
    if (data.Response === "False") {
      if (
        data.Error === "Movie not found!" ||
        data.Error === "Incorrect IMDb ID!"
      ) {
        console.warn(link.imdbId, data.Error);
        continue;
      }

      throw new Error(data.Error);
    }
    if (
      !data.Title ||
      data.imdbID !== "tt" + link.imdbId ||
      !["movie", "series", "episode"].includes(data.Type)
    ) {
      console.warn("Unexpected OMDb response for", link.imdbId);
      continue;
    }

    const metadata = {
      title: data.Title,
      releaseYear: parseInt(data.Year) || null,
      endYear: parseInt(data.Year?.split(/[–-]/)[1]) || null,
      contentRating: data.Rated === "N/A" ? null : data.Rated,
      releaseDate: Number.isFinite(Date.parse(data.Released + " UTC"))
        ? new Date(data.Released + " UTC").toISOString().slice(0, 10)
        : null,
      runtimeMinutes: parseInt(data.Runtime) || null,
      genres: data.Genre === "N/A" ? null : data.Genre?.split(", "),
      directors: data.Director === "N/A" ? null : data.Director?.split(", "),
      writers: data.Writer === "N/A" ? null : data.Writer?.split(", "),
      actors: data.Actors === "N/A" ? null : data.Actors?.split(", "),
      plot: data.Plot === "N/A" ? null : data.Plot,
      languages: data.Language === "N/A" ? null : data.Language?.split(", "),
      countries: data.Country === "N/A" ? null : data.Country?.split(", "),
      awards: data.Awards === "N/A" ? null : data.Awards,
      posterUrl: data.Poster === "N/A" ? null : data.Poster,
      ratings: data.Ratings ?? null,
      metascore:
        data.Metascore && data.Metascore !== "N/A"
          ? Number(data.Metascore)
          : null,
      imdbRating: data.imdbRating === "N/A" ? null : data.imdbRating,
      imdbVotes:
        data.imdbVotes && data.imdbVotes !== "N/A"
          ? Number(data.imdbVotes.replaceAll(",", ""))
          : null,
      type: data.Type,
      dvdReleaseDate: Number.isFinite(Date.parse(data.DVD + " UTC"))
        ? new Date(data.DVD + " UTC").toISOString().slice(0, 10)
        : null,
      boxOfficeUsd:
        data.BoxOffice && data.BoxOffice !== "N/A"
          ? Number(data.BoxOffice.replace("$", "").replaceAll(",", ""))
          : null,
      production: data.Production === "N/A" ? null : data.Production,
      website: data.Website === "N/A" ? null : data.Website,
      totalSeasons: parseInt(data.totalSeasons) || null,
    };
    await db
      .insert(media)
      .values({
        imdbId: link.imdbId,
        movieLensId: movieId,
        ...metadata,
      })
      .onConflictDoUpdate({
        target: media.movieLensId,
        set: metadata,
      });
    console.log("SAVED", movieId, data.Title);
  }
};

try {
  await seed_media();
  console.log("Seeding complete!");
} finally {
  await db.$client.end();
}

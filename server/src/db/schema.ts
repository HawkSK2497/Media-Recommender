import {
  pgTable,
  pgEnum,
  integer,
  bigint,
  varchar,
  text,
  numeric,
  jsonb,
  date,
  timestamp,
} from "drizzle-orm/pg-core";

export const mediaType = pgEnum("media_type", ["movie", "series", "episode"]);

export const users = pgTable("users", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  username: text("username").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const media = pgTable("media", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: text("title").notNull(),
  releaseYear: integer("release_year"),
  endYear: integer("end_year"),
  contentRating: varchar("content_rating", { length: 20 }),
  releaseDate: date("release_date"),
  runtimeMinutes: integer("runtime_minutes"),
  genres: text("genres").array(),
  directors: text("directors").array(),
  writers: text("writers").array(),
  actors: text("actors").array(),
  plot: text("plot"),
  languages: text("languages").array(),
  countries: text("countries").array(),
  awards: text("awards"),
  posterUrl: text("poster_url"),
  ratings: jsonb("ratings").$type<{ Source: string; Value: string }[]>(),
  metascore: integer("metascore"),
  imdbRating: numeric("imdb_rating", { precision: 3, scale: 1 }),
  imdbVotes: integer("imdb_votes"),
  imdbId: text("imdb_id").notNull().unique(),
  type: mediaType("type").notNull(),
  dvdReleaseDate: date("dvd_release_date"),
  boxOfficeUsd: bigint("box_office_usd", { mode: "number" }),
  production: text("production"),
  website: text("website"),
  totalSeasons: integer("total_seasons"),
  movieLensId: integer("movielens_id").unique(),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

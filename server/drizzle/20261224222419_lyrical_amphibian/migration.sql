CREATE TYPE "media_type" AS ENUM('movie', 'series', 'episode');--> statement-breakpoint
CREATE TABLE "media" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "media_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"title" text NOT NULL,
	"release_year" integer,
	"end_year" integer,
	"content_rating" varchar(20),
	"release_date" date,
	"runtime_minutes" integer,
	"genres" text[],
	"directors" text[],
	"writers" text[],
	"actors" text[],
	"plot" text,
	"languages" text[],
	"countries" text[],
	"awards" text,
	"poster_url" text,
	"ratings" jsonb,
	"metascore" integer,
	"imdb_rating" numeric(3,1),
	"imdb_votes" integer,
	"imdb_id" varchar(20) UNIQUE,
	"type" "media_type" NOT NULL,
	"dvd_release_date" date,
	"box_office_usd" bigint,
	"production" text,
	"website" text,
	"total_seasons" integer,
	"movielens_id" integer UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"username" text NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

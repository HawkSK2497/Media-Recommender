ALTER TABLE "media" ALTER COLUMN "title" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "media" ALTER COLUMN "imdb_id" SET DATA TYPE numeric USING "imdb_id"::numeric;--> statement-breakpoint
ALTER TABLE "media" ALTER COLUMN "type" DROP NOT NULL;
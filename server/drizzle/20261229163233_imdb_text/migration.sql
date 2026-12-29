ALTER TABLE "media" ALTER COLUMN "title" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "media" ALTER COLUMN "imdb_id" SET DATA TYPE text USING CASE
  WHEN "imdb_id" IS NULL THEN NULL
  ELSE 'tt' || lpad("imdb_id"::text, greatest(7, length("imdb_id"::text)), '0')
END;--> statement-breakpoint
ALTER TABLE "media" ALTER COLUMN "imdb_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "media" ALTER COLUMN "type" SET NOT NULL;

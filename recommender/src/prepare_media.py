import pandas as pd
from pathlib import Path

data_dir = Path(__file__).resolve().parents[2] / "server" / "data"

# Read IMDb datasets
basics = pd.read_csv(
    data_dir / "title.basics.tsv.gz",
    sep="\t",
    usecols=["tconst", "titleType", "primaryTitle", "startYear", "isAdult"],
    na_values=r"\N",
    low_memory=False
)

ratings = pd.read_csv(
    data_dir / "title.ratings.tsv.gz",
    sep="\t"
)

# Read MovieLens IDs
links = pd.read_csv(
    data_dir / "links.csv",
    dtype={"imdbId": str}
)

# Match IMDb ID formatting
links["tconst"] = "tt" + links["imdbId"]

# Merge IMDb datasets
media = basics.merge(ratings, on="tconst")

# Filter relevant media
media = media[
    media["titleType"].isin(["movie", "tvSeries", "tvMiniSeries"])
    & (media["numVotes"] > 1000)
    & (media["isAdult"] == 0)
]

# Add MovieLens IDs where available
media = media.merge(
    links[["tconst", "movieId"]],
    on="tconst",
    how="left"
)

media["movieId"] = media["movieId"].astype("Int64")

# Sort by popularity
media = media.sort_values("numVotes", ascending=False)

# Separate movies and TV shows
movies = media[media["titleType"] == "movie"]

shows = media[
    media["titleType"].isin(["tvSeries", "tvMiniSeries"])
]

# Export CSV files
movies.to_csv(data_dir / "sorted_movies.csv", index=False)
shows.to_csv(data_dir / "sorted_shows.csv", index=False)

print(movies.head(10))
print(shows.head(10))

print("Total movies:", len(movies))
print("Total shows:", len(shows))
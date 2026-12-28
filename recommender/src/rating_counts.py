import pandas as pd
from pathlib import Path

data_dir = Path(__file__).resolve().parents[2] / "server" / "data"

ratings = pd.read_csv(data_dir / "ratings.csv", usecols=["movieId"])
links = pd.read_csv(data_dir / "links.csv", dtype={"imdbId": str})

counts = ratings["movieId"].value_counts().reset_index()
counts.columns = ["movieId", "ratingCount"]

movies = links.merge(counts, on="movieId", how="left")

movies["ratingCount"] = movies["ratingCount"].fillna(0).astype(int)

movies = movies.sort_values("ratingCount", ascending=False)

movies.to_csv(data_dir / "sorted_links.csv", index=False)

print(movies.head(10))
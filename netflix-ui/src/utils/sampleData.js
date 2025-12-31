const makeSample = (count = 60) => {
  const genresPool = [
    "Action",
    "Drama",
    "Comedy",
    "Thriller",
    "Sci-Fi",
    "Adventure",
    "Fantasy",
    "Romance",
  ];
  const arr = [];
  for (let i = 1; i <= count; i++) {
    arr.push({
      id: 1000 + i,
      name: `Sample Movie ${i}`,
      // Use picsum to provide public thumbnail images
      image: `https://picsum.photos/seed/sample${i}/500/300`,
      genres: [
        genresPool[i % genresPool.length],
        genresPool[(i + 1) % genresPool.length],
      ],
    });
  }
  return arr;
};

export const SAMPLE_MOVIES = makeSample(60);

export const SAMPLE_SHOWS = makeSample(36).map((s, idx) => ({
  ...s,
  id: 2000 + idx,
  name: `Sample Show ${idx + 1}`,
}));

export default SAMPLE_MOVIES;

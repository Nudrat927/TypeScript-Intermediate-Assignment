interface Movie {
    movieId: number;
    title: string;
    genre: string;
    rating: number;
    releasedYear: number;
}

const movieDatabase: Movie[] = [
    { movieId: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8, releasedYear: 2010 },
    { movieId: 2, title: "The Dark Knight", genre: "Action", rating: 9.0, releasedYear: 2008 },
    { movieId: 3, title: "Interstellar", genre: "Sci-Fi", rating: 8.6, releasedYear: 2014 },
    { movieId: 4, title: "Frozen II", genre: "Animation", rating: 6.8, releasedYear: 2019 },
    { movieId: 5, title: "Avatar: The Way of Water", genre: "Sci-Fi", rating: 7.6, releasedYear: 2022 }
];

console.log("--- Movie Catalog ---");
movieDatabase.forEach(m => {
    console.log(`ID: ${m.movieId} | "${m.title}" | Genre: ${m.genre} | Rating: ${m.rating} | Year: ${m.releasedYear}`);
});

console.log("\n--- High-Rated Blockbusters (Rating > 8) ---");
const criticallyAcclaimed = movieDatabase.filter(m => m.rating > 8);
criticallyAcclaimed.forEach(m => {
    console.log(`⭐ ${m.title} - Rating: ${m.rating}`);
});

console.log("\n--- Latest Released Movie ---");
let latestMovie = movieDatabase[0];
for (let i = 1; i < movieDatabase.length; i++) {
    if (movieDatabase[i].releasedYear > latestMovie.releasedYear) {
        latestMovie = movieDatabase[i];
    }
}
console.log(`The newest title added is "${latestMovie.title}" produced in the year ${latestMovie.releasedYear}.`);
const nowPlayingEL = document.getElementById("nowPlaying");
const apiKey = "";
const READ_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiODNlYTQ1YjFhNGEwN2I1MjdkN2Q1Yjc4NTAwMzMyNCIsIm5iZiI6MTc0Mjg1NDI1Mi40MDQsInN1YiI6IjY3ZTFkODZjZWJhNzlmNmZmN2YwNTMyNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kkE7-vbxXGPPFBZTYtxiLJ3zqEWF5-tccWRi64oa1hA";
// const movieUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&include_adult=false&language=en-US&page=1&sort_by=popularity.desc`;
const movieUrl = `https://api.themoviedb.org/3/discover/movie?include_adult=false&language=en-US&page=1&sort_by=popularity.desc`;
const imageBaseUrl = "https://image.tmdb.org/t/p/original";

fetch(movieUrl, {
  headers: {
    Authorization: `Bearer ${READ_ACCESS_TOKEN}`,
    "Content-Type": "application/json",
  },
})
  .then((response) => response.json())
  .then((data) => appendMovies(data.results))
  .catch((error) => console.error("Error fetching movies:", error));

function appendMovies(movies) {
    // loop through movies
  for (let i = 0; i < movies.length; i++) {
    console.log(movies[i]);
    // for each movie (movies[i]) create a container (div) and inside that container, create a heading and an image
    // 1. create the container
    const container = document.createElement("div");
    // 2. create the heading and image
    const title = document.createElement("p");
    const image = document.createElement("img");
    // 2. give the heading and image attributes
    title.textContent = movies[i].title;
    container.className = "container";
    title.className = "title";
    image.className = "image";
    image.src = imageBaseUrl + movies[i].poster_path;
    // 4. append the head and image to the container, and append the container to the page
    container.append(title);
    container.append(image);
    nowPlayingEL.append(container);
  }
}
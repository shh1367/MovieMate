import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import myMovieImage from "../assets/movieImage.jpeg";
import useTitle from "../hooks/useTitle";

const MovieDetails = () => {
  const params = useParams();
  const [movie, setMovie] = useState({});
  const movieImage = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
    : myMovieImage;

  useEffect(() => {
    async function fetchMovie() {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${params.id}?api_key=${process.env.REACT_APP_API_KEY}`
      );
      const json = await response.json();
      setMovie(json);
    }
    fetchMovie();
  }, [params.id]);

  useTitle(movie.title || "Loading...");

  console.log(movie);

  return (
    <main>
      <section className="flex justify-around flex-wrap py-5">
        <div className="max-w-sm">
          <img className="rounded" src={movieImage} alt="" />
        </div>
        <div className="max-w-2xl text-gray-700 text-lg">
          <h1 className="text-4xl font-bold my-3 text-center">{movie.title}</h1>
          <p className="my-4">{movie.overview}</p>
          {movie.genres ? (
            <p className="my-7 flex flex-wrap gap-3">
              the movie genres are :
              {movie.genres.map((gener) => (
                <span
                  key={gener.id}
                  className="my-7 border p-4 rounded rounded-lg"
                >
                  {gener.name}
                </span>
              ))}
            </p>
          ) : (
            " "
          )}

          <div className="flex  item-center flex-col">
            <div class="flex items-center">
              <svg
                class="w-4 h-4 text-yellow-300 me-1"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
              <p class="ms-2 text-sm font-bold text-gray-900 dark:text-black">
                {movie.vote_average}
              </p>
              <span class="w-1 h-1 mx-1.5 bg-gray-500 rounded-full dark:bg-gray-400"></span>
              <a
                href="#"
                class="text-sm font-medium text-gray-900 underline hover:no-underline dark:text-black"
              >
                {movie.vote_count} stars
              </a>
            </div>

            <p className="my-4">
              <span className="mr-2 font-bold">Release Date :</span>
              <span className="mr-2 font-bold">{movie.release_date}</span>
            </p>

            <p>
              <span className="mr-2 font-bold">IMDB code : </span>
              <a
                href={`https://www.imdb.com/title/${movie.imdb_id}`}
                className="mr-2 font-bold"
                rel="noreferrer"
                target="_blank"
              >
                {movie.imdb_id}
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MovieDetails;

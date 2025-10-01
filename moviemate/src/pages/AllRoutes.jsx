import React from "react";
import { Routes, Route, ScrollRestoration } from "react-router-dom";
import { MovieDetails, MovieList, About, PageNotFound, Search } from "./index";

const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<MovieList apiPath={"movie/now_playing"} title={"Home"} />}
        />
        <Route path="movie/:id" element={<MovieDetails />} />
        <Route
          path="movies/popular"
          element={<MovieList apiPath={"movie/popular"} title={"Popular"} />}
        />
        <Route
          path="movies/top"
          element={<MovieList apiPath={"movie/top_rated"} title={"Top"} />}
        />
        <Route
          path="movies/upcoming"
          element={<MovieList apiPath={"movie/upcoming"} title={"UpComing"} />}
        />
        <Route path="search" element={<Search apiPath={"search/movie"} />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <ScrollRestoration />
    </>
  );
};

export default AllRoutes;




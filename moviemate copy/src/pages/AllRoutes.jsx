import React from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import MovieDetails from "./MovieDetails";
import PageNotFound from "./PageNotFound";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MovieList />} />
      <Route path="movie/:id" element={<MovieDetails />} />
      <Route path="movies/popular" element={<MovieList />} />
      <Route path="movies/top" element={<MovieList />} />
      <Route path="movies/upcoming" element={<MovieList />} />
      <Route path="search" element={<MovieList />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default AllRoutes;

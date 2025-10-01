import React, { useEffect, useState } from "react";
import { Card } from "../component";
import useFetch from "../hooks/useFetch";
import useTitle from "../hooks/useTitle";
import Skelton from "../component/Skelton";

const MovieList = ({ apiPath, title }) => {
  const { data: movies } = useFetch({ apiPath });
  const [load, setLoad] = useState(true);
  const [moviesLength, setMoviesLength] = useState(0);

  useEffect(() => {
    movies
      ? setTimeout(() => {
          setMoviesLength(10);
          setLoad(false);
        }, 3000)
      : setLoad(true);
  }, [movies]);

  useTitle(title);

  return (
    <main>
      <section className=" max-w-7xl mx-auto py-7 ">
        <div className="flex justify-space flex-wrap ">
          {load
            ? movies.map((movie) => <Skelton key={movie.id} />)
            : movies.map((movie) => <Card key={movie.id} data={movie} />)}
          {/* {movies.map((movie) => (
            <Card key={movie.id} data={movie} />
          ))} */}
          <Skelton />
        </div>
      </section>
    </main>
  );
};

export default MovieList;

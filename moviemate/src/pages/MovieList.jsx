import React from "react";
import { Card } from "../component";
import useFetch from "../hooks/useFetch";
import useTitle from "../hooks/useTitle";

const MovieList = ({ apiPath, title }) => {
  const { data: movies } = useFetch({ apiPath });

  useTitle(title);

  return (
    <main>
      <section className=" max-w-7xl mx-auto py-7 ">
        <div className="flex justify-space flex-wrap ">
          {movies.map((movie) => (
            <Card key={movie.id} data={movie} />
          ))}
          {/* <Card /> */}
        </div>
      </section>
    </main>
  );
};

export default MovieList;

import React, { use } from "react";
import { Card } from "../component";
import useFetch from "../hooks/useFetch";
import { useSearchParams } from "react-router-dom";
import useTitle from "../hooks/useTitle";

const Search = ( {apiPath} ) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("query")

  // if(!queryTerm){
  //   const { data: movies } = useFetch({ ap, queryTerm });
  // }

  const { data: movies } = useFetch( {apiPath , queryTerm});

  useTitle(`Search ${queryTerm}`)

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

export default Search;

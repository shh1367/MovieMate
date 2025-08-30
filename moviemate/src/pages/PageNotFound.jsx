import React, { use } from "react";

import myNotFoundImg from "../assets/404.jpg";
import useTitle from "../hooks/useTitle";

const PageNotFound = () => {

  useTitle("Page Not Found");
  return (
    <main>
      <section className="flex flex-col justify-center  px-2">
        <div className="flex flex-col itmes-center  my-4">
          <p className="text-7xl text-center text-gray-700 font-bold my-10 ">
            Oops!! PageNotFound
          </p>
          <div
            style={{ with: "100%", display: "flex", justifyContent: "center" }}
          >
            <img
              className="rounded "
              src={myNotFoundImg}
              alt="page not found"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default PageNotFound;

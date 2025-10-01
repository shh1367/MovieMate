// import React, { useState } from "react";
import { Link } from "react-router-dom";
// import myMovieImage from "../assets/movieImage.jpeg";

const Skelton = () => {
  return (
    <div className="flex flex-wrap">
      <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm  m-5">
        <Link>
          <img
            className="animate-pulse rounded-t-lg w-full h-60 "
            src="data:image/svg+xml;utf8,
              <svg xmlns='http://www.w3.org/2000/svg' width='200' height='150' viewBox='0 0 200 150'>
              <rect width='200' height='150' fill='%23e5e7eb' rx='8' ry='8'/>
              <g fill='%23cbd5e1'>
                 <circle cx='70' cy='60' r='12'/>
                  <path d='M40 110l30-40 30 35 30-20 30 25v10H40z'/>
                </g>
            </svg>"
            alt="placeholder"
          />
        </Link>
        <div className="p-5">
          <Link>
            <div className="mb-2 text-2xl font-bold tracking-tight text-gray-900 h-4 bg-gray-300 rounded-full mb-3 animate-pulse"></div>
          </Link>
          <p className="mb-3 font-normal text-gray-700  h-4 bg-gray-300 rounded-full mb-3 animate-pulse"></p>
          <Link className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white  rounded-lg    bg-gray-300 rounded-full mb-3 animate-pulse">
            <svg
              className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Skelton;

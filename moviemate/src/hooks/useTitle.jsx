import React, { useEffect } from "react";

const useTitle = ( title ) => {
  useEffect(() => {
    document.title = `${title} - MovieMate`;
  });

  return null;
};

export default useTitle;

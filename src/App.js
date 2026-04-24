import React, { useEffect } from "react";

function WelcomePage() {
  useEffect(() => {
    console.log("Welcome message displayed.");
  }, []); // Empty dependency array ensures it runs only once

  return (
    <div>
      <h1>Hello, user! Welcome to our site.</h1>
    </div>
  );
}

export default WelcomePage;
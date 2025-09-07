// import React, { useState, useEffect } from "react";

// const DogImageFetcher = () => {
//   const [dogImage, setDogImage] = useState("");

//   useEffect(() => {
//     fetch("https://api.thedogapi.com/v1/images/search")
//       .then((response) => response.json())
//       .then((data) => setDogImage(data[0].url))
//       .catch((error) => console.error("Error fetching dog image:", error));
//   }, []); // Runs only once on mount

//   return (
//     <div style={{ textAlign: "center", padding: "20px" }}>
//       <h2>Random Dog Image</h2>
//       {dogImage && <img src={dogImage} alt="Random Dog" width="300" />}
//       <br />
//       <button onClick={() => window.location.reload()} style={{ marginTop: "10px", padding: "10px", cursor: "pointer" }}>
//         Get New Dog Image 🐶
//       </button>
//     </div>
//   );
// };

// export default DogImageFetcher;






import React, { useState, useEffect } from "react";
import "./App.css"; 

const DogImageFetcher = () => {
  const [dogImage, setDogImage] = useState("");

  // Function to fetch a random dog image
  const fetchDogImage = () => {
    fetch("https://api.thedogapi.com/v1/images/search")
      .then((response) => response.json())
      .then((data) => setDogImage(data[0].url))
      .catch((error) => console.error("Error fetching dog image:", error));
  };

  // Fetch a dog image when the component mounts
  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <div className="container">
      <h2 className="heading">🐶 Random Dog Image</h2>
      {dogImage && <img src={dogImage} alt="Random Dog" className="image" />}
      <button onClick={fetchDogImage} className="button">
        Get New Dog Image 🐶
      </button>
    </div>
  );
};

export default DogImageFetcher;

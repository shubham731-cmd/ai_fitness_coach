const query = "barbell squat";
const encodedQuery = encodeURIComponent(query);
const imageUrl = `https://source.unsplash.com/1024x1024/?${encodedQuery}`;

console.log("Image URL:", imageUrl);

fetch(imageUrl)
  .then(response => {
    console.log("Status:", response.status);
    console.log("Content-Type:", response.headers.get("content-type"));
    console.log("Image loaded successfully!");
  })
  .catch(error => console.error("Error:", error));

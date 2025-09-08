// AIzaSyB5KYjY76UbU2HrgL5nDNr9Ebm75lc59Kg
const apiKey = "AIzaSyB5KYjY76UbU2HrgL5nDNr9Ebm75lc59Kg";  
const searchEngineId = "c7c49449907cc4d0b";  

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchImages(query);
  }
});

async function fetchImages(query) {
  resultsDiv.innerHTML = "<p>Loading...</p>";
  const url = `https://www.googleapis.com/customsearch/v1?q=${query}&cx=${searchEngineId}&searchType=image&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    resultsDiv.innerHTML = "";
    if (data.items) {
      data.items.forEach(item => {
        const img = document.createElement("img");
        img.src = item.link;
        resultsDiv.appendChild(img);
      });
    } else {
      resultsDiv.innerHTML = "<p>No images found.</p>";
    }
  } catch (error) {
    resultsDiv.innerHTML = "<p>Error fetching images.</p>";
    console.error(error);
  }
}

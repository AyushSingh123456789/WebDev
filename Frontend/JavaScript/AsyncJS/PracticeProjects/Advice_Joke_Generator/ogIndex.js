const displayContainer = document.getElementById("content");
const generateButton = document.getElementById("generate-btn");

displayContainer.style.cssText +=
  "text-align: center; font-size: 50px; font-weight: bold; margin-top: 40px; margin-bottom: 0; color: black";

generateButton.addEventListener("click", () => {
  getIt();
});

const getIt = () => {
  fetch("https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,racist")
    .then((response) => {
      if (!response.ok) {
        displayContainer.style.color = "Red";
        throw new Error(`HTTP Error, Error status code: ${response.status}`);
      } else {
        return response.json();
      }
    })
    .then((result) => {
      displayContainer.textContent = "Loading...";
      generateButton.style.display = "none";
      if (result.type === "single") {
        displayContainer.textContent = result.joke;
        generateButton.style.display = "";
      } else {
        displayContainer.textContent = result.setup;
        setTimeout(() => {
          displayContainer.textContent += `\n${result.delivery}`;
          generateButton.style.display = "";
        }, 2000);
      }
    })
    .catch((error) => {
      console.log(`Something went wrong!, ${error}`);
    })
    .finally(() => {
      console.log("HOOORAY!!!");
    });
};

const displayContainer = document.getElementById("content");
const generateButton = document.getElementById("generate-btn");

displayContainer.style.cssText +=
  "text-align: center; font-size: 50px; font-weight: bold; text-decoration: underline; font-style: italic; margin-top: 50px; margin-bottom: 0; color: blue";

generateButton.addEventListener("click", () => {
  getIt();
});

const getIt = async () => {
  try {
    displayContainer.textContent = "Waiting...";
    generateButton.style.display = "None";
    // const response = await fetch("https://api.adviceslip.com/advice");
    // const response = await fetch("https://v2.jokeapi.dev/joke/Any?format=json");
    const response = await fetch("https://jokeapi.dev");
    if (!response.ok) {
      displayContainer.style.color = "Red";
      throw new Error("Guess What...");
    }
    const result = await response.json();
    // displayContainer.textContent = result.slip.advice;
    if (result.joke === "single") {
      displayContainer.textContent = result.joke;
    } else {
      displayContainer.textContent = `${result.setup} \n ${result.delivery}`;
    }
  } catch (err) {
    displayContainer.textContent = `Jokes on you buddy, shi* ain't loading. Search this if you care: ${err}`;
  }
};

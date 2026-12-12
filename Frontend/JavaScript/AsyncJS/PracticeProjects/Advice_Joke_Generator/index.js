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
    const response = await fetch("https://api.adviceslip.com/advice");
    if (!response.ok) {
      displayContainer.style.color = "Red";
      throw new Error("Guess What...");
    }
    const result = await response.json();
    displayContainer.textContent = result.slip.advice;
  } catch (err) {
    displayContainer.textContent = `Jokes on you buddy, shi* ain't loading. Search this if you care: ${err}`;
  }
};

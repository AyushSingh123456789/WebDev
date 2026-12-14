const displayContainer = document.getElementById("content");
const generateButton = document.getElementById("generate-btn");

displayContainer.style.cssText +=
  "text-align: center; font-size: 50px; font-weight: bold; margin-top: 40px; margin-bottom: 0; color: black";

generateButton.addEventListener("click", () => {
  getIt();
});

const getIt = async () => {
  try {
    displayContainer.textContent = "Loading...";
    generateButton.style.display = "none";
    // const response = await fetch("https://api.adviceslip.com/advice");
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,racist",
    );
    if (!response.ok) {
      displayContainer.style.color = "Red";
      throw new Error("API isn't loading");
    }
    const result = await response.json();
    // displayContainer.textContent = result.slip.advice;
    if (result.type === "single") {
      const { joke } = result;
      displayContainer.textContent = joke;
      generateButton.style.display = "";
    } else {
      const { delivery, setup } = result;
      displayContainer.textContent = setup;
      setTimeout(() => {
        displayContainer.textContent += `\n${delivery}`;
        generateButton.style.display = "";
      }, 2000);
    }
  } catch (err) {
    displayContainer.textContent = `Jokes on you buddy, shi* ain't loading. Search this if you care: ${err}`;
  }
};

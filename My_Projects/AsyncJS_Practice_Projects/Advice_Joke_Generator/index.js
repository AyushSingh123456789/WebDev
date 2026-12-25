const displayContainer = document.getElementById("content");
const generateButton = document.getElementById("generate-btn");
const copyTextButton = document.getElementById("copy-btn");
const pastJokesButton = document.getElementById("jokes-history-btn");
const clearPastJokesButton = document.getElementById("clear-history-btn");

displayContainer.style.cssText +=
  "text-align: center; font-size: 50px; font-weight: bold; margin-top: 40px; margin-bottom: 0; color: black";

generateButton.addEventListener("click", async () => {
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
    const jokeCollection = [];

    if (result.type === "single") {
      const { joke } = result;
      jokeCollection.push(joke);
      const data = JSON.stringify(jokeCollection);
      localStorage.setItem("joke", data);
      displayContainer.textContent = joke;
      generateButton.style.display = "";
    } else {
      const { delivery, setup } = result;
      displayContainer.textContent = setup;
      setTimeout(() => {
        displayContainer.textContent += `\n${delivery}`;
        generateButton.style.display = "";
        jokeCollection.push(displayContainer.textContent);
      }, 2000);
      localStorage.setItem("joke", JSON.stringify(jokeCollection));
    }
  } catch (err) {
    displayContainer.textContent = "";
    displayContainer.textContent = `${err.message}, please refresh or check for solution`;
  }
});

copyTextButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(displayContainer.textContent);
    window.alert("Joke copied successfuly!");
  } catch (err) {
    window.alert("Joke copying failed, check the console for the cause.");
    console.log(err);
  }
});

pastJokesButton.addEventListener("click", () => {
  try {
    const rawData = localStorage.getItem("joke");
    const parsedData = JSON.parse(rawData);
    displayContainer.style.fontSize = "15px";
    displayContainer.textContent = "";
    for (let i = 0; i < parsedData.length && i < 5; i++) {
      displayContainer.textContent += parsedData[i] + "\n";
    }
  } catch (err) {
    console.log(err);
  }
});

clearPastJokesButton.addEventListener("click", () => {
  localStorage.clear();
  displayContainer.textContent = "";
});

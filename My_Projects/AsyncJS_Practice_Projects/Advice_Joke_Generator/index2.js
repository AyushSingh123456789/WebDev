const displayContainer = document.getElementById("content");
const generateButton = document.getElementById("generate-btn");
const copyTextButton = document.getElementById("copy-btn");
const pastJokesButton = document.getElementById("jokes-history-btn");
const clearPastJokesButton = document.getElementById("clear-history-btn");

const STORAGE_KEY = "joke";
const API_URL =
  "https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,racist";
const DELIVERY_DELAY_MS = 2000;
const HISTORY_LIMIT = 5;
const DEFAULT_FONT_SIZE = "50px";
const HISTORY_FONT_SIZE = "15px";

let deliveryTimer = null;
let activeOperation = 0;

displayContainer.style.cssText +=
  "text-align: center; font-size: 50px; font-weight: bold; margin-top: 40px; margin-bottom: 0; color: black";

function loadJokes() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) return [];

    const parsedData = JSON.parse(rawData);
    if (!Array.isArray(parsedData)) return [];

    return parsedData.filter((joke) => typeof joke === "string");
  } catch (err) {
    console.log("Could not read saved jokes:", err);
    return [];
  }
}

function saveJokes(jokes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jokes));
  } catch (err) {
    console.log("Could not save joke:", err);
  }
}

function addJokeToHistory(joke) {
  const jokes = loadJokes();
  jokes.push(joke);
  saveJokes(jokes);
}

function clearJokes() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.log("Could not clear saved jokes:", err);
  }
}

function cancelPendingWork() {
  activeOperation += 1;

  if (deliveryTimer !== null) {
    clearTimeout(deliveryTimer);
    deliveryTimer = null;
  }
}

function resetDisplayAppearance() {
  displayContainer.style.color = "black";
  displayContainer.style.fontSize = DEFAULT_FONT_SIZE;
}

function setBusy(isBusy) {
  generateButton.disabled = isBusy;
  generateButton.style.display = isBusy ? "none" : "";
}

generateButton.addEventListener("click", async () => {
  cancelPendingWork();
  const operation = activeOperation;

  setBusy(true);
  resetDisplayAppearance();
  displayContainer.textContent = "Loading...";

  try {
    const response = await fetch(API_URL);
    if (operation !== activeOperation) return;

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const result = await response.json();
    if (operation !== activeOperation) return;

    if (!result || typeof result !== "object") {
      throw new Error("Unexpected response from the joke API");
    }

    if (result.type === "single" && typeof result.joke === "string") {
      displayContainer.textContent = result.joke;
      addJokeToHistory(result.joke);
      setBusy(false);
      return;
    }

    if (
      result.type === "twopart" &&
      typeof result.setup === "string" &&
      typeof result.delivery === "string"
    ) {
      const { setup, delivery } = result;
      displayContainer.textContent = setup;

      deliveryTimer = setTimeout(() => {
        deliveryTimer = null;
        if (operation !== activeOperation) return;

        const fullJoke = `${setup}\n${delivery}`;
        displayContainer.textContent = fullJoke;
        addJokeToHistory(fullJoke);
        setBusy(false);
      }, DELIVERY_DELAY_MS);
      return;
    }

    throw new Error("Unexpected joke format received");
  } catch (err) {
    if (operation !== activeOperation) return;

    resetDisplayAppearance();
    displayContainer.style.color = "red";
    const message = err instanceof Error ? err.message : "Something went wrong";
    displayContainer.textContent = `${message}. Please try again.`;
    setBusy(false);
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
  cancelPendingWork();
  setBusy(false);
  resetDisplayAppearance();

  const jokes = loadJokes();

  if (jokes.length === 0) {
    displayContainer.style.fontSize = HISTORY_FONT_SIZE;
    displayContainer.textContent = "No past jokes yet.";
    return;
  }

  displayContainer.style.fontSize = HISTORY_FONT_SIZE;
  displayContainer.textContent = jokes.slice(-HISTORY_LIMIT).join("\n\n");
});

clearPastJokesButton.addEventListener("click", () => {
  cancelPendingWork();
  setBusy(false);
  clearJokes();
  resetDisplayAppearance();
  displayContainer.textContent = "";
});

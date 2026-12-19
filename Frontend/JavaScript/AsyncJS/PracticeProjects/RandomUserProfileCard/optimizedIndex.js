const parentContainer = document.querySelector(".container");
const footer = document.querySelector(".footer");

const div1 = document.createElement("div");
const div2 = document.createElement("div");
const div3 = document.createElement("div");
const div4 = document.createElement("div");
const div5 = document.createElement("div");

const divs = [div1, div2, div3, div4, div5];

const newProfile = document.createElement("button");
newProfile.textContent = "Add a new Card";
newProfile.style.width = "180px";
newProfile.style.height = "30px";
newProfile.style.textAlign = "Center";
newProfile.style.fontWeight = "Bold";

const menOnly = document.createElement("button");
menOnly.style.marginBottom = "10px";
menOnly.textContent = "Men Only";
menOnly.style.width = "120px";
menOnly.style.height = "22px";
menOnly.style.textAlign = "Center";
menOnly.style.fontWeight = "Bold";

const womenOnly = document.createElement("button");
womenOnly.textContent = "Women Only";
womenOnly.style.width = "122px";
womenOnly.style.height = "20px";
womenOnly.style.textAlign = "Center";
womenOnly.style.fontWeight = "Bold";

const loadCard = async () => {
  try {
    const response = await fetch(
      "https://randomuser.me/api/?results=5&nat=us,gb,in",
    );
    if (!response.ok) {
      throw new Error(`HTTPS Error with status code: ${response.status}`);
    }
    const result = await response.json();

    result.results.forEach((value, index) => {
      let img = document.createElement("img");
      img.src = value.picture.large;
      img.alt = "profile images";
      let name = `${value.name.title} ${value.name.first} ${value.name.last}`;
      let age = value.dob.age;
      let emailId = value.email;
      let country = value.location.country;

      const container = divs[index];
      container.textContent = `
        ${name}
        ${emailId}
        ${age}
        ${country}
      `;
      container.prepend(img);
    });

    divs.forEach((miniDivs) => {
      parentContainer.appendChild(miniDivs);
    });
    footer.appendChild(newProfile);
  } catch (err) {
    console.log(err.message);
  }
};

newProfile.addEventListener("click", async () => {
  try {
    const response = await fetch("https://randomuser.me/api/");
    if (!response.ok) {
      newDiv.textContent =
        "Image loading problem, sorry for the inconvenience.";
      throw new Error(`HTTPS Error with status code: ${response.status}`);
    }
    const result = await response.json();
    const { dob, picture, email, name, location } = result.results[0];
    const newDiv = document.createElement("div");
    let img = new Image();
    img.src = picture.large;
    img.alt = "new profile pic";
    newDiv.textContent = `
      ${name.title} ${name.first} ${name.last}
      ${email}
      ${dob.age}
      ${location.country}
      `;
    newDiv.prepend(img);
    parentContainer.appendChild(newDiv);
  } catch (err) {
    console.log(err.message);
  }
});

menOnly.addEventListener("click", async () => {
  try {
    const response = await fetch(
      "https://randomuser.me/api/?results=5&nat=us,gb,in",
    );
    if (!response.ok) {
      throw new Error(`HTTPS Error with status code: ${response.status}`);
    }
    const result = await response.json();
    result.results.map((value) => {
      if (value.gender === "male") {
        const newDiv = document.createElement("div");
        const img = new Image();
        img.src = value.picture.large;
        img.alt = "my picture";
        newDiv.textContent = `
          ${value.name.title} ${value.name.first} ${value.name.last}
          ${value.email}
          ${value.dob.age}
          ${value.location.country}
          `;
        newDiv.prepend(img);
        menOnly.appendChild(newDiv);
      }
    });
  } catch (err) {
    console.log(err.message);
  }
});
footer.appendChild(menOnly);

womenOnly.addEventListener("click", async () => {
  try {
    const response = await fetch(
      "https://randomuser.me/api/?results=5&nat=us,gb,in",
    );
    if (!response.ok) {
      throw new Error(`HTTPS Error with status code: ${response.status}`);
    }
    const result = await response.json();
    result.results.map((value) => {
      if (value.gender === "male") {
        const newDiv = document.createElement("div");
        const img = new Image();
        img.src = value.picture.large;
        img.alt = "my picture";
        newDiv.textContent = `
          ${value.name.title} ${value.name.first} ${value.name.last}
          ${value.email}
          ${value.dob.age}
          ${value.location.country}
          `;
        newDiv.prepend(img);
        womenOnly.appendChild(newDiv);
      }
    });
  } catch (err) {
    console.log(err.message);
  }
});
footer.appendChild(womenOnly);

loadCard();

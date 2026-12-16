const picture1 = document.getElementById("pic-1");
const name1 = document.getElementById("name-1");
const emailId1 = document.getElementById("email-1");
const country1 = document.getElementById("country-1");
const age1 = document.getElementById("age-1");

const picture2 = document.getElementById("pic-2");
const name2 = document.getElementById("name-2");
const emailId2 = document.getElementById("email-2");
const country2 = document.getElementById("country-2");
const age2 = document.getElementById("age-2");

const picture3 = document.getElementById("pic-3");
const name3 = document.getElementById("name-3");
const emailId3 = document.getElementById("email-3");
const country3 = document.getElementById("country-3");
const age3 = document.getElementById("age-3");

const picture4 = document.getElementById("pic-4");
const name4 = document.getElementById("name-4");
const emailId4 = document.getElementById("email-4");
const country4 = document.getElementById("country-4");
const age4 = document.getElementById("age-4");

const picture5 = document.getElementById("pic-5");
const name5 = document.getElementById("name-5");
const emailId5 = document.getElementById("email-5");
const country5 = document.getElementById("country-5");
const age5 = document.getElementById("age-5");

const picture6 = document.getElementById("pic-6");
const name6 = document.getElementById("name-6");
const emailId6 = document.getElementById("email-6");
const country6 = document.getElementById("country-6");
const age6 = document.getElementById("age-6");

const picture7 = document.getElementById("pic-7");
const name7 = document.getElementById("name-7");
const emailId7 = document.getElementById("email-7");
const country7 = document.getElementById("country-7");
const age7 = document.getElementById("age-7");

const picture8 = document.getElementById("pic-8");
const name8 = document.getElementById("name-8");
const emailId8 = document.getElementById("email-8");
const country8 = document.getElementById("country-8");
const age8 = document.getElementById("age-8");

const picture9 = document.getElementById("pic-9");
const name9 = document.getElementById("name-9");
const emailId9 = document.getElementById("email-9");
const country9 = document.getElementById("country-9");
const age9 = document.getElementById("age-9");

const picture10 = document.getElementById("pic-10");
const name10 = document.getElementById("name-10");
const emailId10 = document.getElementById("email-10");
const country10 = document.getElementById("country-10");
const age10 = document.getElementById("age-10");

const picture11 = document.getElementById("pic-11");
const name11 = document.getElementById("name-11");
const emailId11 = document.getElementById("email-11");
const country11 = document.getElementById("country-11");
const age11 = document.getElementById("age-11");

const picture12 = document.getElementById("pic-12");
const name12 = document.getElementById("name-12");
const emailId12 = document.getElementById("email-12");
const country12 = document.getElementById("country-12");
const age12 = document.getElementById("age-12");

const generateProfile = async (
  pictureEl,
  nameEl,
  emailEl,
  countryEl,
  ageEl,
) => {
  const url = "https://randomuser.me/api/";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP Error, status code: ${response.status}`);
    }
    const result = await response.json();
    const { dob, name, location, picture, email } = result.results[0];
    const img = new Image();
    img.src = picture.large;
    img.alt = "My Picture";
    pictureEl.appendChild(img);
    nameEl.textContent = `${name.title} ${name.first} ${name.last}`;
    emailEl.textContent = email;
    countryEl.textContent = location.country;
    ageEl.textContent = dob.age;
  } catch (err) {
    console.log(err.message);
  }
};

const generateProfile1 = () =>
  generateProfile(picture1, name1, emailId1, country1, age1);
const generateProfile2 = () =>
  generateProfile(picture2, name2, emailId2, country2, age2);
const generateProfile3 = () =>
  generateProfile(picture3, name3, emailId3, country3, age3);
const generateProfile4 = () =>
  generateProfile(picture4, name4, emailId4, country4, age4);
const generateProfile5 = () =>
  generateProfile(picture5, name5, emailId5, country5, age5);
const generateProfile6 = () =>
  generateProfile(picture6, name6, emailId6, country6, age6);
const generateProfile7 = () =>
  generateProfile(picture7, name7, emailId7, country7, age7);
const generateProfile8 = () =>
  generateProfile(picture8, name8, emailId8, country8, age8);
const generateProfile9 = () =>
  generateProfile(picture9, name9, emailId9, country9, age9);
const generateProfile10 = () =>
  generateProfile(picture10, name10, emailId10, country10, age10);
const generateProfile11 = () =>
  generateProfile(picture11, name11, emailId11, country11, age11);
const generateProfile12 = () =>
  generateProfile(picture12, name12, emailId12, country12, age12);

generateProfile1();
generateProfile2();
generateProfile3();
generateProfile4();
generateProfile5();
generateProfile6();
generateProfile7();
generateProfile8();
generateProfile9();
generateProfile10();
generateProfile11();
generateProfile12();

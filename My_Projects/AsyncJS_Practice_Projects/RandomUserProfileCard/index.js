// const newProfile = document.getElementById("new-profile-card");
//
// const picture1 = document.getElementById("pic-1");
// const name1 = document.getElementById("name-1");
// const emailId1 = document.getElementById("email-1");
// const country1 = document.getElementById("country-1");
// const age1 = document.getElementById("age-1");
//
// const picture2 = document.getElementById("pic-2");
// const name2 = document.getElementById("name-2");
// const emailId2 = document.getElementById("email-2");
// const country2 = document.getElementById("country-2");
// const age2 = document.getElementById("age-2");
//
// const picture3 = document.getElementById("pic-3");
// const name3 = document.getElementById("name-3");
// const emailId3 = document.getElementById("email-3");
// const country3 = document.getElementById("country-3");
// const age3 = document.getElementById("age-3");
//
// const picture4 = document.getElementById("pic-4");
// const name4 = document.getElementById("name-4");
// const emailId4 = document.getElementById("email-4");
// const country4 = document.getElementById("country-4");
// const age4 = document.getElementById("age-4");
//
// const picture5 = document.getElementById("pic-5");
// const name5 = document.getElementById("name-5");
// const emailId5 = document.getElementById("email-5");
// const country5 = document.getElementById("country-5");
// const age5 = document.getElementById("age-5");
//
// const picture6 = document.getElementById("pic-6");
// const name6 = document.getElementById("name-6");
// const emailId6 = document.getElementById("email-6");
// const country6 = document.getElementById("country-6");
// const age6 = document.getElementById("age-6");
//
// const generateProfile1 = async () => {
//   const url = "https://randomuser.me/api/";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP Error, status code: ${response.status}`);
//     }
//     const result = await response.json();
//     const { dob, name, location, picture, email } = result.results[0];
//     const img = new Image();
//     img.src = picture.large;
//     img.alt = "My Picture";
//     picture1.appendChild(img);
//     name1.textContent = `${name.title} ${name.first} ${name.last}`;
//     emailId1.textContent = email;
//     country1.textContent = location.country;
//     age1.textContent = dob.age;
//   } catch (err) {
//     console.log(err.message);
//   }
// };
//
// const generateProfile2 = async () => {
//   const url = "https://randomuser.me/api/";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP Error, status code: ${response.status}`);
//     }
//     const result = await response.json();
//     const { dob, name, location, picture, email } = result.results[0];
//     const img = new Image();
//     img.src = picture.large;
//     img.alt = "My Picture";
//     picture2.appendChild(img);
//     name2.textContent = `${name.title} ${name.first} ${name.last}`;
//     emailId2.textContent = email;
//     country2.textContent = location.country;
//     age2.textContent = dob.age;
//   } catch (err) {
//     console.log(err.message);
//   }
// };
//
// const generateProfile3 = async () => {
//   const url = "https://randomuser.me/api/";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP Error, status code: ${response.status}`);
//     }
//     const result = await response.json();
//     const { dob, name, location, picture, email } = result.results[0];
//     const img = new Image();
//     img.src = picture.large;
//     img.alt = "My Picture";
//     picture3.appendChild(img);
//     name3.textContent = `${name.title} ${name.first} ${name.last}`;
//     emailId3.textContent = email;
//     country3.textContent = location.country;
//     age3.textContent = dob.age;
//   } catch (err) {
//     console.log(err.message);
//   }
// };
//
// const generateProfile4 = async () => {
//   const url = "https://randomuser.me/api/";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP Error, status code: ${response.status}`);
//     }
//     const result = await response.json();
//     const { dob, name, location, picture, email } = result.results[0];
//     const img = new Image();
//     img.src = picture.large;
//     img.alt = "My Picture";
//     picture4.appendChild(img);
//     name4.textContent = `${name.title} ${name.first} ${name.last}`;
//     emailId4.textContent = email;
//     country4.textContent = location.country;
//     age4.textContent = dob.age;
//   } catch (err) {
//     console.log(err.message);
//   }
// };
//
// const generateProfile5 = async () => {
//   const url = "https://randomuser.me/api/";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP Error, status code: ${response.status}`);
//     }
//     const result = await response.json();
//     const { dob, name, location, picture, email } = result.results[0];
//     const img = new Image();
//     img.src = picture.large;
//     img.alt = "My Picture";
//     picture5.appendChild(img);
//     name5.textContent = `${name.title} ${name.first} ${name.last}`;
//     emailId5.textContent = email;
//     country5.textContent = location.country;
//     age5.textContent = dob.age;
//   } catch (err) {
//     console.log(err.message);
//   }
// };
//
// const generateProfile6 = async () => {
//   const url = "https://randomuser.me/api/";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`HTTP Error, status code: ${response.status}`);
//     }
//     const result = await response.json();
//     const { dob, name, location, picture, email } = result.results[0];
//     const img = new Image();
//     img.src = picture.large;
//     img.alt = "My Picture";
//     picture6.appendChild(img);
//     name6.textContent = `${name.title} ${name.first} ${name.last}`;
//     emailId6.textContent = email;
//     country6.textContent = location.country;
//     age6.textContent = dob.age;
//   } catch (err) {
//     console.log(err.message);
//   }
// };
//
// generateProfile1();
// generateProfile2();
// generateProfile3();
// generateProfile4();
// generateProfile5();
// generateProfile6();

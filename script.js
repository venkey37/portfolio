// AUTO YEAR

const year = new Date().getFullYear();

document.querySelector(
  ".footer small"
).innerHTML =
`© ${year} A Venkatesh | Portfolio`;


// TYPE EFFECT FOR ROLE

const role = document.querySelector(".role");

const roles = [
  "Java Full Stack Developer",
  "React.js Developer",
  "Spring Boot Developer",
  "Frontend Developer"
];

let roleIndex = 0;

setInterval(() => {

  role.textContent = roles[roleIndex];

  roleIndex++;

  if(roleIndex >= roles.length){
    roleIndex = 0;
  }

}, 2500);
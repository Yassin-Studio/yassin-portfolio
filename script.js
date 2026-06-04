function toggleTheme() {
  document.body.classList.toggle("dark");
}

// language
function setLang(lang) {
  fetch("lang.json")
    .then(res => res.json())
    .then(data => {
      document.getElementById("servicesTitle").innerText = data[lang].services;
      document.getElementById("projectsTitle").innerText = data[lang].projects;
    });
}

// projects
fetch("projects.json")
  .then(res => res.json())
  .then(data => {
    let container = document.getElementById("projectsContainer");

    data.forEach(p => {
      container.innerHTML += `
        <div class="card">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
      `;
    });
  });

setLang("ar");
export async function loadHeaderFooter() {
  const headerTemplate = await loadTemplate('header.html');
  console.log(headerTemplate);
  const headerElement = document.querySelector('#header');
  const footerTemplate = await loadTemplate('footer.html');
  const footerElement = document.querySelector('#footer');
  renderWithTemplate(headerTemplate, headerElement);
  renderWithTemplate(footerTemplate, footerElement);
}

export async function loadTemplate(path) {
  const res = await fetch(path);
  const template = await res.text();
  return template;
}

export async function getData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Could not load data:", error);
    return null;
  }
}

function renderWithTemplate(template, parentElement, data, callback) {
  parentElement.innerHTML = template;
  renderButtons();
  if (callback) {
    callback(data);
  }
}

const root = document.documentElement;

try {
  const savedTheme = localStorage.getItem("knectTheme");
  if (savedTheme) {
    root.dataset.theme = savedTheme;
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.dataset.theme = "light";
  }
} catch (error) {
  console.error("Could not read saved theme:", error);
}

const nav = document.querySelector(".site-nav");
const menuButton = document.querySelector(".menu-toggle");
console.log(nav);

function renderButtons() {
}
document.querySelector('.theme-toggle').addEventListener("click", () => {
  let newTheme = "light";
  if (root.dataset.theme === "light") {
    newTheme = "dark";
  }
  root.dataset.theme = newTheme;
  try {
    localStorage.setItem("knectTheme", newTheme);
  } catch (error) {
    console.error("Could not save theme:", error);
  }
});

menuButton.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

export function setMenu(open) {
  menuButton.classList.toggle("is-open", open);
  nav.classList.toggle("is-open", open);
}



document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});
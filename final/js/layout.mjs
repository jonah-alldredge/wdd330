const root = document.documentElement;
console.log('loading layout file')
try {
  const savedTheme = localStorage.getItem("knectTheme");
  if (savedTheme) {
    root.dataset.theme = savedTheme;
  }
} catch (error) {
  console.error("Could not read saved theme:", error);
}

async function loadPartial(selector, url) {
  const element = document.querySelector(selector);
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Could not load ${url} (status ${response.status})`);
    }
    element.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

// ---------- Mark the link for the page we are on ----------
function markCurrentPage() {
  let fileName = window.location.pathname.split("/").pop();
  if (fileName === "") {
    fileName = "index.html";
  }

  if (fileName === "thankyou.html") {
    fileName = "join.html";
  }

  const links = document.querySelectorAll(".site-nav a");
  links.forEach((link) => {
    if (link.getAttribute("href") === fileName) {
      link.classList.add("current");
    }
  });
}

// ---------- Light and dark toggle ----------
function setUpThemeToggle() {
  const themeButton = document.querySelector(".theme-toggle");

  themeButton.addEventListener("click", () => {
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
}

// ---------- Mobile menu ----------
function setUpMenu() {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  function setMenu(open) {
    menuButton.classList.toggle("is-open", open);
    nav.classList.toggle("is-open", open);
  }

  menuButton.addEventListener("click", () => {
    setMenu(!nav.classList.contains("is-open"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });
}

// ---------- Run everything in order ----------
// export async function loadLayout() {
//   await loadPartial("#header", "header.html");
//   await loadPartial("#footer", "footer.html");
//   markCurrentPage();
//   setUpThemeToggle();
//   setUpMenu();
// }

export async function loadLayout() {
  console.log("1 start");
  await loadPartial("#header", "header.html");
  console.log("2 header loaded");
  await loadPartial("#footer", "footer.html");
  console.log("3 footer loaded");
  markCurrentPage();
  setUpThemeToggle();
  setUpMenu();
  console.log("4 done");
}

loadLayout();
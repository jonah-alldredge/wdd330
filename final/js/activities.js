import './layout.mjs';

const apiKey = 'tnFbLKtjCPqbGfPPqzgndNMR7gPThpFGgHzrWWPq'; 
const ACTIVITIES_URL = `https://developer.nps.gov/api/v1/activities?&limit=24&api_key=${apiKey}`;


const container = document.querySelector(".activity-list");

function createActivityCard(activity) {
  const article = document.createElement("article");
  article.className = "card activity-card";

  const title = document.createElement("h2");
  title.textContent = activity.name;

  const description = document.createElement("p");
  description.textContent =
    activity.description ||
    `Explore national park spots offering ${activity.name.toLowerCase()}.`;

  const link = document.createElement("a");
  link.className = "btn";
  link.href = `https://www.nps.gov/subjects/activities/index.htm`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Learn More";

  article.append(title, description, link);
  return article;
}

async function renderActivities() {
  // if (!container) return;
  console.log('rendering activities')

  container.innerHTML = `<p class="card">Loading activities...</p>`;

  try {
    const response = await fetch(ACTIVITIES_URL);
    // console.log(response);
    if (!response.ok) {
      throw new Error(`NPS API request failed (${response.status})`);
    }

    const { data = [] } = await response.json();
    container.innerHTML = "";

    if (!data.length) {
      container.innerHTML = `<p class="card">No activities found.</p>`;
      return;
    }

    const fragment = document.createDocumentFragment();
    data.forEach((activity) => {
      fragment.appendChild(createActivityCard(activity));
    });
    container.appendChild(fragment);
  } catch (error) {
    console.error("Failed to load activities:", error);
    container.innerHTML = `<p class="card">Unable to load activities right now. Please try again later.</p>`;
  }
}

renderActivities();
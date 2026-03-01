const countriesGrid = document.getElementById("countries-grid");
const searchInput = document.getElementById("search");
const regionFilter = document.getElementById("region-filter");
const themeToggle = document.getElementById("theme-toggle");

let allCountries = [];

async function fetchCountries() {
  const res = await fetch("./data.json");
  allCountries = await res.json();
  renderCountries(allCountries);
}

function renderCountries(countries) {
  countriesGrid.innerHTML = "";

  for (const country of countries) {
    let currencyName = "N/A";
    if (country.currencies) {
      currencyName = country.currencies[0].name;
    }

    const card = document.createElement("div");
    card.className = "country-card";

    card.innerHTML = `
            <img src="${country.flags.svg}" alt="${country.name} flag">
            <div class="card-body">
                <h2>${country.name}</h2>
                <p><span>Population:</span> ${country.population.toLocaleString()}</p>
                <p><span>Region:</span> ${country.region}</p>
                <p><span>Capital:</span> ${country.capital || "N/A"}</p>
            </div>
        `;

    countriesGrid.appendChild(card);
  }
}

function filterData() {
  const searchTerm = searchInput.value.toLowerCase();
  const regionTerm = regionFilter.value;
  const filtered = [];

  for (const country of allCountries) {
    const countryName = country.name.toLowerCase();

    const matchesSearch = countryName.indexOf(searchTerm) !== -1;

    let matchesRegion = false;
    if (regionTerm === "" || country.region === regionTerm) {
      matchesRegion = true;
    }

    if (matchesSearch && matchesRegion) {
      filtered.push(country);
    }
  }

  renderCountries(filtered);
}

searchInput.addEventListener("input", filterData);
regionFilter.addEventListener("change", filterData);

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  const icon = themeToggle.querySelector("i");
  const text = themeToggle.querySelector("span");

  if (document.body.className === "dark-mode") {
    text.innerText = "Light Mode";
    icon.className = "fa-solid fa-sun";
  } else {
    text.innerText = "Dark Mode";
    icon.className = "fa-regular fa-moon";
  }
});

fetchCountries();

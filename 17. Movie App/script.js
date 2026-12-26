// Set in config.js, which is not committed. See config.example.js.
const API_KEY = window.TMDB_API_KEY;
const API_URL = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&page=1&api_key=" + API_KEY;

const IMG_PATH = "https://image.tmdb.org/t/p/w1280";

const SEARCH_API = "https://api.themoviedb.org/3/search/movie?api_key=" + API_KEY + "&query=";

// TMDB titles/overviews are community-edited; escape before building HTML
const escapeHTML = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const form = document.getElementById("form");
const search = document.getElementById("search");
const movie = document.getElementById("main");

getMovies(API_URL);

async function getMovies(url) {
    if (!API_KEY) {
        movie.textContent = "Add your TMDB API key: copy config.example.js to config.js.";
        return;
    }

    const res = await fetch(url);
    const data = await res.json();

    showMovies(data.results);
}

function showMovies(movies) {
    main.innerHTML = "";
    movies.forEach((movie) => {
        const { title, poster_path, vote_average, overview } = movie;

        const movieEl = document.createElement("div");
        movieEl.classList.add("movie");
        movieEl.innerHTML = `
            <img src="${escapeHTML(IMG_PATH + poster_path)}">
            <div class="movie-info">
                <h3>${escapeHTML(title)}</h3>
                <span class="${getClassByRate(vote_average)}">${escapeHTML(vote_average)}</span>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                ${escapeHTML(overview)}
            </div>
        `;
        main.appendChild(movieEl);
    });
}

function getClassByRate(vote) {
    if (vote >= 8) {
        return "green";
    } else if (vote >= 5) {
        return "orange";
    } else {
        return "red";
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchTerm = search.value;

    if (searchTerm && searchTerm !== "") {
        getMovies(SEARCH_API + encodeURIComponent(searchTerm));
        search.value = "";
    } else {
        window.location.reload();
    }
});

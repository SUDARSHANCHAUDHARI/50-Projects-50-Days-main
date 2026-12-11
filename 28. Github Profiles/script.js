const APIURL = "https://api.github.com/users/";

const form = document.getElementById("form");
const search = document.getElementById("search");
const main = document.getElementById("main");

// GitHub profile fields are user-controlled; escape before building HTML
const escapeHTML = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function getUser(username) {
    try {
        const { data } = await axios(APIURL + username);
        createUserCard(data);
        getRepos(username);
    } catch (err) {
        if (err.response && err.response.status === 404) {
            createErrorCard("No Profile with this Username :(");
        }
    }
}

async function getRepos(username) {
    try {
        const { data } = await axios(APIURL + username + "/repos?sort=created");
        addReposToCard(data);
    } catch (err) {
        createErrorCard("Problem in Fetching Repos :(");
    }
}

function createUserCard(user) {
    const { name, avatar_url, bio, followers, following, public_repos } = user;
    const cardHTML = `<div class="card">
        <div>
            <img src="${escapeHTML(avatar_url)}" alt="${escapeHTML(name)}" class="avatar"/>
        </div>
        <div class="user-info">
            <h2>${escapeHTML(name)}</h2>
            <p>${escapeHTML(bio)}</p>
            <ul>
                <li>${escapeHTML(followers)} <strong>Followers</strong></li>
                <li>${escapeHTML(following)} <strong>Following</strong></li>
                <li>${escapeHTML(public_repos)} <strong>Repos</strong></li>
            </ul>

            <div id="repos"></div>
        </div>
    </div>`;
    main.innerHTML = cardHTML;
}

function createErrorCard(msg) {
    const cardHTML = `
        <div class="card">
            <h1>${msg}</h1>
        </div>
    `;
    main.innerHTML = cardHTML;
}

function addReposToCard(repos) {
    const reposEl = document.getElementById("repos");

    repos.slice(0, 5).forEach((repo) => {
        const repoEl = document.createElement("a");
        repoEl.classList.add("repo");
        repoEl.href = repo.html_url;
        repoEl.target = "_blank";
        repoEl.innerText = repo.name;

        reposEl.appendChild(repoEl);
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = search.value;

    if (user) {
        getUser(user);
        search.value = "";
    }
});

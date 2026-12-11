const result = document.getElementById('result')
const filter = document.getElementById('filter')
const listItems = []

// third-party API data; escape before building HTML
const escapeHTML = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

getData()

filter.addEventListener('input', (e) => filterData(e.target.value))

async function getData() {
    const res = await fetch('https://randomuser.me/api?results=50')

    const { results } = await res.json()

    // Clear result
    result.innerHTML = ''

    results.forEach(user => {
        const li = document.createElement('li')

        listItems.push(li)

        li.innerHTML = `
            <img src="${escapeHTML(user.picture.large)}" alt="${escapeHTML(user.name.first)}">
            <div class="user-info">
                <h4>${escapeHTML(user.name.first)} ${escapeHTML(user.name.last)}</h4>
                <p>${escapeHTML(user.location.city)}, ${escapeHTML(user.location.country)}</p>
            </div>
        `

        result.appendChild(li)
    })
}

function filterData(searchTerm) {
    listItems.forEach(item => {
        if(item.innerText.toLowerCase().includes(searchTerm.toLowerCase())) {
            item.classList.remove('hide')
        } else {
            item.classList.add('hide')
        }
    })
}
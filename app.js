
const cards = [...document.querySelectorAll('.problem-card')];
const checks = [...document.querySelectorAll('[data-check]')];
const key = 'kiso-pro-late-100-v1';

let done = {};

try {
    done = JSON.parse(localStorage.getItem(key) || '{}') || {};
} catch (e) {}

function progress() {
    const n = checks.filter(c => c.checked).length;
    document.querySelector('#done-count').textContent = n;
    document.querySelector('#progress').value = n;
}

checks.forEach(c => {
    c.checked = !!done[c.dataset.check];

    c.addEventListener('change', () => {
        done[c.dataset.check] = c.checked;

        try {
            localStorage.setItem(key, JSON.stringify(done));
        } catch (e) {}

        progress();
    });
});

let group = 'all';
const search = document.querySelector('#search');

function filter() {
    const q = search.value.trim().toLowerCase();
    let count = 0;

    cards.forEach(c => {
        const show =
            (group === 'all' || c.dataset.group === group) &&
            c.dataset.search.toLowerCase().includes(q);

        c.hidden = !show;

        if (show) count++;
    });

    document.querySelector('#empty-state').hidden = count !== 0;
}

document.querySelectorAll('[data-filter]').forEach(b => {
    b.addEventListener('click', () => {
        group = b.dataset.filter;

        document.querySelectorAll('[data-filter]').forEach(x => {
            x.classList.toggle('active', x === b);
        });

        filter();
    });
});

search.addEventListener('input', filter);

progress();
filter();

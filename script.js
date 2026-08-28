const projects = [
  { title: 'Election data, made legible', type: 'Data analytics', description: 'An interactive dashboard that turns complex election datasets into clear regional stories and decision-ready insights.', tags: ['Python', 'Power BI', 'SQL'], number: '01', color: 'coral' },
  { title: 'AI resume analyzer', type: 'Machine learning', description: 'A focused NLP tool that compares a resume to a role, surfaces skill gaps, and makes the next application sharper.', tags: ['Python', 'NLP', 'Scikit-learn'], number: '02', color: 'lime' },
  { title: 'E-commerce, end to end', type: 'Software engineering', description: 'A full-stack storefront with product discovery, cart management, and a clean service layer built for iteration.', tags: ['Java', 'Spring Boot', 'MySQL'], number: '03', color: 'blue' },
  { title: 'Prediction system', type: 'Applied AI', description: 'A practical prediction workflow from data preparation to evaluation, with an emphasis on transparent model behavior.', tags: ['Pandas', 'TensorFlow', 'Matplotlib'], number: '04', color: 'yellow' }
]

const grid = document.querySelector('#project-grid')
const filters = document.querySelector('#filters')
const filterNames = ['All', ...new Set(projects.map((project) => project.type))]

function renderProjects(filter = 'All') {
  grid.innerHTML = projects.filter((project) => filter === 'All' || project.type === filter).map((project) => `<article class="project-card ${project.color}"><div class="project-top"><span>${project.number}</span><span>${project.type}</span></div><div class="project-mark"><span>${project.number}</span>↗</div><h3>${project.title}</h3><p>${project.description}</p><div class="tags">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div></article>`).join('')
  document.querySelectorAll('.filter').forEach((button) => button.classList.toggle('active', button.dataset.filter === filter))
}

filters.innerHTML = filterNames.map((filter) => `<button class="filter" data-filter="${filter}">${filter}</button>`).join('')
filters.addEventListener('click', (event) => { if (event.target.matches('.filter')) renderProjects(event.target.dataset.filter) })
renderProjects()

const app = document.querySelector('#app')
document.querySelector('#theme-toggle').addEventListener('click', (event) => { app.classList.toggle('light'); const light = app.classList.contains('light'); event.currentTarget.textContent = light ? '☾' : '☼'; event.currentTarget.setAttribute('aria-label', light ? 'Use dark mode' : 'Use light mode') })
document.querySelector('#menu-toggle').addEventListener('click', (event) => { const links = document.querySelector('#nav-links'); links.classList.toggle('open'); event.currentTarget.setAttribute('aria-expanded', links.classList.contains('open')) })
document.querySelectorAll('#nav-links a').forEach((link) => link.addEventListener('click', () => document.querySelector('#nav-links').classList.remove('open')))
document.querySelector('#contact-form').addEventListener('submit', (event) => { event.preventDefault(); window.location.href = 'mailto:jaydevkale@example.com?subject=Portfolio inquiry' })
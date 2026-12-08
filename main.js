// Each item: the id of the section in index.html + the component folder to load into it.
const components = [
  { id: "navbar", name: "navbar" },
  { id: "home", name: "hero" },
  { id: "stats", name: "stats" },
  { id: "about", name: "about" },
  { id: "skills", name: "skills" },
  { id: "services", name: "services" },
  { id: "projects", name: "projects" },
  { id: "experience", name: "experience" },
  { id: "contact", name: "contact" },
  { id: "footer", name: "footer" },
];

async function loadComponent({ id, name }) {
  const section = document.getElementById(id);
  const path = `components/${name}/${name}`;

  try {
    const response = await fetch(`${path}.html`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    section.innerHTML = await response.text();
  } catch (error) {
    console.error(`Could not load the "${name}" component:`, error);
    return;
  }

  try {
    const module = await import(`../${path}.js`);
    module.init(section);
  } catch (error) {
    console.error(`Could not run the "${name}" script:`, error);
  }
}

async function loadAll() {
  await Promise.all(components.map(loadComponent));

  // Sections load after the page does, so jump to a #hash target now.
  if (location.hash) {
    document.querySelector(location.hash)?.scrollIntoView();
  }
}

loadAll();

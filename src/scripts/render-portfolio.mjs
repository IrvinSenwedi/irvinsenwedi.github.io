import history from '../data/experience.json' with { type: 'json' };
import projects from '../data/projects.json' with { type: 'json' };

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function milestone(entry, heading) {
  const { logo, period, role, organization, duties, qualifications } = entry;
  const brand = logo.split('.')[0];
  return `<article class="milestone">
    ${heading}
    ${logo ? `<img class="organization-logo organization-logo--${escape(brand)}" src="%BASE_URL%assets/organizations/${escape(logo)}" alt="">` : ''}
    ${period ? `<p class="period">${escape(period)}</p>` : ''}
    <h3>${escape(organization)}</h3>
    ${role ? `<p>${escape(role)}</p>` : ''}
    ${duties.length ? `<ul class="role-duties">${duties.map(text => `<li>${escape(text)}</li>`).join('')}</ul>` : ''}
    ${qualifications.length ? `<dl class="qualifications">${qualifications.map(([title, details]) =>
      `<div><dt>${escape(title)}</dt><dd>${escape(details)}</dd></div>`).join('')}</dl>` : ''}
  </article>`;
}

function timeline(key, title) {
  const heading = `<h2 id="${key}-title">${title}</h2>`;
  return `<section aria-labelledby="${key}-title">
    ${history[key].map((entry, index) => milestone(entry, index === 0 ? heading : '')).join('')}
  </section>`;
}

export function renderPortfolio(html) {
  if (!html.includes('<!-- history -->')) return html;
  const entries = timeline('experience', 'Experience') + timeline('education', 'Education');
  return html.replace('<!-- history -->', () => entries).replace(/<!-- copy:([\w-]+) -->/g, (_, id) => {
    const project = projects.find(item => item.id === id);
    if (!project) throw new Error(`Missing project data for ${id}`);
    return `<div class="project-copy">
      <h3>${escape(project.name)}</h3>
      <dl class="project-overview">
        <dt>Problem</dt><dd>${escape(project.problem)}</dd>
        <dt>Solution</dt><dd>${escape(project.solution)}</dd>
        <dt>Tech stack</dt><dd data-stack>${escape(project.stack.join(' · '))}</dd>
      </dl>
    </div>`;
  });
}

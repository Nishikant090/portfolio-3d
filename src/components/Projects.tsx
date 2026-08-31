import { profile, projects } from "../data/profile";
import { Reveal } from "./Reveal";
import { ArrowUpRight } from "./icons";

export function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Things I&rsquo;ve built</h2>
          <p className="section-lead">
            A sample straight from my GitHub. The one-line summaries are my own &mdash; open a repo for
            the full story.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((p) => (
            <Reveal key={p.name}>
              <a className="card project-card" href={p.repo} target="_blank" rel="noreferrer">
                <h3>
                  {p.title}
                  <ArrowUpRight />
                </h3>
                <p>{p.blurb}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="pill">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-foot">
                  <span className="lang-dot" style={{ background: p.langColor }} aria-hidden="true" />
                  {p.language}
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="projects-more">
          <a
            className="btn btn-ghost"
            href={`${profile.links.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            View all repositories <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

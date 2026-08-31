import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { ArrowUpRight, GitHubIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-inner">
          <Reveal>
            <p className="eyebrow">{profile.role}</p>
          </Reveal>

          <Reveal>
            <h1>
              <span className="line">{profile.headline[0]}</span>
              <span className="line grad-text">{profile.headline[1]}</span>
            </h1>
          </Reveal>

          <Reveal>
            <p className="lead">{profile.summary}</p>
          </Reveal>

          <Reveal>
            <div className="hero-cta">
              <a href="#work" className="btn btn-primary">
                View work <ArrowUpRight />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in touch
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <GitHubIcon /> GitHub
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="line" /> Scroll
      </div>
    </section>
  );
}

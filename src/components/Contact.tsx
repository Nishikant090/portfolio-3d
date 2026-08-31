import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Contact() {
  const { github, linkedin, resume } = profile.links;

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>
            Let&rsquo;s build <span className="grad-text">something</span>.
          </h2>
          <p>
            I&rsquo;m open to roles and interesting collaborations across ML and full-stack work. The
            fastest way to reach me is email.
          </p>

          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <MailIcon /> {profile.email}
            </a>
            <a className="btn btn-ghost" href={github} target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub
            </a>
            {linkedin && (
              <a className="btn btn-ghost" href={linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
            )}
            {resume && (
              <a className="btn btn-ghost" href={resume} target="_blank" rel="noreferrer">
                <FileIcon /> Résumé
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

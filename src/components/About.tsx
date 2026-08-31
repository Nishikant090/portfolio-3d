import { profile } from "../data/profile";
import { renderRich } from "../lib/rich";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">About</p>
          <h2 className="section-title">A bit about me</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-body">
            {profile.about.map((para, i) => (
              <p key={i}>{renderRich(para)}</p>
            ))}
          </Reveal>

          <Reveal>
            <div className="card about-card">
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{profile.role}</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>ML &middot; Data &middot; Full-stack web</dd>
                </div>
                {profile.location && (
                  <div>
                    <dt>Based in</dt>
                    <dd>{profile.location}</dd>
                  </div>
                )}
                <div>
                  <dt>Currently</dt>
                  <dd>Open to new opportunities</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

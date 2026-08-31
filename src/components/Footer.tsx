import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>
          &copy; {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React, Three.js &amp; deployed on Render</span>
        <a href="#top">Back to top &uarr;</a>
      </div>
    </footer>
  );
}

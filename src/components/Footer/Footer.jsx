import { Link } from "react-router-dom";
import githubIcon from "../../images/github-icon.png";
import linkedinIcon from "../../images/linkedin.jpg";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <p className="footer__copyright">
        &copy; 2025 Supersite, desenvolvido por Osvaldo Brito
      </p>

      <div className="footer__right">
        <div className="footer__links">
          <Link
            to="/"
            className="footer__home"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Início
          </Link>

          <a
            href="https://tripleten.com.br/?utm_source=google&utm_medium=cpc&utm_campaign=inhouse_gl_bra_meet-special_allprofs_ua_sem_brand&utm_content=cid--20383245490_gid--150664729879_network--g_placement--_dvc--c_tid--kwd-2269818305501_mt--p_creative--695439828939&utm_term=tripleten%20brasil&gad_source=1&gad_campaignid=20383245490&gbraid=0AAAAAp8r91C9ZMsAmAgApYQfaRAobT0vc&gclid=CjwKCAiA2svIBhB-EiwARWDPjtV3QIwfFenNe10-8ILjwe1oGU7N7tCRXcP6NbekFCMYYWpGINSblhoCTBQQAvD_BwE"
            className="footer__tripleten"
          >
            TripleTen
          </a>
        </div>

        <div className="footer__social">
          <a href="https://github.com/britoosvaldo">
            <img
              src={githubIcon}
              alt="GitHub"
              className="footer__github-icon"
            />
          </a>
          <a href="https://www.linkedin.com/in/osvaldo-brito-175b9a234/">
            <img
              src={linkedinIcon}
              alt="LinkedIn"
              className="footer__linkedin-icon"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

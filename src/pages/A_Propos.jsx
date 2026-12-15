import SiteNav from "../components/SiteNav";
import AboutBento from "../components/AboutBento";
import useReveal from "../utils/useReveal";

export default function A_Propos() {
  useReveal();

  return (
    <div className="About page">
      <SiteNav retour={true} />
      <h1>À propos de moi</h1>
      <AboutBento />
    </div>
  );
}

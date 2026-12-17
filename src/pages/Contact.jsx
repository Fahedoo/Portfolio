import SiteNav from "../components/SiteNav";
import ContactForm from "../components/ContactForm";
import ContactPlatforms from "../components/ContactPlatforms";

export default function Contact() {
  return (
    <div className="Contact page">
      <SiteNav retour={true} />
      <h1>Contact</h1>
      <div className="contact-container">
        <ContactForm />
        <ContactPlatforms />
      </div>
    </div>
  );
}

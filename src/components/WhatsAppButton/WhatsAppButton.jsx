
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const WhatsAppButton = () => {
  const message = encodeURIComponent(
    "Hello eBizz Software, I would like to know more about your software solutions."
  );

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <a
      href={whatsappURL}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with eBizz Software on WhatsApp"
    >
      <span className="whatsapp-tooltip">
        Chat on WhatsApp
      </span>

      <span className="whatsapp-icon">
        <FaWhatsapp />
      </span>
    </a>
  );
};

export default WhatsAppButton;

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
const Footer = () => {
  return (
    <footer className="flex flex-col items-center mt-40 mb-20">
      <ul className="flex gap-4 text-Blue-500 mb-8">
        <li>
          <a
            href="#"
            target="_blank "
            className="rounded-full p-1 border border-Blue-200/30 hover:bg-Blue-500 hover:text-white"
          >
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
        </li>
        <li>
          <a
            href="#"
            target="_blank "
            className="rounded-full p-1 border border-Blue-200/30 hover:bg-Blue-500 hover:text-white"
          >
            <FontAwesomeIcon icon={faTwitter} />
          </a>
        </li>
        <li>
          <a
            href="#"
            target="_blank "
            className="rounded-full p-1 border border-Blue-200/30 hover:bg-Blue-500 hover:text-white"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </li>
      </ul>
      <p className="text-xs sm:text-base">&copy; Copyright Ping. All rights reserved.</p>
    </footer>
  );
};
export default Footer;

import { Link } from "react-router-dom";
import logo from "../assets/id-alliance-logo.png";

export default function Logo({ inverse = false }) {
  return (
    <Link className={`logo ${inverse ? "logo--inverse" : ""}`} to="/" aria-label="ID Alliance home">
      <img src={logo} alt="Infectious Disease Alliance" />
    </Link>
  );
}

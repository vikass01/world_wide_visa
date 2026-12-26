import CanvasBackdrop from "./CanvasBackdrop";
import { FaPlane } from "react-icons/fa";
import "./gallery.css";
export default function PageIntro({ label, title, description }) {
  return (
    <div className="travelIntro">
      <div className="bound">
        <CanvasBackdrop />
        <small>
          <FaPlane /> {label}
        </small>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiShare2, FiX } from "react-icons/fi";
import { SiX } from "react-icons/si";

export default function SocialMenu() {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  const url = encodeURIComponent(window.location.origin + pathname);
  useEffect(() => setOpen(false), [pathname]);
  const links = [
    ["WhatsApp", FaWhatsapp, "#087f48", "https://wa.me/?text=" + url],
    [
      "Facebook",
      FaFacebookF,
      "#1764dc",
      "https://www.facebook.com/sharer/sharer.php?u=" + url,
    ],
    [
      "LinkedIn",
      FaLinkedinIn,
      "#0967a7",
      "https://www.linkedin.com/sharing/share-offsite/?url=" + url,
    ],
    ["X", SiX, "#111827", "https://twitter.com/intent/tweet?url=" + url],
  ];
  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!menu.current?.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div
      className="socialDock"
      ref={menu}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close sharing options" : "Share this page"}
        aria-expanded={open}
        aria-controls="socialLinks"
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiShare2 />}
      </button>
      <div id="socialLinks" hidden={!open}>
        {links.map(([name, Icon, color, href]) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"Share on " + name}
            onClick={() => {
              setOpen(false);
              toggle.current.focus();
            }}
          >
            <span>{name}</span>
            <i style={{ backgroundColor: color }}>
              <Icon />
            </i>
          </a>
        ))}
      </div>
    </div>
  );
}

import { FiDownload } from "react-icons/fi";

// Replace public/cv.pdf to update the CV everywhere.
export const CV = { href: "/cv.pdf", fileName: "Ekram-Husain-CV.pdf" };

/** "Download CV" button for page sections. */
export default function CvButton({ className = "" }) {
  return (
    <a
      href={CV.href}
      download={CV.fileName}
      className={`group/cv inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover ${className}`}
    >
      Download CV
      <FiDownload
        size={16}
        className="transition-transform duration-300 group-hover/cv:translate-y-0.5"
      />
    </a>
  );
}

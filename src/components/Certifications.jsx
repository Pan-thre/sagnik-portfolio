import { Award } from "lucide-react";

const certs = [
  {
    title: "Web Development",
    org: "Internshala",
    year: "2022",
    link: "https://example.com/cert/web-development",
  },
  {
    title: "Programming Essentials in Python",
    org: "CISCO",
    year: "2024",
    link: "https://example.com/cert/python",
  },
  {
    title: "MERN Stack Development",
    org: "Self/Training",
    year: "Ongoing",
    link: "",
  },
];

export default function Certifications() {
  return (
    <section id="certs" className="section">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 gradient-text">Certifications</h2>

      <div className="grid gap-4">
        {certs.map((c) => (
          <div
            key={c.title}
            className="card border-l-4 border-blue-500 dark:border-blue-400 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:scale-[1.01] transition-transform"
          >
            {/* Left Section */}
            <div className="flex items-start gap-3">
              <Award
                className="w-6 h-6 text-blue-500 dark:text-blue-400 mt-1 flex-shrink-0"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold">{c.title}</h3>
                <div className="text-sm sm:text-base text-neutral-500 dark:text-neutral-300">
                  {c.org} • {c.year}
                </div>
              </div>
            </div>

            {/* Right Section */}
            {c.link && (
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`View credential for ${c.title}`}
                className="px-3 py-2 sm:py-1 text-sm sm:text-base w-full sm:w-auto rounded-lg border border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-center transition"
              >
                View Credential
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

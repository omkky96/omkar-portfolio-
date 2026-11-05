import Image from "next/image";
import Nav from "@/components/Nav";
import ContactForm from "@/components/ContactForm";
import { profile, skills, services, education, experience, projects } from "@/lib/data";

const lvl: Record<string, string> = {
  Core: "bg-blue-600 text-white", Working: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-100",
  Growing: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
};
const Sec = ({ id, title, sub, alt, children }: { id: string; title: string; sub?: string; alt?: boolean; children: React.ReactNode }) => (
  <section id={id} className={`py-20 ${alt ? "bg-slate-50 dark:bg-navy-800/40" : ""}`}>
    <div className="container-x"><h2 className="h2">{title}</h2>
      {sub && <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">{sub}</p>}
      <div className="mt-10">{children}</div></div>
  </section>
);

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section id="home" className="relative overflow-hidden bg-navy-900 py-24 text-white"
          style={{ backgroundImage: "radial-gradient(ellipse 60% 70% at 85% 20%,rgba(59,130,246,.45),transparent 60%),radial-gradient(ellipse 50% 60% at 5% 90%,rgba(99,102,241,.3),transparent 60%),linear-gradient(135deg,#050d1c,#0b1f44 55%,#13357a)" }}>
          <div className="container-x relative grid items-center gap-12 md:grid-cols-[1.4fr_.8fr]">
            <div>
              <span className="rounded-full bg-white/10 px-4 py-1 text-sm">Open to freelance projects &amp; full-time roles</span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">Hi, I’m {profile.name}</h1>
              <p className="mt-3 text-xl font-semibold text-blue-200">{profile.title}</p>
              <p className="mt-4 max-w-xl text-slate-300">B.Sc. Computer Science graduate (MSc IT ongoing) with 1.5+ years of experience in data entry, Excel reporting and office administration. I deliver careful, accurate work and learn new tools quickly.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#hire" className="btn bg-white text-navy-800 hover:bg-slate-200">Hire Me</a>
                <a href="#portfolio" className="btn border-2 border-white text-white hover:bg-white/10">View My Work</a>
              </div>
            </div>
            <div className="mx-auto w-56 md:w-full md:max-w-xs">
              <Image src="/profile.jpg" alt="Portrait of Omkar Tekale in a black blazer and white shirt" width={640} height={640} priority
                className="aspect-square rounded-full border-4 border-white/40 object-cover shadow-2xl ring-8 ring-blue-400/20" />
            </div>
          </div>
        </section>

        <Sec id="about" title="About Me">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <p>I am a B.Sc. Computer Science graduate and I am pursuing my MSc IT. I have worked as a Digital Service Assistant, handling data entry, Excel reports, documentation and email communication.</p>
              <p><strong>Career objective:</strong> to build a long-term career, as a freelancer or in a full-time role, by delivering accurate work, earning trust and growing my skills in data, research and AI tools.</p>
            </div>
            <ul className="list-disc space-y-2 pl-5">
              <li>Accuracy first: I double-check my output.</li><li>Clear, regular communication.</li>
              <li>On-time delivery with honest updates.</li><li>Quick to learn new tools and workflows.</li>
            </ul>
          </div>
        </Sec>

        <Sec id="skills" title="Skills" sub="Core = used daily · Working = used regularly · Growing = actively learning." alt>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(s => (
              <div key={s.name} className="card"><span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${lvl[s.level]}`}>{s.level}</span>
                <h3 className="mt-3 font-semibold">{s.name}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.note}</p></div>
            ))}
          </div>
        </Sec>

        <Sec id="services" title="Services" sub="How I can help your business.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([t, d]) => <div key={t} className="card"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{d}</p></div>)}
          </div>
        </Sec>

        <Sec id="portfolio" title="Portfolio" sub="Sample placeholders only. These are not real client projects. Real work will replace them." alt>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map(([t, d, tools]) => (
              <div key={t} className="card"><span className="rounded bg-amber-200 px-2 py-0.5 text-xs font-bold text-amber-900">SAMPLE PLACEHOLDER</span>
                <h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{d}</p>
                <p className="mt-2 text-xs text-slate-500">Tools: {tools}</p></div>
            ))}
          </div>
        </Sec>

        <Sec id="experience" title="Experience">
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-lg font-semibold">{experience.role}</h3>
            <p className="font-medium text-blue-600 dark:text-blue-300">{experience.company} · {experience.period}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-400">{experience.points.map(p => <li key={p}>{p}</li>)}</ul>
          </div>
          <h3 className="mt-12 text-xl font-bold">Education</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {education.map(([t, d]) => <div key={t} className="card"><h4 className="font-semibold">{t}</h4><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{d}</p></div>)}
          </div>
          <p className="mt-4 text-sm text-slate-500">Certifications: Advanced Excel · CCC. Languages: Marathi (fluent), Hindi (good), English (working proficiency).</p>
        </Sec>

        <Sec id="testimonials" title="Testimonials" sub="Only genuine, approved client reviews will appear here." alt>
          <div className="card text-slate-600 dark:text-slate-400">No reviews yet. The rating and review system comes in a later phase, and reviews will be shown only after I approve them.</div>
        </Sec>

        <Sec id="hire" title="Hire Me">
          <div className="rounded-2xl bg-gradient-to-r from-navy-800 to-navy-700 p-8 text-white md:p-12">
            <h3 className="text-2xl font-bold">Looking for accurate data, research or Excel support?</h3>
            <p className="mt-2 max-w-xl text-slate-200">I work with clients in any time zone. Tell me what you need and I will reply with how I would approach it.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="btn bg-white text-navy-800 hover:bg-slate-200">Start a Conversation</a>
              <a href={profile.truelancer} target="_blank" rel="noopener noreferrer" className="btn border-2 border-white text-white hover:bg-white/10">Truelancer Profile</a>
            </div>
          </div>
        </Sec>

        <Sec id="contact" title="Contact Me" alt>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-3">
              <p>Have a project or a full-time opening in mind? Send a message and I will reply as soon as possible.</p>
              <p>📧 <a className="text-blue-600 underline dark:text-blue-300" href={`mailto:${profile.email}`}>{profile.email}</a></p>
              <p>📍 {profile.location}</p>
              <p>💼 <a className="text-blue-600 underline dark:text-blue-300" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a className="text-blue-600 underline dark:text-blue-300" href={profile.truelancer} target="_blank" rel="noopener noreferrer">Truelancer</a></p>
            </div>
            <ContactForm />
          </div>
        </Sec>
      </main>
      <footer className="bg-navy-900 py-6 text-center text-sm text-slate-400">© 2026 Omkar Tekale · {profile.title}</footer>
    </>
  );
}

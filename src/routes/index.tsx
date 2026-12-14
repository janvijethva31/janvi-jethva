import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import profilePhoto from "@/assets/janvi-profile.png.asset.json";
import smartDeskImage from "@/assets/smartdesk2.png.asset.json";
import resumePdf from "@/assets/Janvi_Resume_2026.pdf.asset.json";
import copilotCertificate from "@/assets/janvi-microsoft-copilot-python-certificate.pdf.asset.json";
import {
  Mail, Linkedin, Github, ArrowRight, Download, Send, GraduationCap, Code2, Server,
  Database, Smartphone, Layout, Award, Briefcase, Monitor, Menu, X, CheckCircle2, Instagram, Youtube,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janvi Jethva — BCA Student & Aspiring Software Developer" },
      { name: "description", content: "Portfolio of Janvi Jethva: BCA student at Saurashtra University, aspiring web and software developer. Skills, projects and contact." },
      { property: "og:title", content: "Janvi Jethva — Developer Portfolio" },
      { property: "og:description", content: "BCA student, aspiring web & software developer. See skills, projects and get in touch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "janvijethva31@gmail.com";
const GMAIL_INBOX = "https://mail.google.com/mail/u/0/#inbox";
const LINKEDIN = "https://www.linkedin.com/in/janvi-jethva-534011373/";
const GITHUB = "https://github.com/janvijethva31";
const EMAILJS_SERVICE_ID = "service_9on3908";
const EMAILJS_TEMPLATE_ID = "template_eoguqxf";
const EMAILJS_PUBLIC_KEY = "1oHse7X8ke9NjNQJ0";
const NAV = ["about", "education", "skills", "projects", "certifications", "experience", "contact"];

const SKILLS = [
  { group: "Frontend", icon: Layout, items: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
  { group: "Programming", icon: Code2, items: ["Python", "C", "C++", "C#", "Java"] },
  { group: "Backend", icon: Server, items: ["PHP", "Laravel", "ASP.NET"] },
  { group: "Database", icon: Database, items: ["MySQL"] },
  { group: "Other", icon: Smartphone, items: ["Android Development"] },
];

const FEATURES = ["Employee Management", "Department Management", "Attendance Management", "Leave Management", "Task Assignment", "SMTP Email Notifications", "Admin Settings"];

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border/60 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[0.35em] text-accent uppercase">{eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">{title}</h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

const btn = "inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5";

function Index() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const subject = String(f.get("subject") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();

    setFormStatus(null);
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name, email, from_name: name, from_email: email, reply_to: email, subject, message },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      form.reset();
      const successMessage = "Your message has been sent successfully. Thank you for reaching out!";
      setFormStatus({ type: "success", message: successMessage });
      toast.success(successMessage);
    } catch {
      const errorMessage = "We couldn't send your message. Please try again or email Janvi directly.";
      setFormStatus({ type: "error", message: errorMessage });
      toast.error(errorMessage);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="font-display text-xl">Janvi Jethva<span className="text-primary">.</span></a>
          <ul className="hidden gap-6 lg:flex">
            {NAV.map((n) => (
              <li key={n}><a href={`#${n}`} className="text-sm capitalize text-muted-foreground transition-colors hover:text-primary">{n}</a></li>
            ))}
          </ul>
          <button type="button" className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </nav>
        {open && (
          <ul id="mobile-navigation" className="space-y-1 border-t border-border/60 px-6 py-4 lg:hidden">
            {NAV.map((n) => (
              <li key={n}><a onClick={() => setOpen(false)} href={`#${n}`} className="block py-2 capitalize text-muted-foreground hover:text-primary">{n}</a></li>
            ))}
          </ul>
        )}
      </header>

      <section id="home" className="relative overflow-hidden bg-hero px-6 pt-32 pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.3fr_1fr]">
          <div className="animate-rise">
            <p className="text-xs font-semibold tracking-[0.35em] text-accent uppercase">Portfolio · 2026</p>
            <h1 className="mt-5 font-display text-5xl leading-tight md:text-7xl">
              Hi, I'm <br /><span className="text-primary">Janvi Jethva</span>
            </h1>
            <p className="mt-5 text-lg font-medium">BCA Student | Aspiring Full Stack Developer</p>
            <p className="mt-4 max-w-xl text-muted-foreground">
              I'm passionate about technology, web development and software development. I enjoy learning new programming languages, solving problems and building creative applications.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={`${btn} bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20`}>View My Projects <ArrowRight size={16} /></a>
              <a href={resumePdf.url} download="Janvi_Resume_2026.pdf" className={`${btn} border border-accent/60 text-accent hover:bg-accent/10`}><Download size={16} /> Download Resume</a>
              <a href="#contact" className={`${btn} border border-border hover:border-primary hover:text-primary`}><Mail size={16} /> Contact Me</a>
            </div>
          </div>
          <div className="animate-rise mx-auto w-full max-w-sm [animation-delay:200ms]">
            <div className="rounded-sm bg-frame p-1.5 shadow-2xl shadow-primary/10">
              <div className="aspect-[4/5] overflow-hidden bg-card">
                <img src={profilePhoto.url} alt="Janvi Jethva" className="h-full w-full object-cover object-top" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="about" eyebrow="01 · About" title="About Me">
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
          I'm Janvi Jethva, a Bachelor of Computer Applications (BCA) student at Saurashtra University. I have a strong interest in Web Development and Software Development. I enjoy exploring new technologies, improving my programming skills and creating practical applications. My goal is to become a skilled software developer.
        </p>
      </Section>

      <Section id="education" eyebrow="02 · Education" title="Education">
        <div className="flex flex-col gap-6 rounded-lg border border-border bg-card p-8 transition-colors hover:border-primary/60 md:flex-row md:items-center">
          <GraduationCap size={48} className="shrink-0 text-primary" strokeWidth={1.4} />
          <div className="flex-1">
            <h3 className="font-display text-2xl">Bachelor of Computer Applications (BCA)</h3>
            <p className="mt-1 text-muted-foreground">Saurashtra University</p>
          </div>
          <dl className="grid grid-cols-3 gap-6 text-sm">
            {[["Semester", "6th"], ["Status", "Currently Studying"], ["Graduation", "2027"]].map(([k, v]) => (
              <div key={k}><dt className="text-xs tracking-widest text-accent uppercase">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="skills" eyebrow="03 · Skills" title="Technical Skills">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map(({ group, icon: Icon, items }) => (
            <div key={group} className="group rounded-lg border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/60">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-primary/10 p-2 text-primary"><Icon size={22} /></span>
                <h3 className="font-display text-xl">{group}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s} className="rounded-full border border-border px-3 py-1 text-sm transition-colors group-hover:border-primary/40">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="04 · Projects" title="Case Study: SmartDesk">
        <article className="grid overflow-hidden rounded-lg border border-border bg-card md:grid-cols-2">
          <div className="flex min-h-64 items-center justify-center bg-hero bg-muted p-8">
            <img src={smartDeskImage.url} alt="SmartDesk project" className="h-full max-h-80 w-full object-contain" />
          </div>
          <div className="p-8">
            <p className="text-xs tracking-[0.3em] text-accent uppercase">C# · Desktop Application</p>
            <h3 className="mt-2 font-display text-3xl">SmartDesk – Office Management System</h3>
            <p className="mt-3 text-muted-foreground">A C# desktop-based Office Management System designed to manage office activities and employee information efficiently.</p>
            <h4 className="mt-6 text-xs font-semibold tracking-[0.3em] text-accent uppercase">The Problem</h4>
            <p className="mt-2 text-sm text-muted-foreground">Offices often track employees, attendance, leave and tasks across scattered spreadsheets and emails, making records hard to keep accurate and teams hard to coordinate. SmartDesk brings these activities into one desktop application.</p>
            <h4 className="mt-6 text-xs font-semibold tracking-[0.3em] text-accent uppercase">Key Features</h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm"><CheckCircle2 size={16} className="text-primary" />{f}</li>
              ))}
            </ul>
            <h4 className="mt-6 text-xs font-semibold tracking-[0.3em] text-accent uppercase">Technologies Used</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {["C#", ".NET", "SMTP"].map((t) => <span key={t} className="rounded bg-secondary px-2 py-1 text-xs">{t}</span>)}
            </div>
          </div>
        </article>
      </Section>

      <Section id="certifications" eyebrow="05 · Certifications" title="Certifications">
        <div className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/60 sm:flex-row sm:items-center sm:p-8">
          <Award className="shrink-0 text-accent" size={36} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">Microsoft Learn</p>
            <h3 className="mt-2 font-display text-2xl">Using GitHub Copilot with Python</h3>
            <p className="mt-2 text-sm text-muted-foreground">Completed June 27, 2026 · Issued to Janvi Jethva</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={copilotCertificate.url} target="_blank" rel="noreferrer" className={`${btn} border border-border hover:border-primary hover:text-primary`}>View Certificate</a>
            <a href={copilotCertificate.url} download="Janvi_Jethva_Microsoft_Copilot_Python_Certificate.pdf" className={`${btn} bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20`}><Download size={16} /> Download PDF</a>
          </div>
        </div>
      </Section>

      <Section id="experience" eyebrow="06 · Experience" title="Work Experience">
        <div className="flex gap-5 border-l-2 border-primary pl-6">
          <Briefcase className="shrink-0 text-primary" />
          <div>
            <h3 className="font-display text-2xl">Fresher</h3>
            <p className="mt-2 max-w-2xl text-muted-foreground">Currently looking for opportunities to learn, grow and apply my technical skills in a professional environment.</p>
          </div>
        </div>
      </Section>

      <Section id="contact" eyebrow="07 · Contact" title="Let's Work Together">
        <div className="grid min-w-0 gap-10 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: EMAIL, href: GMAIL_INBOX },
              { icon: Linkedin, label: "LinkedIn", href: LINKEDIN },
              { icon: Github, label: "GitHub", href: GITHUB },
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-all hover:translate-x-1 hover:border-primary/60">
                <Icon className="text-primary" size={20} /><span className="break-all">{label}</span>
              </a>
            ))}
          </div>
          <form onSubmit={onSubmit} className="min-w-0 space-y-4 rounded-lg border border-border bg-card p-4 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0 space-y-2">
                <label htmlFor="contact-name" className="text-sm font-semibold">Name</label>
                <input id="contact-name" required maxLength={100} autoComplete="name" name="name" placeholder="Your name" className="w-full min-w-0 rounded-md border border-input bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
              </div>
              <div className="min-w-0 space-y-2">
                <label htmlFor="contact-email" className="text-sm font-semibold">Email address</label>
                <input id="contact-email" required maxLength={255} autoComplete="email" type="email" name="email" placeholder="Your email" className="w-full min-w-0 rounded-md border border-input bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-subject" className="text-sm font-semibold">Subject</label>
              <input id="contact-subject" required maxLength={150} name="subject" placeholder="Subject" className="w-full min-w-0 rounded-md border border-input bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
              <textarea id="contact-message" required maxLength={2000} name="message" rows={5} placeholder="Message" className="w-full min-w-0 rounded-md border border-input bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
            </div>
            {formStatus && (
              <p
                role={formStatus.type === "error" ? "alert" : "status"}
                aria-live={formStatus.type === "error" ? "assertive" : "polite"}
                className={`flex min-w-0 items-start gap-2 rounded-md border px-4 py-3 text-sm break-words ${formStatus.type === "error" ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-primary/40 bg-primary/10 text-primary"}`}
              >
                {formStatus.type === "success" ? <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> : <X size={18} className="mt-0.5 shrink-0" />}
                <span>{formStatus.message}</span>
              </p>
            )}
            <button type="submit" disabled={sending} className={`${btn} bg-primary text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60`}><Send size={16} /> {sending ? "Sending…" : "Send Message"}</button>
          </form>
        </div>
      </Section>

      <footer className="border-t border-border/60 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <p>Designed and Developed by <span className="text-foreground">Janvi Jethva</span></p>
          <div className="flex gap-4">
            <a href={GMAIL_INBOX} aria-label="Email" className="hover:text-primary"><Mail size={18} /></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary"><Linkedin size={18} /></a>
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary"><Github size={18} /></a>
            <a href="https://x.com/janvi_jethva31" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-primary"><X size={18} /></a>
            <a href="https://www.instagram.com/janvi_jethva31/" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-primary"><Instagram size={18} /></a>
            <a href="https://www.youtube.com/feed/you" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-primary"><Youtube size={18} /></a>
          </div>
          <p>© {new Date().getFullYear()} Janvi Jethva. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

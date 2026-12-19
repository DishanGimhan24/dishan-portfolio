// Single source of truth. Every value comes from the résumé.
export const PROFILE = {
  name: "Dishan Gimhan", first: "Dishan", initials: "DG",
  role: "Software Engineer | Full Stack Engineer", title: "Software Engineer | Full Stack Engineer",
  email: "kdgimhan@gmail.com", phone: "+94 763412162", phoneHref: "tel:+94763412162",
  location: "Colombo, Sri Lanka",
  summary: "Hi, I’m Dishan Gimhan a Software Engineer and BSc (Hons) Information Technology graduate from SLIIT, based in Colombo, Sri Lanka. I turn operational challenges into fast, reliable digital products, from POS systems and online stores to custom business portals.",
  extra: "I use Docker, CI/CD pipelines, and AWS cloud infrastructure alongside AI-driven workflows to ship secure, scalable applications reliably.",
  github: "https://github.com/DishanGimhan24", linkedin: "https://linkedin.com/in/dishangimhan",
  resume: "/resume.pdf", languages: "English – Fluent · Sinhala – Fluent",
  university: "Sri Lanka Institute of Information Technology (SLIIT)", degree: "BSc (Honours) in Information Technology",
  validTill: "2026",
};
export const NAV = [["about","About"],["skills","Skills"],["work","Work"],["highlights","Highlights"],["experience","Experience"],["contact","Contact"]] as const;

export type Skill = { name: string; sym: string; logo?: string; family: string; used?: string[] };
const S = (family: string, rows: [string, string, string?][]): Skill[] => rows.map(([name, sym, logo]) => ({ name, sym, logo, family }));
export const FAMILIES = ["Languages","Frontend","Backend","Databases","Cloud & DevOps","Machine learning","Tools"] as const;
export const SKILLS: Skill[] = [
  ...S("Languages",[["Java","Ja","java"],["Python","Py","python"],["JavaScript","Js","javascript"],["TypeScript","Ts","typescript"]]),
  ...S("Frontend",[["React","Re","react"],["Next.js","Nx","nextjs"],["Tailwind CSS","Tw","tailwindcss"],["HTML","Ht","html5"],["CSS","Cs","css3"],["TanStack Query","Tq"],["SWR","Sw"]]),
  ...S("Backend",[["Node.js","No","nodejs"],["NestJS","Ne","nestjs"],["Express.js","Ex","express"],["RESTful APIs","Rs"],["WebSockets","Ws"],["JWT","Jw"],["OAuth","Oa"],["RBAC","Rb"]]),
  ...S("Databases",[["MySQL","My","mysql"],["PostgreSQL","Pg","postgresql"],["MongoDB","Mo","mongodb"],["Redis","Rd","redis"]]),
  ...S("Cloud & DevOps",[["AWS","Aw","amazonwebservices"],["Nginx","Ng","nginx"],["Linux","Li","linux"],["Docker","Do","docker"],["Cloudflare","Cf","cloudflare"],["Git","Gi","git"],["Bitbucket","Bb","bitbucket"],["CI/CD","Ci"]]),
  ...S("Machine learning",[["XGBoost","Xg"],["TensorFlow","Tf"],["Keras","Ke"],["LSTM","Ls"],["scikit-learn","Sk","scikitlearn"],["Pandas","Pa","pandas"],["GeoPandas","Gp"],["FastAPI","Fa","fastapi"],["Gemini API","Gm"]]),
  ...S("Tools",[["Postman","Po","postman"],["VS Code","Vs","vscode"],["GitHub","Gh","github"],["Figma","Fi","figma"],["WordPress","Wp","wordpress"],["Claude Code","Cc"],["Cursor","Cu"],["Codex","Cx"]]),
];
export type ProjectLink = { href: string; label: string; primary?: boolean };
export type Project = { id: string; index: string; title: string; kicker: string; description: string; features: string[]; tech: string[]; links: ProjectLink[] };
export const PROJECTS: Project[] = [
  { id:"cicd", index:"01", title:"CI/CD AI Log Bot & Dashboard", kicker:"Full-stack project · DevOps & AI automation",
    description:"An automated CI/CD failure triage bot and Next.js control plane that analyzes broken GitHub Actions builds with Gemini, opens guarded auto-fix Pull Requests, sends instant HTML email reports with code patches, and lets engineers inspect diffs and merge fixes safely.",
    features:["HMAC-verified GitHub webhooks, secret redaction & loop prevention","Cost-aware Gemini routing (Flash-Lite → Flash → Pro) & USD tracking","Automated fix branches & PRs with path allowlists and conflict checks","Instant HTML email alerts with root cause, patch diff & direct PR links","Side-by-side diff drawer with guarded Merge, Close & Re-analyze actions","PBKDF2 auth, rate limiting, HttpOnly signed sessions & CSRF protection"],
    tech:["Next.js","React","TypeScript","Tailwind CSS","Python","FastAPI","PostgreSQL","CI/CD","GitHub","Gemini API"],
    links:[{ href:"https://github.com/DishanGimhan24/cicd-dashboard-ui", label:"Dashboard UI · GitHub", primary:true },{ href:"https://github.com/DishanGimhan24/cicd-log-bot", label:"Bot Backend · GitHub" }] },
  { id:"wildlife", index:"02", title:"Wildlife Conflict Prediction", kicker:"Academic project · AI & conservation",
    description:"An AI-powered early-warning platform that predicts human-wildlife conflict risks and helps officers protect communities and wildlife across Sri Lanka.",
    features:["XGBoost conflict prediction","LSTM risk forecasting","99.7% test-set accuracy","Vehicle collision and geospatial risk assessment","Community reporting and wildlife officer workflows","Feature importance and performance visualisations","FastAPI prediction services with Dockerised ML pipelines"],
    tech:["Python","XGBoost","TensorFlow","Keras","LSTM","scikit-learn","Pandas","GeoPandas","FastAPI","Docker","React"],
    links:[{ href:"https://wildlifeconflictframework.vercel.app/index.html", label:"View live website", primary:true }] },
  { id:"gaming", index:"03", title:"Online Gaming System", kicker:"Academic project · Java web",
    description:"A secure, user-friendly gaming registration platform.",
    features:["User registration","Login","Profile management"],
    tech:["Java","MySQL","HTML"],
    links:[{ href:"https://github.com/DishanGimhan24/JavaProject", label:"View on GitHub", primary:true }] },
];
export const HIGHLIGHTS = [
  { n:"40", unit:"%", label:"Faster page loads", detail:"Next.js SSR, TanStack Query/SWR, Redis caching and AWS CloudFront.", logo:"nextjs" },
  { n:"2", unit:"", label:"Years of experience", detail:"Associate Web Developer (2023–24), then Software Engineer (2025–now).", logo:"nodejs" },
  { n:"1", unit:"", label:"Gateway, many apps", detail:"WebXPay payments across multiple production applications.", logo:"nestjs" },
  { n:"5", unit:"", label:"Auth methods combined", detail:"Local auth, Google OAuth, JWT, RBAC and OTP email via AWS SES.", logo:"amazonwebservices" },
  { n:"2", unit:"", label:"Separate apps, one backend", detail:"Admin and User apps with clear access boundaries, led as a small team.", logo:"react" },
  { n:"∞", unit:"", label:"Async PDF reports", detail:"AWS Lambda decouples long report generation from the main server.", logo:"docker" },
];
export const EXPERIENCE = [
  { when:"Jun 2025 – Present", title:"Software Engineer", place:"The Web Sushi Pvt Ltd", detail:"POS systems and e-commerce platforms in Next.js, React, Node.js and NestJS; real-time WebSockets; AWS EC2, Lambda, SES and CloudFront; Nginx, Cloudflare and CI/CD; leads a small development team." },
  { when:"Sep 2023 – Sep 2024", title:"Associate Web Developer", place:"Aradhana Global Group of Companies", detail:"MERN stack features, schema design, indexing, RESTful APIs and middleware, async Node.js, and WordPress maintenance with error reports." },
  { when:"2022 – 2026", title:"BSc (Honours) in Information Technology", place:"SLIIT", detail:"Sri Lanka Institute of Information Technology." },
];

// Single source of truth. Every value comes from the résumé.
export const PROFILE = {
  name: "Dishan Gimhan", first: "Dishan", initials: "DG",
  role: "Full Stack Web Developer", title: "Software Engineer | Full Stack Web Developer",
  email: "kdgimhan@gmail.com", phone: "+94 763412162", phoneHref: "tel:+94763412162",
  location: "Colombo, Sri Lanka",
  summary: "Software Engineer and BSc (Hons) Information Technology graduate (2026) with experience building fullstack web applications, POS systems, and e-commerce platforms. Reduced average page load time by 40% using Next.js SSR, Redis, and CloudFront, and delivered real-time features with WebSockets. Skilled in React, Next.js, Node.js, NestJS, RESTful and backend APIs, AWS, and DevOps.",
  extra: "Currently a Software Engineer at The Web Sushi Pvt Ltd, leading a small development team.",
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
  ...S("Frontend",[["React","Re","react"],["Next.js","Nx","nextjs"],["HTML","Ht","html5"],["CSS","Cs","css3"],["TanStack Query","Tq"],["SWR","Sw"]]),
  ...S("Backend",[["Node.js","No","nodejs"],["NestJS","Ne","nestjs"],["Express.js","Ex","express"],["RESTful APIs","Rs"],["WebSockets","Ws"],["JWT","Jw"],["OAuth","Oa"],["RBAC","Rb"]]),
  ...S("Databases",[["MySQL","My","mysql"],["PostgreSQL","Pg","postgresql"],["MongoDB","Mo","mongodb"],["Redis","Rd","redis"]]),
  ...S("Cloud & DevOps",[["AWS","Aw","amazonwebservices"],["Nginx","Ng","nginx"],["Linux","Li","linux"],["Docker","Do","docker"],["Cloudflare","Cf","cloudflare"],["Git","Gi","git"],["Bitbucket","Bb","bitbucket"],["CI/CD","Ci"]]),
  ...S("Machine learning",[["XGBoost","Xg"],["scikit-learn","Sk","scikitlearn"],["Pandas","Pa","pandas"],["FastAPI","Fa","fastapi"]]),
  ...S("Tools",[["Postman","Po","postman"],["VS Code","Vs","vscode"],["GitHub","Gh","github"],["Figma","Fi","figma"],["WordPress","Wp","wordpress"],["Claude Code","Cc"],["Cursor","Cu"],["Codex","Cx"]]),
];
export const PROJECTS = [
  { id:"wildlife", index:"01", title:"Wildlife Conflict Prediction", kicker:"Academic project · Machine learning",
    description:"AI-Driven Wildlife Conflict Prediction Framework using a Machine Learning Pipeline.",
    features:["Predictive models forecasting human-wildlife conflicts","Vehicle collision risk assessment","Geospatial clustering of active wildlife corridors","Data preparation workflows","Production-ready REST APIs with FastAPI","Real-time risk predictions for a frontend","Dockerised training and inference pipelines"],
    tech:["Python","XGBoost","scikit-learn","Pandas","FastAPI","Docker"], github:"" },
  { id:"gaming", index:"02", title:"Online Gaming System", kicker:"Academic project · Java web",
    description:"A secure, user-friendly gaming registration platform.",
    features:["User registration","Login","Profile management"],
    tech:["Java","MySQL","HTML"], github:"https://github.com/DishanGimhan24/JavaProject" },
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

/* Edit this file to update portfolio content. Keep claims accurate and verifiable. */
window.PORTFOLIO_DATA = {
  experiences: [
    {title:"Big Data Training", organization:"National Telecommunication Institute (NTI) — Zagazig", date:"July 2026 · One-month training", description:"Participated in a focused Big Data training program and developed exposure to data technologies and practical workflows.", tags:["Big Data","Data Technologies"]},
    {title:"Machine Learning Training", organization:"Google Developer Groups (GDG) on Campus — BNU", date:"Second academic term · 2026", description:"Participated in university-based Machine Learning learning activities and technical sessions.", tags:["Machine Learning","Python"]},
    {title:"Build Masr with AI", organization:"Build Masr", date:"Completed · See certificate", description:"Completed an Artificial Intelligence training program. Add the exact topics and dates here if you want to provide more detail.", tags:["Artificial Intelligence"]},
    {title:"HCIA AI Training", organization:"Huawei", date:"Completed · See certificate", description:"Completed HCIA AI-related training. Update the description with the exact course scope shown on your credential.", tags:["AI Fundamentals"]}
  ],
  skills: [
    {icon:"fa-code",title:"Programming Languages",description:"Writing code and solving programming problems.",items:["Python","C++","SQL"]},
    {icon:"fa-chart-column",title:"Data Analysis",description:"Working with datasets and communicating insights.",items:["NumPy","Pandas","Matplotlib","Seaborn","EDA"]},
    {icon:"fa-brain",title:"Machine Learning",description:"Core supervised learning workflows and model evaluation.",items:["Scikit-learn","Regression","Classification","Model Evaluation"]},
    {icon:"fa-screwdriver-wrench",title:"Development Tools",description:"Tools used to build, experiment, and manage code.",items:["VS Code","Jupyter Notebook","Git","GitHub","Streamlit"]},
    {icon:"fa-diagram-project",title:"Core Computer Science",description:"Foundational concepts for writing structured solutions.",items:["OOP","Data Structures","Algorithms","Problem Solving"]},
    {icon:"fa-compass",title:"Areas of Interest",description:"Topics I am actively exploring and learning.",items:["Generative AI","LLMs","Agentic AI","Data Science"]}
  ],
  projects: [
    {title:"House Price Prediction",category:"machine-learning",description:"A Machine Learning project that predicts house prices using regression models, with an interactive Streamlit interface.",tech:["Python","Pandas","Scikit-learn","Streamlit"],icon:"fa-house",image:"",github:"https://github.com/AbdoKamel-Dev/House-Price-Prediction",demo:""},
    {title:"Student Burnout Prediction",category:"machine-learning",description:"A predictive modeling project exploring academic, lifestyle, and behavioral factors related to student burnout.",tech:["Python","Pandas","Scikit-learn","Streamlit"],icon:"fa-user-graduate",image:"",github:"https://github.com/AbdoKamel-Dev/student-burnout-predictor",demo:""},
    {title:"Video Downloader",category:"python",description:"A Python application for downloading videos and playlists, with quality selection and audio-only support.",tech:["Python"],icon:"fa-circle-play",image:"",github:"https://github.com/AbdoKamel-Dev/Download-Video",demo:""}
  ],
  services: [
    {icon:"fa-magnifying-glass-chart",title:"Exploratory Data Analysis",description:"Explore datasets, identify patterns, and summarize useful findings."},
    {icon:"fa-filter",title:"Data Cleaning & Preprocessing",description:"Prepare structured datasets through cleaning, handling missing values, and preprocessing."},
    {icon:"fa-chart-line",title:"Data Visualization",description:"Create clear visualizations that make data patterns easier to understand."},
    {icon:"fa-brain",title:"Basic Machine Learning",description:"Build and evaluate classical Machine Learning models for suitable prediction tasks."},
    {icon:"fa-table",title:"Predictive Modeling",description:"Develop baseline predictive workflows and compare model performance."},
    {icon:"fa-display",title:"Interactive Data Dashboards",description:"Present analysis and model outputs through simple Streamlit applications."}
  ],
  packages: [
    {name:"Basic",label:"STARTER",price:"Discuss scope",description:"A focused starting point for a small data task.",features:["Initial dataset review","Basic cleaning","A concise summary","Clear handover"],featured:false},
    {name:"Standard",label:"MOST FLEXIBLE",price:"Discuss scope",description:"A complete analysis workflow for a defined dataset.",features:["Data cleaning & preprocessing","Exploratory analysis","Visualizations","Findings summary"],featured:true},
    {name:"Premium",label:"EXTENDED",price:"Discuss scope",description:"An extended workflow with a classical ML baseline where suitable.",features:["Everything in Standard","Baseline ML model","Model evaluation","Streamlit presentation (if suitable)"],featured:false}
  ],
  certificates: [
    {title:"Machine Learning Specialization",organization:"DeepLearning.AI & Stanford Online",date:"Completed · 2026",logo:"ML",link:"https://coursera.org/verify/specialization/ZXGZ4J6QC0GC"},
    {title:"Supervised Machine Learning",organization:"DeepLearning.AI / Stanford Online",date:"Course certificate",logo:"ML",link:"assets/certificates/supervised-machine-learning.pdf"},
    {title:"Advanced Learning Algorithms",organization:"DeepLearning.AI / Stanford Online",date:"Course certificate",logo:"ML",link:"assets/certificates/advanced-learning-algorithms.pdf"},
    {title:"Unsupervised Learning, Recommenders, Reinforcement Learning",organization:"DeepLearning.AI / Stanford Online",date:"Course certificate",logo:"ML",link:"assets/certificates/unsupervised-learning.pdf"},
    {title:"NTI Big Data Training",organization:"National Telecommunication Institute",date:"July 2026",logo:"NTI",link:"assets/certificates/nti-big-data.pdf"},
    {title:"Build Masr with AI",organization:"Build Masr",date:"Completed",logo:"AI",link:"assets/certificates/build-masr-ai.pdf"},
    {title:"HCIA AI Training",organization:"Huawei",date:"Completed",logo:"AI",link:"assets/certificates/hcia-ai.pdf"},
    {title:"GDG Machine Learning",organization:"GDG on Campus — BNU",date:"University training activity",logo:"GDG",link:"assets/certificates/gdg-ml.jpg"}
  ]
};

const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const data=window.PORTFOLIO_DATA;
function renderCards(){
  $("#experienceGrid").innerHTML=data.experiences.map(x=>`<article class="experience-card reveal"><div class="card-top"><span class="card-icon"><i class="fa-solid fa-award"></i></span><span class="date-pill">${x.date}</span></div><h3>${x.title}</h3><div class="org">${x.organization}</div><p>${x.description}</p><div class="tag-list">${x.tags.map(t=>`<span>${t}</span>`).join("")}</div></article>`).join("");
  $("#skillsGrid").innerHTML=data.skills.map(x=>`<article class="skill-card reveal"><span class="card-icon"><i class="fa-solid ${x.icon}"></i></span><h3>${x.title}</h3><p>${x.description}</p><div class="tag-list">${x.items.map(t=>`<span>${t}</span>`).join("")}</div></article>`).join("");
  $("#projectsGrid").innerHTML=data.projects.map((x,i)=>`<article class="project-card reveal" data-category="${x.category}"><div class="project-visual">${x.image?`<img src="${x.image}" alt="${x.title} preview" loading="lazy">`:`<i class="fa-solid ${x.icon} visual-icon" aria-hidden="true"></i>`}</div><div class="project-content"><h3>${x.title}</h3><p>${x.description}</p><div class="project-tech">${x.tech.map(t=>`<span>${t}</span>`).join("")}</div><div class="project-links"><a href="${x.github}" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>${x.demo?`<a href="${x.demo}" target="_blank" rel="noreferrer">Live demo <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`:""}</div></div></article>`).join("");
  $("#servicesGrid").innerHTML=data.services.map(x=>`<article class="service-card reveal"><span class="card-icon"><i class="fa-solid ${x.icon}"></i></span><h3>${x.title}</h3><p>${x.description}</p><a href="#contact">Discuss a project <i class="fa-solid fa-arrow-right"></i></a></article>`).join("");
  $("#packagesGrid").innerHTML=data.packages.map(x=>`<article class="package-card reveal ${x.featured?"featured":""}"><span class="package-label">${x.label}</span><h3>${x.name}</h3><div class="package-price">${x.price} <small>/ project</small></div><p>${x.description}</p><ul>${x.features.map(f=>`<li><i class="fa-solid fa-check"></i>${f}</li>`).join("")}</ul><a class="btn ${x.featured?"btn-primary":"btn-ghost"}" href="#contact">Discuss this package <i class="fa-solid fa-arrow-right"></i></a></article>`).join("");
  $("#certificatesGrid").innerHTML=data.certificates.map(x=>`<article class="certificate-card reveal"><div class="cert-logo">${x.logo}</div><div><h3>${x.title}</h3><p>${x.organization} · ${x.date}</p><a href="${x.link}" target="_blank" rel="noreferrer">View credential <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div></article>`).join("");
}
renderCards(); $("#year").textContent=new Date().getFullYear();
const themeToggle=$("#themeToggle"), savedTheme=localStorage.getItem("ak-theme"), systemDark=matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.dataset.theme=savedTheme||(systemDark?"dark":"light");
function updateThemeIcon(){themeToggle.innerHTML=document.documentElement.dataset.theme==="dark"?'<i class="fa-regular fa-sun"></i>':'<i class="fa-regular fa-moon"></i>'}
updateThemeIcon();themeToggle.addEventListener("click",()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";localStorage.setItem("ak-theme",document.documentElement.dataset.theme);updateThemeIcon()});
const menuToggle=$("#menuToggle"),navLinks=$("#navLinks");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'});
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>'}));
const sections=$$("main section[id]"), navItems=$$(".nav-link");
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navItems.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>sectionObserver.observe(s));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.12});
function observeReveals(){$$(".reveal").forEach(el=>revealObserver.observe(el))}observeReveals();
$("#projectFilters").addEventListener("click",e=>{const btn=e.target.closest("button[data-filter]");if(!btn)return;$$(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));const filter=btn.dataset.filter;$$(".project-card").forEach(card=>card.classList.toggle("hidden-project",filter!=="all"&&card.dataset.category!==filter))});
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;$("#scrollProgress").style.width=(max>0?scrollY/max*100:0)+"%"},{passive:true});
const roles=["AI & ML Engineer","Machine Learning Enthusiast","Computer Science Student"];let roleIndex=0,charIndex=0,deleting=false;const roleEl=$("#typedRole");
function typeRole(){const current=roles[roleIndex];roleEl.textContent=current.slice(0,charIndex);if(!deleting&&charIndex<current.length){charIndex++;setTimeout(typeRole,75)}else if(!deleting){deleting=true;setTimeout(typeRole,1300)}else if(charIndex>0){charIndex--;setTimeout(typeRole,35)}else{deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,300)}}typeRole();
// Lightweight animated network canvas; automatically scales down on small screens.
const canvas=$("#networkCanvas"),ctx=canvas.getContext("2d");let points=[],raf;
function resizeCanvas(){const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const count=innerWidth<600?28:55;points=Array.from({length:count},()=>({x:Math.random()*r.width,y:Math.random()*r.height,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}));}
function drawNetwork(){const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);const light=document.documentElement.dataset.theme==="light";for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.fillStyle=light?"rgba(8,127,136,.45)":"rgba(85,214,208,.55)";ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<125){ctx.strokeStyle=(light?"rgba(8,127,136,":"rgba(85,214,208,")+(1-d/125)*.13+")";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}}raf=requestAnimationFrame(drawNetwork)}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){resizeCanvas();drawNetwork();addEventListener("resize",resizeCanvas)}else canvas.remove();
const contactForm=$("#contactForm");contactForm.addEventListener("submit",e=>{e.preventDefault();if(!contactForm.reportValidity())return;const f=new FormData(contactForm),subject=encodeURIComponent(f.get("subject")),body=encodeURIComponent(`Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`);location.href=`mailto:abdo.kamel1253@gmail.com?subject=${subject}&body=${body}`;$("#contactStatus").textContent="Your email app should open with the message ready to send.";$("#contactStatus").className="form-status success"});


/* Supabase integration is intentionally disabled until you configure your own project.
   See README.md and supabase/schema.sql. No feedback is stored or shown publicly by this demo. */
const feedbackForm=document.querySelector("#feedbackForm"),feedbackStatus=document.querySelector("#feedbackStatus");
let selectedRating=0;
document.querySelectorAll(".rating-input button").forEach(btn=>btn.addEventListener("click",()=>{selectedRating=Number(btn.dataset.rating);document.querySelectorAll(".rating-input button").forEach(b=>b.classList.toggle("selected",Number(b.dataset.rating)<=selectedRating))}));
feedbackForm.addEventListener("submit",e=>{e.preventDefault();if(!feedbackForm.reportValidity())return;feedbackStatus.textContent="The feedback form UI is ready, but secure submission is not active yet. Configure Supabase using the README before collecting feedback.";feedbackStatus.className="form-status error";});

import React, { useState } from "react";

const SITE = {
  instituteName: "Innovative Minds Abacus Education",
  shortName: "IMAE",
  logoTagline: "Feature Your Kid",
  tagline: "Building Bright Minds, Shaping Brighter Futures!",
  location: "Chikmagalur, Karnataka, India",
  // The supplied TSX marks these details as samples. Replace with verified official details.
  phoneDisplay: "+91 98765 43210 (Update Official Number)",
  phoneHref: "+919876543210",
  whatsappNumber: "919876543210",
  email: "info@imae-education.in",
  address: "Main Road, Chikmagalur, Karnataka – 577101, India (Update Full Address)",
  social: { instagram: "https://instagram.com", facebook: "https://facebook.com", youtube: "https://youtube.com" },
  images: {
    hero: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
    founder: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
    experience: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85",
    gallery: [
      { title: "State-Level Abacus Competition", description: "Young learners competing with remarkable speed and accuracy in our flagship mental arithmetic championship, showcasing focus under timed conditions.", image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80" },
      { title: "Annual Award Ceremony", description: "Celebrating the dedication and hard work of our students with trophies, certificates, and stage recognition in front of proud parents and educators.", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80" },
      { title: "Student Achievement Felicitation", description: "Honouring top performers across Abacus and Vedic Mathematics levels for demonstrating exceptional memory, discipline, and calculation mastery.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db645?auto=format&fit=crop&w=1000&q=80" },
      { title: "Vedic Mathematics Workshop", description: "Interactive weekend workshop introducing senior students to ancient Indian calculation sutras that simplify complex multiplication, squares, and algebra.", image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=80" },
      { title: "Handwriting & Calligraphy Showcase", description: "An inspiring exhibition displaying neat cursive writing, artistic calligraphy lettering, and creative presentation notebooks crafted by IMAE learners.", image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1000&q=80" },
      { title: "Inter-School Skill Championship", description: "Partner schools from across the region coming together for a full-day festival of logical reasoning, mental math relays, and creative problem solving.", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80" }
    ]
  }
};

const COURSES = [
  { id:"abacus", name:"Abacus", age:"5–14 Years", icon:"🧮", image:"https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=900&q=80", desc:"A structured brain-development program that builds lightning-fast mental calculation, visualization, concentration, and photographic memory.", outcomes:["Rapid addition, subtraction, multiplication, and division without calculators","Enhanced concentration, listening skills, and photographic memory","Whole-brain activation balancing logical and creative thinking","Strong academic confidence and removal of math anxiety"], duration:"8 Progressive Levels • Structured Weekly Sessions" },
  { id:"vedic-math", name:"Vedic Mathematics", age:"11+ Years", icon:"✳️", image:"https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80", desc:"Master ancient Indian mathematical sutras to solve complex arithmetic, algebra, and competitive exam problems in seconds.", outcomes:["Up to 10x faster mental calculation for school and competitive exams","Multiple methods to cross-check answers and eliminate silly mistakes","Simplifies squares, cubes, roots, fractions, and algebraic equations","Develops analytical agility and love for numbers"], duration:"Modular Certification Program • Practice Workbooks Included" },
  { id:"calligraphy", name:"Calligraphy", age:"6+ Years", icon:"✒️", image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80", desc:"An artistic lettering program that nurtures patience, aesthetic sense, fine motor control, and creative expression.", outcomes:["Mastery of foundational strokes, nib angles, and stylish alphabets","Improved fine motor coordination, posture, and hand stability","Creative design skills for projects, certificates, and greeting art","Cultivates mindfulness, patience, and attention to detail"], duration:"Beginner to Advanced Lettering Modules" },
  { id:"handwriting", name:"Handwriting", age:"7+ Years", icon:"✍️", image:"https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=900&q=80", desc:"Scientifically designed handwriting improvement program focusing on legibility, speed, uniform spacing, and neat presentation.", outcomes:["Correct pen grip, sitting posture, and paper positioning","Consistent letter formation, slant, sizing, and line alignment","Improved writing speed without sacrificing neatness in exams","Noticeable transformation in school notebooks and exam presentation"], duration:"Structured Correction & Speed-Building Program" },
  { id:"skill-dev", name:"Other Skill Development Activities", age:"5–16 Years", icon:"🎨", image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80", desc:"Engaging co-curricular workshops designed to strengthen memory techniques, logical puzzles, creativity, and stage confidence.", outcomes:["Memory enhancement techniques and brain-gym exercises","Logical reasoning, Rubik’s cube basics, and pattern recognition","Creative thinking, teamwork, and communication activities","Holistic personality growth beyond textbook academics"], duration:"Year-Round Workshops & Holiday Camps" }
];

const GOALS = [
  "Develop strong mathematical skills among children.",
  "Improve concentration, memory, and mental calculation.",
  "Encourage logical thinking and problem-solving.",
  "Build confidence through competitions and activities.",
  "Provide quality education through trained teachers.",
  "Expand IMAE's educational network.",
  "Make skill-based learning accessible to more students."
];

const nav = [["home","Home"],["about","About Us"],["courses","Courses"],["activities","Activities"],["contact","Contact Us"]];

function Logo({small=false}) {
  return <div className={`brand-mark ${small ? "small" : ""}`} aria-label="IMAE logo">
    <span className="brand-orbit">✦</span><b>IM</b><i>AE</i><small>ABACUS EDUCATION</small>
  </div>;
}

function downloadBrochure() {
  const content = `INNOVATIVE MINDS ABACUS EDUCATION (IMAE)\\nFeature Your Kid | ${SITE.location}\\n${SITE.tagline}\\n\\nABOUT IMAE\\nA skill-development institution focused on mathematical abilities, memory, concentration, creativity, handwriting, and learning confidence.\\n\\nOUR COURSES\\n${COURSES.map(c=>`${c.name} (${c.age})\\n${c.desc}\\n`).join("\\n")}\\nOUR GOALS\\n${GOALS.map(g=>"- "+g).join("\\n")}\\n\\nCONTACT\\n${SITE.location}\\n${SITE.phoneDisplay}\\n${SITE.email}\\n\\nPlease confirm current course details and official contact information with the academy.`;
  const blob = new Blob([content], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href=url; a.download="IMAE-Course-Information.txt"; a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [course, setCourse] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [role, setRole] = useState("Student");
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({parentName:"",studentName:"",email:"",phone:"",course:"",message:""});
  const [status, setStatus] = useState({kind:"",text:""});
  const [sending, setSending] = useState(false);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMenuOpen(false); };
  const update = (e) => setForm({...form,[e.target.name]:e.target.value});

  async function submitEnquiry(e) {
    e.preventDefault(); setSending(true); setStatus({kind:"",text:""});
    try {
      const response = await fetch("http://127.0.0.1:5000/api/enquiries", {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to submit enquiry.");
      setStatus({kind:"success",text:result.message});
      setForm({parentName:"",studentName:"",email:"",phone:"",course:"",message:""});
    } catch(err) {
      setStatus({kind:"error",text:err.message.includes("Failed to fetch") ? "Could not connect to the enquiry server. Please make sure Flask is running in the backend terminal." : err.message});
    } finally { setSending(false); }
  }

  return <div>
    <div className="topline"><div className="wrap topline-inner"><span>📍 {SITE.location}</span><span>✦ Nurturing skills. Growing confidence.</span></div></div>
    <header className="header">
      <div className="wrap nav-wrap">
        <button className="brand" onClick={()=>scrollTo("home")}><Logo small/><span><strong>Innovative Minds</strong><small>ABACUS EDUCATION · IMAE</small></span></button>
        <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={menuOpen?"nav open":"nav"}>{nav.map(([id,label])=><button key={id} onClick={()=>scrollTo(id)}>{label}</button>)}<button className="login-btn" onClick={()=>setLoginOpen(true)}>Portal Login ↗</button></nav>
      </div>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-shape shape-one"></div><div className="hero-shape shape-two"></div>
        <div className="wrap hero-grid">
          <div className="hero-copy"><span className="eyebrow light">WELCOME TO IMAE · FEATURE YOUR KID</span>
            <h1>Big ideas begin<br/><em>with bright minds.</em></h1>
            <p className="hero-tag">{SITE.tagline}</p>
            <p className="hero-desc">Helping children strengthen their mathematical abilities, memory, concentration, creativity and confidence through skill-based learning.</p>
            <div className="hero-actions"><button className="btn orange" onClick={()=>scrollTo("courses")}>Explore Our Courses <span>↗</span></button><button className="btn ghost" onClick={()=>scrollTo("contact")}>Talk to our team</button></div>
            <div className="hero-note"><span className="note-icon">✳</span><span><b>Learning beyond textbooks</b><small>Skills that support a brighter tomorrow</small></span></div>
          </div>
          <div className="hero-visual"><div className="hero-image-frame"><img src={SITE.images.hero} alt="Children learning in a classroom"/><div className="image-stamp"><b>IMAE</b><small>LEARN · GROW · SHINE</small></div></div><div className="floating-card"><span>🧠</span><div><b>Think. Focus. Achieve.</b><small>Every learner has potential.</small></div></div><div className="hero-number">01 <span>/ A NEW WAY TO LEARN</span></div></div>
        </div>
        <div className="hero-bottom"><div className="wrap hero-bottom-inner"><span>ABACUS</span><i>✳</i><span>VEDIC MATHEMATICS</span><i>✳</i><span>CREATIVE SKILLS</span><i>✳</i><span>CONFIDENT LEARNERS</span></div></div>
      </section>

      <section id="about" className="section about-section">
        <div className="wrap about-grid">
          <div className="about-visual"><div className="about-photo"><img src={SITE.images.founder} alt="Educator at work"/></div><div className="vertical-note">A PLACE TO DISCOVER YOUR POTENTIAL</div><div className="about-seal">IMAE<br/><small>INSPIRE · EMPOWER</small></div></div>
          <div className="about-copy"><span className="eyebrow">GET TO KNOW US</span><h2>Every child has a spark.<br/><em>We help it shine.</em></h2>
            <p className="lead">Innovative Minds Abacus Education (IMAE) is dedicated to helping children discover and develop their abilities through engaging, skill-based learning.</p>
            <p>Our learning areas bring together mathematics, memory, concentration, creativity and communication. We aim to nurture confident learners who can apply their skills in school and beyond.</p>
            <div className="about-points"><div><b>01</b><span><strong>Our Vision</strong><small>To nurture capable, confident and curious learners through meaningful skill development.</small></span></div><div><b>02</b><span><strong>Our Mission</strong><small>To make quality skill-based learning accessible and engaging for more children.</small></span></div></div>
            <button className="text-link" onClick={()=>scrollTo("method")}>Discover our approach <span>↗</span></button>
          </div>
        </div>
      </section>

      <section id="method" className="method-section">
        <div className="wrap method-grid"><div><span className="eyebrow light">HOW WE TEACH</span><h2>Learning that makes<br/><em>thinking exciting.</em></h2></div><div className="method-copy"><p>Our teaching methodology focuses on active participation, regular practice, guided learning and age-appropriate activities. Children are encouraged to understand concepts, build confidence and enjoy the process of learning.</p><div className="method-tags"><span>Hands-on practice</span><span>Guided instruction</span><span>Progressive learning</span><span>Confidence building</span></div></div></div>
      </section>

      <section id="goals" className="section goals-section"><div className="wrap"><div className="section-head centered"><span className="eyebrow">WHAT WE WORK TOWARDS</span><h2>Our goals, <em>their possibilities.</em></h2><p>Seven meaningful goals guide the learning experience we aim to create.</p></div><div className="goals-grid">{GOALS.map((g,i)=><article className="goal-card" key={g}><span className="goal-index">0{i+1}</span><span className="goal-symbol">{["◈","✧","⌘","🏆","♧","◎","✳"][i]}</span><p>{g}</p></article>)}</div></div></section>

      <section id="courses" className="section courses-section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">EXPLORE OUR PROGRAMS</span><h2>Skills for every <em>young mind.</em></h2></div><p>Discover learning experiences designed to develop ability, creativity and confidence.</p></div><div className="course-grid">{COURSES.map((c,i)=><article className="course-card" key={c.id}><button className="course-image" onClick={()=>setCourse(c)}><img src={c.image} alt={c.name}/><span className="course-count">0{i+1}</span><span className="course-open">↗</span></button><div className="course-body"><div className="course-meta"><span>{c.age}</span><span>{c.icon}</span></div><h3>{c.name}</h3><p>{c.desc}</p><button className="text-link" onClick={()=>setCourse(c)}>Explore course <span>↗</span></button></div></article>)}</div></div></section>

      <section className="opportunity-section"><div className="wrap"><div className="section-head light-head"><div><span className="eyebrow light">GROW WITH IMAE</span><h2>Make a difference.<br/><em>Grow together.</em></h2></div><p>We welcome educators and institutions who share a passion for meaningful learning.</p></div><div className="opportunity-grid"><article><span className="op-icon">⌂</span><small>01 / PARTNERSHIP</small><h3>Franchise Opportunities</h3><p>Partner with IMAE to bring skill-based learning to more students. Support areas include curriculum guidance, teacher training, student learning materials and ongoing academic guidance. Programs may be explored for centres and in-school delivery.</p><button onClick={()=>{setForm({...form,course:"Franchise Opportunity"});scrollTo("contact")}}>Enquire about partnership ↗</button></article><article><span className="op-icon">✳</span><small>02 / TEACHING</small><h3>Teaching Opportunities</h3><p>For passionate educators interested in helping children learn. Opportunity support may include methodology training, instructional resources, certification guidance, flexible teaching across centres or schools and mentorship.</p><button onClick={()=>{setForm({...form,course:"Teaching Opportunity"});scrollTo("contact")}}>Explore teaching with us ↗</button></article></div></div></section>

      <section id="activities" className="section gallery-section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">MOMENTS THAT MATTER</span><h2>Learning in <em>action.</em></h2></div><p>A glimpse of the activities and celebrations represented in the IMAE reference gallery. Replace sample images with your institute's own photographs.</p></div><div className="gallery-grid">{SITE.images.gallery.map((g,i)=><button className={`gallery-card gallery-${i+1}`} key={g.title} onClick={()=>setPhoto(i)}><img src={g.image} alt={g.title}/><span className="gallery-caption"><small>IMAE MOMENTS · 0{i+1}</small><b>{g.title}</b></span><span className="gallery-zoom">↗</span></button>)}</div></div></section>

      <section className="experience-section"><div className="wrap experience-grid"><div className="experience-photo"><img src={SITE.images.experience} alt="Students learning together"/><span className="photo-caption">A JOURNEY OF LITTLE STEPS & BIG ACHIEVEMENTS</span></div><div className="experience-copy"><span className="eyebrow light">THE STUDENT LEARNING EXPERIENCE</span><h2>More than a lesson.<br/><em>A growing mindset.</em></h2><p>Every activity is an opportunity to practise, explore and gain confidence. We want students to enjoy learning while developing skills they can carry into everyday life.</p><button className="btn orange" onClick={()=>scrollTo("contact")}>Begin the conversation ↗</button><button className="btn outline-light" onClick={downloadBrochure}>Download Course Information ↓</button></div></div></section>

      <section id="contact" className="section contact-section"><div className="wrap contact-grid"><div className="contact-copy"><span className="eyebrow">LET'S CONNECT</span><h2>Let's help your child<br/><em>take the next step.</em></h2><p>Have a question about a course, teaching or a possible partnership? Send us an enquiry and the academy team can follow up.</p><div className="contact-details"><div><span>⌖</span><p><small>VISIT / LOCATION</small><b>{SITE.location}</b></p></div><div><span>☎</span><p><small>CALL US</small><b>{SITE.phoneDisplay}</b></p></div><div><span>✉</span><p><small>EMAIL</small><b>{SITE.email}</b></p></div></div><p className="sample-warning">Contact details shown here are sample values from the supplied TSX. Confirm and replace them before publishing.</p></div>
        <form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-heading"><span>IMAE ENQUIRY</span><b>Tell us a little about what you need.</b></div><div className="form-row"><label>Parent / Guardian Name *<input name="parentName" value={form.parentName} onChange={update} required placeholder="Your full name"/></label><label>Student Name *<input name="studentName" value={form.studentName} onChange={update} required placeholder="Student's name"/></label></div><div className="form-row"><label>Email Address *<input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com"/></label><label>Phone Number *<input name="phone" value={form.phone} onChange={update} required placeholder="Your contact number"/></label></div><label>Interested Course / Enquiry Type *<select name="course" value={form.course} onChange={update} required><option value="">Choose an option</option>{COURSES.map(c=><option key={c.id}>{c.name}</option>)}<option>Franchise Opportunity</option><option>Teaching Opportunity</option><option>General Enquiry</option></select></label><label>Message<textarea name="message" rows="4" value={form.message} onChange={update} placeholder="How can we help?"/></label>{status.text&&<div className={`form-status ${status.kind}`}>{status.text}</div>}<button className="btn navy submit-btn" disabled={sending}>{sending?"Sending...":"Submit Enquiry ↗"}</button><small className="form-foot">Your enquiry is sent to the IMAE website backend and saved in its MySQL database.</small></form></div></section>
    </main>

    <footer className="footer"><div className="wrap footer-grid"><div className="footer-brand"><div className="brand"><Logo/><span><strong>Innovative Minds</strong><small>ABACUS EDUCATION · IMAE</small></span></div><p>{SITE.tagline}</p><div className="socials"><a href={SITE.social.instagram} target="_blank" rel="noreferrer">ig</a><a href={SITE.social.facebook} target="_blank" rel="noreferrer">f</a><a href={SITE.social.youtube} target="_blank" rel="noreferrer">▶</a></div></div><div><h4>Explore</h4>{nav.map(([id,label])=><button key={id} onClick={()=>scrollTo(id)}>{label}</button>)}</div><div><h4>Our Courses</h4>{COURSES.map(c=><button key={c.id} onClick={()=>setCourse(c)}>{c.name}</button>)}</div><div><h4>Contact</h4><p>{SITE.location}</p><p>{SITE.phoneDisplay}</p><p>{SITE.email}</p><button onClick={()=>scrollTo("contact")}>Send an enquiry ↗</button></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} {SITE.instituteName} ({SITE.shortName}). All rights reserved.</span><span>Chikmagalur, Karnataka, India</span></div></footer>

    <a className="whatsapp-float" href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">☏</a>

    {course&&<div className="modal-backdrop" onClick={()=>setCourse(null)}><div className="course-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setCourse(null)}>×</button><img src={course.image} alt={course.name}/><div className="modal-content"><span className="eyebrow">RECOMMENDED AGE · {course.age}</span><h2>{course.name}</h2><b className="duration">{course.duration}</b><p>{course.desc}</p><h4>Key Learning Outcomes</h4><ul>{course.outcomes.map(x=><li key={x}>✓ {x}</li>)}</ul><button className="btn orange" onClick={()=>{setForm({...form,course:course.name});setCourse(null);scrollTo("contact")}}>Enquire Now ↗</button></div></div></div>}

    {photo!==null&&<div className="lightbox" onClick={()=>setPhoto(null)}><button className="light-close" onClick={()=>setPhoto(null)}>×</button><button className="light-arrow left" onClick={e=>{e.stopPropagation();setPhoto((photo+5)%6)}}>‹</button><div className="light-content" onClick={e=>e.stopPropagation()}><img src={SITE.images.gallery[photo].image} alt={SITE.images.gallery[photo].title}/><div><small>IMAE MOMENTS · {photo+1} / 6</small><h3>{SITE.images.gallery[photo].title}</h3><p>{SITE.images.gallery[photo].description}</p></div></div><button className="light-arrow right" onClick={e=>{e.stopPropagation();setPhoto((photo+1)%6)}}>›</button></div>}

    {loginOpen&&<div className="modal-backdrop" onClick={()=>setLoginOpen(false)}><div className="login-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setLoginOpen(false)}>×</button><Logo small/><span className="eyebrow">IMAE PORTAL</span><h2>Welcome back.</h2><p>Select your account role to continue.</p><div className="role-tabs">{["Student","Teacher","Franchise"].map(r=><button className={role===r?"active":""} onClick={()=>setRole(r)} key={r}>{r}</button>)}</div><div className="login-notice"><b>{role} Portal</b><p>This is a demonstration interface. Backend authentication is not connected, so sign-in is not enabled. No password is collected or stored.</p></div><button className="btn navy full" onClick={()=>setLoginOpen(false)}>Close</button></div></div>}
  </div>;
}

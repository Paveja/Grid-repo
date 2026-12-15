import './App.css'

const programs = [
  {
    number: '01',
    title: 'Early years',
    ages: 'Ages 3–5',
    description: 'A joyful beginning, full of stories, discovery, and room to wonder.',
    icon: '✳',
  },
  {
    number: '02',
    title: 'Lower school',
    ages: 'Ages 6–10',
    description: 'Strong foundations, kind friendships, and learning that comes alive.',
    icon: '◒',
  },
  {
    number: '03',
    title: 'Middle school',
    ages: 'Ages 11–14',
    description: 'Big questions, brave ideas, and the confidence to find their own way.',
    icon: '✳',
  },
]

function App() {
  return (
    <>
      <div className="announcement">
        <span>Curious minds. Kind hearts. Bright futures.</span>
        <a href="#visit">Come see our school <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Willow & Pine School home">
          <span className="brand-mark" aria-hidden="true">w<span>&</span>p</span>
          <span className="brand-name">willow <i>&</i> pine<small>INDEPENDENT SCHOOL</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">Our school</a>
          <a href="#learning">Learning</a>
          <a href="#community">Community</a>
          <a href="#admissions">Admissions</a>
        </nav>
        <a className="header-cta" href="#visit">Plan a visit <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> A little school with a big heart</span>
            <h1 id="hero-title">Let them grow<br />into <em>themselves.</em></h1>
            <p>At Willow & Pine, childhood is a thing to be treasured. We make space for curiosity, connection, and the kind of learning that stays with you.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#admissions">Discover our school <span aria-hidden="true">→</span></a>
              <a className="text-link" href="#about">A note from our Head <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-note"><span className="note-stars" aria-hidden="true">✳</span><span>Rooted in wonder<br /><strong>Since 1987</strong></span></div>
          </div>
          <div className="hero-image-wrap">
            <img className="hero-image" src="https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1500&q=85" alt="Sunlight falling through the trees on a green woodland path" />
            <div className="image-caption"><span className="caption-dot" /> 12 acres to explore, imagine & grow</div>
            <div className="hero-sticker" aria-label="A place to belong"><span>✳</span><small>A place<br />to belong</small></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i aria-hidden="true">↓</i></a>
        </section>

        <section className="intro" id="about">
          <p className="section-kicker">A different kind of school</p>
          <h2>Good things grow when<br />children feel <em>known.</em></h2>
          <p className="intro-copy">Here, a child's questions matter as much as their answers. Our teachers know every name, every small triumph, every big idea. And learning stretches far beyond the classroom walls.</p>
          <a className="text-link" href="#community">Get to know us <span aria-hidden="true">→</span></a>
          <div className="intro-doodle" aria-hidden="true">✳</div>
        </section>

        <section className="learning" id="learning">
          <div className="learning-heading">
            <div><p className="section-kicker">Room to become</p><h2>Every age, a new <em>adventure.</em></h2></div>
            <a className="text-link" href="#admissions">Explore our approach <span aria-hidden="true">↗</span></a>
          </div>
          <div className="program-grid">
            {programs.map((program) => (
              <a className="program-card" href="#admissions" key={program.number}>
                <div className="program-top"><span>{program.number} / 03</span><span className="program-icon" aria-hidden="true">{program.icon}</span></div>
                <div><span className="program-ages">{program.ages}</span><h3>{program.title}</h3><p>{program.description}</p></div>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="community" id="community">
          <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=85" alt="A child reaching toward the leafy branches of a tree" loading="lazy" />
          <div className="community-copy"><p className="section-kicker">Outside is part of the classroom</p><h2>The world is<br />their <em>wonderland.</em></h2><p>We believe muddy knees and open-ended questions belong in a good education. Our woodland campus gives children the freedom to try, notice, make, and begin again.</p><a className="button button-light" href="#visit">Take a look around <span aria-hidden="true">→</span></a></div>
        </section>

        <section className="admissions" id="admissions">
          <span className="admissions-flower" aria-hidden="true">✳</span>
          <p className="section-kicker">A good place to begin</p>
          <h2>Come as you are.<br /><em>Grow from here.</em></h2>
          <p>Choosing a school is a feeling as much as a decision. Come wander our grounds, meet our teachers, and picture what a day here could be.</p>
          <a className="button button-dark" href="mailto:hello@willowandpine.school">Start a conversation <span aria-hidden="true">→</span></a>
          <span className="admissions-footnote">Applications open for September 2026</span>
        </section>

        <section className="visit-strip" id="visit"><span>WILLOW & PINE, JUST OUTSIDE THE CITY</span><a href="mailto:hello@willowandpine.school">Come by for a cup of tea <span aria-hidden="true">↗</span></a></section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="Willow & Pine School home"><span className="brand-mark" aria-hidden="true">w<span>&</span>p</span><span className="brand-name">willow <i>&</i> pine<small>INDEPENDENT SCHOOL</small></span></a>
        <p>Growing good humans since 1987.</p>
        <div className="footer-links"><a href="#admissions">Admissions</a><a href="mailto:hello@willowandpine.school">Get in touch</a><a href="#home">Instagram ↗</a></div>
        <span className="copyright">© 2026 Willow & Pine School</span>
      </footer>
    </>
  )
}

export default App

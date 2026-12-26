import { m } from 'framer-motion';
import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import portrait from '../../images/portrait-1000.webp';
import portraitSmall from '../../images/portrait-560.webp';
import { profile, stats } from '../../data/profile';
import SocialLinks from '../ui/SocialLinks';

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-grid container">
      <div className="hero-copy">
        <m.div className="status-pill" {...rise(0)}>
          <span className="status-dot" aria-hidden />
          {profile.availability}
        </m.div>

        <m.h1 className="hero-name" {...rise(0.08)}>
          Aryan
          <br />
          <span className="hero-name-outline">Phalke</span>
        </m.h1>

        <m.p className="hero-role" {...rise(0.16)}>
          {profile.role} <span className="muted">·</span> {profile.focus}
        </m.p>

        <m.p className="hero-lede" {...rise(0.22)}>
          Full-stack developer with 2.5 years building React/TypeScript front ends and Java Spring Boot
          services for <strong>Esko’s CAD on Cloud</strong>, a CAD/PLM SaaS platform used by enterprise
          clients including <strong>P&amp;G</strong>. I build conversational AI assistants end to end with{' '}
          <strong>LangChain and LangGraph</strong>: agent routing, retrieval-grounded answers and streaming
          chat UIs.
        </m.p>

        <m.div className="hero-ctas" {...rise(0.3)}>
          <a href="#projects" className="btn btn-primary">
            View my work <FiArrowDownRight aria-hidden />
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">
            Get in touch <FiArrowUpRight aria-hidden />
          </a>
        </m.div>

        <m.div className="hero-meta" {...rise(0.36)}>
          <span className="hero-loc">
            <FiMapPin aria-hidden /> {profile.location}
          </span>
          <SocialLinks />
        </m.div>
      </div>

      <m.figure
        className="hero-photo"
        initial={{ opacity: 0, scale: 0.96, rotate: 2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.15, ease }}
      >
        <img
          src={portrait}
          srcSet={`${portraitSmall} 560w, ${portrait} 1000w`}
          sizes="(max-width: 600px) 62vw, (max-width: 900px) 300px, 500px"
          alt="Portrait of Aryan Phalke"
          width={1000}
          height={1249}
          fetchPriority="high"
          decoding="async"
        />
        <figcaption className="hero-chip hero-chip-top">
          <span className="chip-k">Recent</span>
          cortexAI · multi-agent assistant
        </figcaption>
        <div className="hero-chip hero-chip-bottom" aria-hidden>
          <span className="chip-k">Stack</span>
          React · TS · Java · LangGraph
        </div>
      </m.figure>
    </div>

    <m.dl className="stats container" {...rise(0.45)}>
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <dt className="stat-label">{s.label}</dt>
          <dd className="stat-value">{s.value}</dd>
        </div>
      ))}
    </m.dl>
  </section>
);

export default Hero;

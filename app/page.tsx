import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./components/Arrow";
import { ProjectExplorer } from "./components/ProjectExplorer";
import Recommendations from "./components/Recommendations";
import SectionHeading from "./components/SectionHeading";
import StackGrid from "./components/StackGrid";
import Work from "./components/Work";
import { featuredProjects, projects } from "./data/projects";

const socials = [
	{ name: "Github", label: "GitHub", href: "https://github.com/rosemalejohn" },
	{
		name: "LinkedIn",
		label: "LinkedIn",
		href: "https://linkedin.com/in/rosemalejohn",
	},
];

// What the work is, not which tools did it; the Toolkit section covers tools.
// Each item traces back to the resume-based roles and project stories.
const capabilities = [
	"REST APIs",
	"Payments",
	"Real-time voice",
	"Marketplaces",
	"AWS ops",
	"Load testing",
	"AI workflows",
	"Code review",
	"Mentoring",
];

export default function Home() {
	return (
		<div className="page">
			<section className="hero" aria-labelledby="intro-heading">
				<div className="hero-copy">
					<div className="hero-topline">
						<span className="eyebrow">Engineering / Products / People</span>
					</div>
					<h1 id="intro-heading">
						Applications. <em>Built end to end.</em>
					</h1>
					<p className="hero-lead">
						I’m Rosemale-John. I turn business ideas into reliable products
						people actually use. For ten years, I’ve built marketplaces, booking
						platforms, and apps serving hundreds of thousands of users.
					</p>
					<div className="hero-actions">
						<a href="mailto:rosemalejohn@gmail.com" className="button-primary">
							Let’s work together <Arrow diagonal />
						</a>
						<a href="#work" className="button-ghost">
							See the work <Arrow />
						</a>
					</div>
				</div>
				<div className="hero-portrait">
					{/* Decorative layers: halftone sun, ring, squiggle, code glyphs. */}
					<span className="portrait-halftone" aria-hidden="true" />
					<span className="portrait-ring" aria-hidden="true" />
					<svg
						className="portrait-squiggle"
						aria-hidden="true"
						viewBox="0 0 160 40"
						fill="none"
						stroke="currentColor"
						strokeWidth="4"
						strokeLinecap="round"
					>
						<path d="M4 28c14-22 26-22 34 0s22 22 30 0 22-22 30 0 22 22 30 0 18-18 28-4" />
					</svg>
					<svg
						className="portrait-spark spark-a"
						aria-hidden="true"
						viewBox="0 0 32 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.75"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M10 5 3 12l7 7m12-14 7 7-7 7M18.5 3l-5 18" />
					</svg>
					<svg
						className="portrait-spark spark-b"
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M9 3C6.5 3 6 4.5 6 6.5v2C6 10.5 5 12 3 12c2 0 3 1.5 3 3.5v2C6 19.5 6.5 21 9 21m6-18c2.5 0 3 1.5 3 3.5v2c0 2 1 3.5 3 3.5-2 0-3 1.5-3 3.5v2c0 2-.5 3.5-3 3.5" />
					</svg>
					<Image
						className="portrait-cutout"
						src="/me-cutout.png"
						draggable={false}
						alt="Portrait of Rosemale-John"
						width={584}
						height={627}
						priority
						sizes="(max-width: 899px) 280px, 360px"
					/>
					<span className="portrait-bubble" aria-hidden="true">
						Hi there!
					</span>
					<p className="portrait-tag">Full-stack AI engineer</p>
					<p className="portrait-badge">UTC+8</p>
				</div>
				<dl className="hero-stats">
					<div>
						<dt>Shipping software since</dt>
						<dd>2016</dd>
					</div>
					<div>
						<dt>Products in the archive</dt>
						<dd>{projects.length}</dd>
					</div>
					<div>
						<dt>Monthly users on Move With Us</dt>
						<dd>300K+</dd>
					</div>
					<div>
						<dt>Remote, overlapping AU &amp; SG</dt>
						<dd>UTC+8</dd>
					</div>
				</dl>
			</section>

			<div className="ticker" aria-hidden="true">
				<div className="ticker-track">
					{[0, 1, 2, 3].map((copy) => (
						<ul key={copy}>
							{capabilities.map((capability) => (
								<li key={capability}>{capability}</li>
							))}
						</ul>
					))}
				</div>
			</div>

			<section
				id="work"
				className="page-section"
				aria-labelledby="work-heading"
			>
				<SectionHeading
					id="work-heading"
					title="Inside the work"
					description="Select a product to explore my contribution."
					aside={
						<Link href="/projects" className="text-link">
							All {projects.length} projects <Arrow />
						</Link>
					}
				/>
				<ProjectExplorer projects={featuredProjects} />
				<p className="work-footnote">
					Also contributed to{" "}
					<a href="https://f45training.com/" target="_blank" rel="noreferrer">
						F45 Training <Arrow diagonal />
					</a>{" "}
					and other products across fitness, commerce, and community.
				</p>
			</section>

			<section
				id="about"
				className="page-section about"
				aria-labelledby="about-heading"
			>
				<div className="about-heading">
					<p className="eyebrow">A little context</p>
					<h2 id="about-heading">
						Across the stack. <em>Alongside the team.</em>
					</h2>
				</div>
				<div className="about-copy">
					<p>
						Since 2016, I’ve worked on marketplaces, fitness platforms, social
						apps, and the systems behind them.
					</p>
					<p>
						My work goes beyond implementation: mentoring developers, reviewing
						code, supporting production, and building AI-assisted workflows for
						the team.
					</p>
					<div className="about-meta">
						<span>Philippines</span>
						<span>Remote · Contract &amp; full-time</span>
					</div>
					<div className="social-links">
						{socials.map((social) => (
							<a
								data-testid={social.name}
								key={social.name}
								href={social.href}
								target="_blank"
								rel="noreferrer"
							>
								{social.label} <Arrow diagonal />
							</a>
						))}
					</div>
				</div>
			</section>

			<section
				id="experience"
				className="page-section"
				aria-labelledby="experience-heading"
			>
				<SectionHeading
					id="experience-heading"
					title="Experience, in context"
					description="Open a role to see what I worked on."
					aside={<span className="section-note">2016 – present</span>}
				/>
				<Work />
			</section>

			<section
				id="toolkit"
				className="page-section"
				aria-labelledby="toolkit-heading"
			>
				<SectionHeading
					id="toolkit-heading"
					title="The toolkit"
					description="Across interfaces, application logic, services, infrastructure, and AI tooling."
				/>
				<StackGrid />
			</section>

			<section
				className="page-section"
				aria-labelledby="recommendation-heading"
			>
				<SectionHeading id="recommendation-heading" title="Working together" />
				<Recommendations />
			</section>

			<section
				id="contact"
				className="contact"
				aria-labelledby="contact-heading"
			>
				<p className="contact-eyebrow">Have a project or role in mind?</p>
				<h2 id="contact-heading">Let’s talk it through.</h2>
				<p className="contact-copy">
					Available for remote contract and full-time work, with working hours
					that overlap Australia and Singapore.
				</p>
				<a href="mailto:rosemalejohn@gmail.com" className="contact-email">
					rosemalejohn@gmail.com <Arrow diagonal />
				</a>
			</section>
		</div>
	);
}

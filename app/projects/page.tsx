import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/app/components/Arrow";
import { projects } from "@/app/data/projects";
import ProjectList from "./components/ProjectList";

const title = "Projects | Rosemale-John";
const description = `${projects.length} products, from marketplaces to fitness and social apps, with my contribution and the technologies behind each.`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/projects" },
	// Child openGraph replaces the parent's, so repeat the shared fields.
	openGraph: {
		type: "website",
		url: "/projects",
		siteName: "Rosemale-John",
		locale: "en_US",
		title,
		description,
	},
	twitter: { card: "summary_large_image", title, description },
};

export default function Projects() {
	return (
		<div className="page">
			<section
				className="archive-introduction"
				aria-labelledby="archive-heading"
			>
				<Link href="/" className="text-link archive-back">
					<Arrow className="arrow-back" /> Back to overview
				</Link>
				<p className="eyebrow">
					Product development / {projects.length} projects
				</p>
				<h1 id="archive-heading">
					The work. <em>From idea to launch.</em>
				</h1>
				<p className="archive-lead">
					Marketplaces, fitness platforms, social apps, and more. A collection
					of products I’ve helped build, with contributions, engineering
					details, and the technologies behind them.
				</p>
			</section>
			<section className="archive-index" aria-label="All projects">
				<div className="index-heading">
					<h2>Project index</h2>
					<span>Newest first · Public links where available</span>
				</div>
				<ProjectList />
			</section>
			<section className="contact contact-compact" aria-label="Contact">
				<p className="contact-eyebrow">Have something in mind?</p>
				<a href="mailto:rosemalejohn@gmail.com" className="contact-email">
					Let’s talk <Arrow diagonal />
				</a>
			</section>
		</div>
	);
}

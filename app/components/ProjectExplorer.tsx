"use client";

import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { projectLogos } from "../data/logos";
import { projectPreviews } from "../data/previews";
import { projectStories } from "../data/project-stories";
import { linkLabel } from "../data/projects";
import { stackNames } from "../data/stack";
import type { Project } from "../types/Project";
import { Arrow } from "./Arrow";
import { ProjectPreview } from "./ProjectPreview";

/** "App Store" for store listings, otherwise the bare host. */
function shortLink(link: string): string {
	const host = new URL(link).hostname.replace(/^www\./, "");
	return host === "apps.apple.com" ? "App Store" : host;
}

function VisitLink({ link }: { link: string }) {
	return (
		<a
			className="work-visit"
			href={link}
			target="_blank"
			rel="noreferrer"
			aria-label={linkLabel(link)}
		>
			<span className="work-visit-text">{shortLink(link)}</span>{" "}
			<Arrow diagonal />
		</a>
	);
}

/**
 * Featured work as a grid of cards: the product's real UI, what it is, and
 * where it lives. The engineering detail (contribution, focus areas, stack,
 * role) opens in a modal, so the grid stays scannable.
 */
export function ProjectExplorer({
	projects,
	columns = 2,
}: {
	projects: Project[];
	/** Cards per row on wide screens; narrower screens step down to 2, then 1. */
	columns?: 2 | 3;
}) {
	const [openName, setOpenName] = useState<string | null>(null);
	// Bumped on every open, so reopening the card whose content is still
	// mounted (mid close animation) shows the dialog again.
	const [openCount, setOpenCount] = useState(0);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const project = projects.find((item) => item.name === openName);
	const story = project ? projectStories[project.name] : undefined;

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog || !openName || openCount === 0 || dialog.open) return;
		// jsdom has no showModal; the attribute is enough to render it there.
		if (typeof dialog.showModal === "function") dialog.showModal();
		else dialog.setAttribute("open", "");
	}, [openName, openCount]);

	function open(name: string) {
		setOpenName(name);
		setOpenCount((count) => count + 1);
	}

	// Keep the content mounted until the exit transition has played, so the
	// dialog doesn't empty out while it fades. Skip if it was reopened.
	function onClose() {
		const dialog = dialogRef.current;
		const running = dialog?.getAnimations?.({ subtree: true }) ?? [];
		const clear = () => {
			if (!dialogRef.current?.open) setOpenName(null);
		};
		if (running.length === 0) return clear();
		Promise.allSettled(running.map((animation) => animation.finished)).then(
			clear,
		);
	}

	function close() {
		const dialog = dialogRef.current;
		if (dialog && typeof dialog.close === "function") dialog.close();
		else setOpenName(null);
	}

	// A click that lands on the dialog itself, not its panel, is the backdrop.
	function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
		if (event.target === event.currentTarget) close();
	}

	return (
		<>
			<ul
				className={columns === 3 ? "work-grid is-three" : "work-grid"}
				aria-label="Selected projects"
			>
				{projects.map((item) => {
					const itemStory = projectStories[item.name];
					return (
						<li key={item.name} className="work-card">
							<ProjectPreview
								name={item.name}
								preview={projectPreviews[item.name]}
								label={itemStory?.category ?? "Product development"}
							/>
							<div className="work-card-body">
								<div className="work-card-heading">
									{projectLogos[item.name] && (
										<Image
											className="work-logo"
											src={projectLogos[item.name]}
											alt=""
											width={40}
											height={40}
										/>
									)}
									<h3>{item.name}</h3>
									{item.link ? (
										<VisitLink link={item.link} />
									) : (
										<span className="work-visit is-private">Not public</span>
									)}
								</div>
								<p className="work-card-description">{item.description}</p>
								<div className="work-card-footer">
									<span>{itemStory?.role ?? "Product development"}</span>
									{/* Stretched over the whole card, under the visit link. */}
									<button
										type="button"
										className="work-open"
										aria-haspopup="dialog"
										aria-label={`View ${item.name} details`}
										onClick={() => open(item.name)}
									>
										Details <Arrow />
									</button>
								</div>
							</div>
						</li>
					);
				})}
			</ul>

			{/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape closes a modal dialog natively; the click only handles the backdrop. */}
			<dialog
				ref={dialogRef}
				className="work-dialog"
				aria-labelledby="work-dialog-title"
				onClose={onClose}
				onClick={onDialogClick}
			>
				{project && (
					<div className="work-dialog-panel" key={project.name}>
						<button
							type="button"
							className="work-dialog-close"
							aria-label="Close"
							onClick={close}
						>
							<svg
								aria-hidden="true"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.75"
								strokeLinecap="round"
							>
								<path d="M6 6l12 12M18 6 6 18" />
							</svg>
						</button>
						<ProjectPreview
							name={project.name}
							preview={projectPreviews[project.name]}
							label={story?.category ?? "Product development"}
						/>
						<div className="detail-body">
							<div className="work-card-heading">
								{projectLogos[project.name] && (
									<Image
										className="work-logo"
										src={projectLogos[project.name]}
										alt=""
										width={48}
										height={48}
									/>
								)}
								<h3 id="work-dialog-title">{project.name}</h3>
								{project.link ? (
									<VisitLink link={project.link} />
								) : (
									<span className="work-visit is-private">Not public</span>
								)}
							</div>
							<p className="detail-description">{project.description}</p>
							{story && (
								<div className="detail-contribution">
									<h4>My contribution</h4>
									<p>{story.contribution}</p>
								</div>
							)}
							{story?.context && (
								<p className="detail-context">{story.context}</p>
							)}
							{story && (
								<dl className="detail-focus">
									{story.focus.map((focus) => (
										<div key={focus.title}>
											<dt>{focus.title}</dt>
											<dd>{focus.description}</dd>
										</div>
									))}
								</dl>
							)}
							{project.stack && project.stack.length > 0 && (
								<div className="detail-stack">
									<h4>Built with</h4>
									<ul>
										{stackNames(project.stack).map((tool) => (
											<li key={tool}>{tool}</li>
										))}
									</ul>
								</div>
							)}
							<div className="detail-footer">
								<span>{story?.role ?? "Product development"}</span>
							</div>
						</div>
					</div>
				)}
			</dialog>
		</>
	);
}

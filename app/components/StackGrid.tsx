"use client";

import { useState } from "react";
import { projects } from "../data/projects";
import { aiTools, type Layer, layerMeta, toolsByLayer } from "../data/stack";

const iconPaths = {
	surface: "m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14",
	server:
		"M20 6c0 2-3.6 3-8 3S4 8 4 6s3.6-3 8-3 8 1 8 3ZM4 6v6c0 2 3.6 3 8 3s8-1 8-3V6M4 12v6c0 2 3.6 3 8 3s8-1 8-3v-6",
	services: "M8 3v4m8-4v4M6 7h12v4a6 6 0 0 1-12 0V7Zm6 10v4",
	testing: "M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
	ground: "M4 4h16v6H4V4Zm0 10h16v6H4v-6Zm3-7h.01M7 17h.01M11 7h6m-6 10h6",
	automation: "M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z",
	ai: "M4 6.5 9.5 12 4 17.5M12 18h8",
};

function Icon({ path }: { path: string }) {
	return (
		<svg
			aria-hidden="true"
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d={path} />
		</svg>
	);
}

/** The projects whose recorded stack includes this tool. */
function projectsUsing(key: string) {
	return projects.filter((project) => project.stack?.includes(key));
}

function usageText(label: string, names: string[]): string {
	if (names.length === 0) {
		return `${label} runs across the work rather than one product.`;
	}
	const count = names.length === 1 ? "1 project" : `${names.length} projects`;
	return `${label} shipped in ${count}: ${names.join(", ")}.`;
}

export default function StackGrid() {
	const tools = toolsByLayer();
	const [selectedKey, setSelectedKey] = useState<string | null>(null);
	// Display order, most relevant first. The masonry fills down its three
	// columns, and this order lands them level: AI + Frontend, Backend +
	// Integrations, DevOps + Testing + Automation. On phones it is simply the
	// reading order.
	const layers: Layer[] = [
		"ai",
		"surface",
		"server",
		"services",
		"ground",
		"testing",
		"automation",
	];
	const selected = layers
		.flatMap((layer) => tools[layer])
		.find((tool) => tool.key === selectedKey);
	const used = selected ? projectsUsing(selected.key) : [];
	const note = selected
		? aiTools().find((tool) => tool.name === selected.label)?.note
		: undefined;

	return (
		<div className="toolkit">
			<dl className="toolkit-index">
				{layers.map((layer) => (
					<div
						className={
							selected && tools[layer].includes(selected)
								? "toolkit-row is-active"
								: "toolkit-row"
						}
						key={layer}
						data-layer={layer}
					>
						<dt className="toolkit-row-head">
							<span className="toolkit-icon">
								<Icon path={iconPaths[layer]} />
							</span>
							<span className="toolkit-name">
								<span className="toolkit-title">
									{layerMeta[layer].category}
								</span>
								<span className="toolkit-caption">
									{layerMeta[layer].caption}
								</span>
							</span>
						</dt>
						<dd className="toolkit-chips">
							{tools[layer].map((tool) => {
								const pressed = tool.key === selectedKey;
								const count = projectsUsing(tool.key).length;
								return (
									<button
										type="button"
										key={tool.key}
										aria-pressed={pressed}
										onClick={() => setSelectedKey(pressed ? null : tool.key)}
									>
										{tool.label}
										{count > 0 && (
											<span className="toolkit-count" aria-hidden="true">
												{count}
											</span>
										)}
									</button>
								);
							})}
						</dd>
					</div>
				))}
			</dl>

			<div className={selected ? "toolkit-readout is-live" : "toolkit-readout"}>
				<span className="toolkit-readout-label" aria-hidden="true">
					{!selected
						? "Readout"
						: used.length > 0
							? "Shipped with"
							: "Used for"}
				</span>
				<p className="toolkit-usage" aria-live="polite">
					{selected ? (
						<span className="sr-only">
							{usageText(
								selected.label,
								used.map((project) => project.name),
							)}
						</span>
					) : null}
					{selected ? (
						<span className="toolkit-readout-body" aria-hidden="true">
							<strong>{selected.label}</strong>
							{used.length === 0 ? (
								<span className="toolkit-readout-note">
									{note ??
										"Infrastructure used across the work, not tied to one product."}
								</span>
							) : (
								<span className="toolkit-readout-projects">
									{used.map((project) => (
										<span key={project.name}>{project.name}</span>
									))}
								</span>
							)}
						</span>
					) : (
						<span className="toolkit-readout-note">
							Pick a sticker to trace it to the projects it shipped in. The
							small number is how many.
						</span>
					)}
				</p>
			</div>
		</div>
	);
}

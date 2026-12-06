"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

/** Matches the `gap` on .toolkit-chips. */
const CHIP_GAP = 7;

type Tool = { key: string; label: string };

/**
 * A card's tool pills, capped at two rows. The second row ends in a
 * "+N more" pill; pressing it shows the rest and a "Show less" pill.
 *
 * How many fit depends on the card's width, so the pills are measured in the
 * browser: `visible` is null while measuring, which renders every pill (and
 * a stand-in "+N more" to size) so their rows can be read, then a layout
 * effect sets the count before paint. A width change starts it again. The
 * list is clipped to two rows while measuring, so nothing flashes.
 */
function ToolChips({
	category,
	tools,
	selectedKey,
	onToggle,
}: {
	category: string;
	tools: Tool[];
	selectedKey: string | null;
	onToggle: (key: string) => void;
}) {
	const listRef = useRef<HTMLElement>(null);
	const widthRef = useRef(0);
	const focusAfter = useRef<"revealed" | "more" | null>(null);
	const [expanded, setExpanded] = useState(false);
	const [visible, setVisible] = useState<number | null>(null);

	useEffect(() => {
		const el = listRef.current;
		if (!el || typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(([entry]) => {
			const width = Math.round(entry.contentRect.width);
			if (width === widthRef.current) return;
			widthRef.current = width;
			setVisible(null);
		});
		observer.observe(el);
		// Webfonts change pill widths; measure again once they're in.
		document.fonts?.ready.then(() => setVisible(null));
		return () => observer.disconnect();
	}, []);

	useLayoutEffect(() => {
		if (visible !== null || expanded) return;
		const el = listRef.current;
		if (!el) return;
		const chips = Array.from(el.querySelectorAll<HTMLElement>("[data-chip]"));
		const more = el.querySelector<HTMLElement>("[data-more]");
		const rows = [...new Set(chips.map((chip) => chip.offsetTop))].sort(
			(a, b) => a - b,
		);
		if (rows.length <= 2 || !more) {
			setVisible(chips.length);
			return;
		}
		// Everything on the first two rows, then give back pills from the end
		// of row two until the "+N more" pill fits beside them.
		let count = chips.filter((chip) => chip.offsetTop <= rows[1]).length;
		while (count > 0) {
			const last = chips[count - 1];
			const end = last.offsetLeft + last.offsetWidth + CHIP_GAP;
			if (end + more.offsetWidth <= el.clientWidth) break;
			count--;
		}
		setVisible(count);
	});

	useEffect(() => {
		const el = listRef.current;
		if (!el || !focusAfter.current) return;
		const target =
			focusAfter.current === "revealed"
				? el.querySelectorAll<HTMLElement>("[data-chip]")[visible ?? 0]
				: el.querySelector<HTMLElement>("[data-more]");
		focusAfter.current = null;
		target?.focus();
	});

	const measuring = visible === null && !expanded;
	const shown = expanded || visible === null ? tools : tools.slice(0, visible);
	const hidden = tools.length - (visible ?? tools.length);

	return (
		<dd
			className="toolkit-chips"
			ref={listRef}
			data-measuring={measuring ? "" : undefined}
		>
			{shown.map((tool) => {
				const pressed = tool.key === selectedKey;
				const count = projectsUsing(tool.key).length;
				return (
					<button
						type="button"
						key={tool.key}
						data-chip=""
						aria-pressed={pressed}
						onClick={() => onToggle(tool.key)}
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
			{measuring && (
				<span className="toolkit-more" data-more="" aria-hidden="true">
					+{tools.length} more
				</span>
			)}
			{!measuring && !expanded && hidden > 0 && (
				<button
					type="button"
					className="toolkit-more"
					data-more=""
					aria-expanded={false}
					aria-label={`Show ${hidden} more ${category} tools`}
					onClick={() => {
						focusAfter.current = "revealed";
						setExpanded(true);
					}}
				>
					+{hidden} more
				</button>
			)}
			{expanded && (
				<button
					type="button"
					className="toolkit-more"
					aria-expanded={true}
					aria-label={`Show fewer ${category} tools`}
					onClick={() => {
						focusAfter.current = "more";
						setExpanded(false);
					}}
				>
					Show less
				</button>
			)}
		</dd>
	);
}

export default function StackGrid() {
	const tools = toolsByLayer();
	const [selectedKey, setSelectedKey] = useState<string | null>(null);
	// Each card is pinned to a column, most relevant first, so expanding a
	// card only pushes down the cards beneath it; it never reflows into
	// another column. Below 860px the columns stack, giving the reading order
	// AI, Frontend, Backend, Integrations, DevOps, Testing, Automation.
	const columns: Layer[][] = [
		["ai", "surface"],
		["server", "services"],
		["ground", "testing", "automation"],
	];
	const layers = columns.flat();
	const selected = layers
		.flatMap((layer) => tools[layer])
		.find((tool) => tool.key === selectedKey);
	const used = selected ? projectsUsing(selected.key) : [];
	const note = selected
		? aiTools().find((tool) => tool.name === selected.label)?.note
		: undefined;

	return (
		<div className="toolkit">
			<div className="toolkit-index">
				{columns.map((column) => (
					<dl className="toolkit-column" key={column[0]}>
						{column.map((layer) => (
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
								<ToolChips
									category={layerMeta[layer].category}
									tools={tools[layer]}
									selectedKey={selectedKey}
									onToggle={(key) =>
										setSelectedKey(key === selectedKey ? null : key)
									}
								/>
							</div>
						))}
					</dl>
				))}
			</div>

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
							Pick a tool to trace it to the projects it shipped in. The small
							number is how many.
						</span>
					)}
				</p>
			</div>
		</div>
	);
}

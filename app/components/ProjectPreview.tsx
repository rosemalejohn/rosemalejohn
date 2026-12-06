import Image from "next/image";
import type { CSSProperties } from "react";
import { projectLogos } from "../data/logos";
import type { ProjectPreview as Preview } from "../data/previews";

/**
 * The stage at the top of the project panel: the product's real UI on its own
 * brand colour. Purely illustrative, so every image is decorative to assistive
 * tech; the panel's heading and description carry the meaning.
 */
/**
 * iPhone 17 Pro Max, to scale: a 440×956pt screen inside a thin titanium band,
 * Dynamic Island, status bar, and side buttons. Every dimension is in container
 * units of the phone's own width, so it holds its shape at any card size.
 */
function IPhone({
	src,
	statusBar,
	statusInk = "light",
}: {
	src: string;
	statusBar?: string;
	statusInk?: "light" | "dark";
}) {
	return (
		<div className="preview-phone" aria-hidden="true">
			<div className="iphone">
				<div
					className={`iphone-screen${statusBar ? " has-bar" : ""}`}
					style={
						statusBar ? ({ "--status": statusBar } as CSSProperties) : undefined
					}
				>
					<div className={`iphone-status is-${statusInk}`}>
						<span className="iphone-time">9:41</span>
						<span className="iphone-island" />
						<svg
							className="iphone-icons"
							viewBox="0 0 66 12"
							fill="currentColor"
						>
							<rect x="0" y="8" width="3" height="4" rx="0.8" />
							<rect x="4.5" y="6" width="3" height="6" rx="0.8" />
							<rect x="9" y="3.5" width="3" height="8.5" rx="0.8" />
							<rect x="13.5" y="1" width="3" height="11" rx="0.8" />
							<path d="M29 2.2a10.6 10.6 0 0 1 7.6 3.1l1.3-1.3a12.4 12.4 0 0 0-17.8 0l1.3 1.3A10.6 10.6 0 0 1 29 2.2Zm0 3.6a7 7 0 0 1 5 2.1l1.3-1.3a8.8 8.8 0 0 0-12.6 0L24 7.9a7 7 0 0 1 5-2.1Zm0 3.6c.9 0 1.7.4 2.4 1L29 12l-2.4-2.6c.7-.6 1.5-1 2.4-1Z" />
							<rect
								x="42.5"
								y="0.5"
								width="20"
								height="11"
								rx="3.2"
								fill="none"
								stroke="currentColor"
								strokeOpacity="0.4"
							/>
							<rect x="44.5" y="2.5" width="16" height="7" rx="1.8" />
							<path
								d="M64 4.2c.9.3 1.5 1 1.5 1.8s-.6 1.5-1.5 1.8V4.2Z"
								opacity="0.4"
							/>
						</svg>
					</div>
					<Image src={src} alt="" width={462} height={1000} sizes="200px" />
				</div>
			</div>
		</div>
	);
}

export function ProjectPreview({
	name,
	preview,
	label,
}: {
	name: string;
	preview?: Preview;
	label: string;
}) {
	const tint = preview?.tint ?? "#1b1b1b";
	return (
		<div
			className={`preview-stage preview-${preview?.kind ?? "none"}`}
			style={{ "--tint": tint } as CSSProperties}
		>
			<span className="preview-badge">{label}</span>

			{preview?.kind === "web" && (
				<>
					<div className="preview-browser" aria-hidden="true">
						<div className="preview-browser-bar">
							<span />
							<span />
							<span />
							<em>{preview.url}</em>
						</div>
						<Image
							src={preview.desktop}
							alt=""
							width={1280}
							height={800}
							sizes="(max-width: 700px) 92vw, 640px"
						/>
					</div>
					{preview.mobile && (
						<IPhone
							src={preview.mobile}
							statusBar={preview.statusBar}
							statusInk={preview.statusInk}
						/>
					)}
				</>
			)}

			{preview?.kind === "app" && (
				<div className="preview-screens" aria-hidden="true">
					{preview.screens.map((src, index) => (
						<div className={`preview-screen preview-screen-${index}`} key={src}>
							<Image
								src={src}
								alt=""
								width={462}
								height={1000}
								sizes="(max-width: 700px) 40vw, 200px"
							/>
						</div>
					))}
				</div>
			)}

			{(!preview || preview.kind === "none") && (
				<div className="preview-placeholder" aria-hidden="true">
					{projectLogos[name] ? (
						<Image src={projectLogos[name]} alt="" width={120} height={120} />
					) : (
						<span className="preview-initial">{name.slice(0, 1)}</span>
					)}
				</div>
			)}
		</div>
	);
}

import { aiTools, layerMeta, layerOrder, toolsByLayer } from "../data/stack";

const iconPaths = {
	surface: "m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14",
	server:
		"M20 6c0 2-3.6 3-8 3S4 8 4 6s3.6-3 8-3 8 1 8 3ZM4 6v6c0 2 3.6 3 8 3s8-1 8-3V6M4 12v6c0 2 3.6 3 8 3s8-1 8-3v-6",
	services: "M8 3v4m8-4v4M6 7h12v4a6 6 0 0 1-12 0V7Zm6 10v4",
	ground: "M4 4h16v6H4V4Zm0 10h16v6H4v-6Zm3-7h.01M7 17h.01M11 7h6m-6 10h6",
	ai: "M4 6.5 9.5 12 4 17.5M12 18h8",
};

function Icon({ path }: { path: string }) {
	return (
		<svg
			aria-hidden="true"
			width="22"
			height="22"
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

export default function StackGrid() {
	const tools = toolsByLayer();
	return (
		<dl className="toolkit-grid">
			{layerOrder
				.filter((layer) => layer !== "ai")
				.map((layer) => (
					<div className="toolkit-group" key={layer}>
						<dt>
							<span className="toolkit-icon">
								<Icon path={iconPaths[layer]} />
							</span>
							{layerMeta[layer].category}
						</dt>
						<dd>
							{tools[layer].map((tool) => (
								<span key={tool}>{tool}</span>
							))}
						</dd>
					</div>
				))}
			<div className="toolkit-ai">
				<dt className="toolkit-ai-head">
					<span className="toolkit-ai-icon">
						<Icon path={iconPaths.ai} />
					</span>
					<span className="toolkit-ai-title">{layerMeta.ai.category}</span>
					<span className="toolkit-ai-caption">
						Agents, protocols, and media pipelines I use daily.
					</span>
				</dt>
				<dd>
					<ul className="toolkit-ai-list">
						{aiTools().map((tool) => (
							<li key={tool.name}>
								<strong>{tool.name}</strong>
								<span>{tool.note}</span>
							</li>
						))}
					</ul>
				</dd>
			</div>
		</dl>
	);
}

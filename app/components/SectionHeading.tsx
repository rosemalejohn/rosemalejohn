import type { ReactNode } from "react";

/**
 * Section header: the heading, a one-line description, and an optional aside
 * (a link or a date range) pinned to the right.
 */
export default function SectionHeading({
	id,
	title,
	description,
	aside,
}: {
	id: string;
	title: string;
	description?: string;
	aside?: ReactNode;
}) {
	return (
		<div className="section-heading">
			<div className="section-title">
				<h2 id={id}>{title}</h2>
				{description && <p>{description}</p>}
			</div>
			{aside && <div className="section-aside">{aside}</div>}
		</div>
	);
}

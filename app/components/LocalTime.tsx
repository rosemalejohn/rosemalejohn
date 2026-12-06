"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
	timeZone: "Asia/Manila",
	hour: "2-digit",
	minute: "2-digit",
	hour12: false,
});

/**
 * Live local time in the Philippines, so visitors in other timezones can see
 * at a glance when I'm online. Renders a placeholder on the server and fills
 * in after hydration, so server and client markup always match.
 */
export function LocalTime() {
	const [time, setTime] = useState<string | null>(null);

	useEffect(() => {
		const tick = () => setTime(formatter.format(new Date()));
		tick();
		const id = setInterval(tick, 15_000);
		return () => clearInterval(id);
	}, []);

	return (
		<p className="local-time">
			<span className="local-time-dot" aria-hidden="true" />
			<span className="sr-only">Local time in the Philippines:</span>
			<span className="local-time-label" aria-hidden="true">
				PH
			</span>
			<time>{time ?? "--:--"}</time>
		</p>
	);
}

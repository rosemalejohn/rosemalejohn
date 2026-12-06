"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const destinations = [
	{ label: "Overview", href: "/" },
	{ label: "Work", href: "/projects" },
	{ label: "Experience", href: "/#experience" },
	{ label: "About", href: "/#about" },
];

/** Home-page sections that have their own nav link. */
const sectionIds = destinations
	.map(({ href }) => href.split("#")[1])
	.filter(Boolean);

/** How far below the top of the viewport a section must reach to count. */
const HEADER_OFFSET = 120;

/**
 * The section currently under the header, or null when none of the linked
 * sections is (the hero, the work explorer, the toolkit…). Pathname alone
 * can't tell "/#about" from "/", so this follows the scroll position — which
 * covers both clicking a link and scrolling there by hand.
 */
function useActiveSection(enabled: boolean): string | null {
	const [active, setActive] = useState<string | null>(null);

	useEffect(() => {
		if (!enabled) {
			setActive(null);
			return;
		}
		let frame = 0;
		const update = () => {
			frame = 0;
			const current = sectionIds.find((id) => {
				const rect = document.getElementById(id)?.getBoundingClientRect();
				return rect && rect.top <= HEADER_OFFSET && rect.bottom > HEADER_OFFSET;
			});
			setActive(current ?? null);
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("hashchange", schedule);
		window.addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("hashchange", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [enabled]);

	return active;
}

export function ProfileNavigation() {
	const pathname = usePathname() ?? "/";
	const onHome = pathname === "/";
	const section = useActiveSection(onHome);

	const currentFor = (href: string): "page" | "location" | undefined => {
		const [path, hash] = href.split("#");
		if (hash) return onHome && section === hash ? "location" : undefined;
		if (path === "/") return onHome && section === null ? "page" : undefined;
		return pathname === path ? "page" : undefined;
	};

	return (
		<nav aria-label="Main navigation" className="site-nav">
			{destinations.map(({ label, href }) => (
				<Link
					key={href}
					href={href}
					className="nav-link"
					aria-current={currentFor(href)}
				>
					{label}
				</Link>
			))}
		</nav>
	);
}

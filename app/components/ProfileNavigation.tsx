"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Every item scrolls to a home-page section. `alsoOn` marks the item current on
 * a page of its own, so Projects stays highlighted on the full /projects archive.
 */
const destinations: { label: string; href: string; alsoOn?: string }[] = [
	{ label: "Projects", href: "/#work", alsoOn: "/projects" },
	{ label: "About", href: "/#about" },
	{ label: "Experience", href: "/#experience" },
];

/** Home-page sections that have their own nav link. */
const sectionIds = destinations
	.map(({ href }) => href.split("#")[1])
	.filter(Boolean);

/** How far below the top of the viewport a section must reach to count. */
const HEADER_OFFSET = 120;

/**
 * The section currently under the header, or null when none of the linked
 * sections is (the hero, the toolkit…). Pathname alone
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

	const currentFor = (
		href: string,
		alsoOn?: string,
	): "page" | "location" | undefined => {
		if (alsoOn && pathname.startsWith(alsoOn)) return "page";
		const [path, hash] = href.split("#");
		if (hash) return onHome && section === hash ? "location" : undefined;
		if (path === "/") return onHome && section === null ? "page" : undefined;
		return pathname === path ? "page" : undefined;
	};

	return (
		<nav aria-label="Main navigation" className="site-nav">
			{destinations.map(({ label, href, alsoOn }) => (
				<Link
					key={href}
					href={href}
					className="nav-link"
					aria-current={currentFor(href, alsoOn)}
				>
					{label}
				</Link>
			))}
		</nav>
	);
}

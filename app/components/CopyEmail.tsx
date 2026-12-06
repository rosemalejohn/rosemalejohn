"use client";

import { useEffect, useState } from "react";

/** Copies the address for people whose mail client isn't the default handler. */
export function CopyEmail({ email }: { email: string }) {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const timer = window.setTimeout(() => setCopied(false), 2000);
		return () => window.clearTimeout(timer);
	}, [copied]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
		} catch {
			// Clipboard blocked (insecure context or denied): the mailto link next
			// to this button still works, so fail quietly.
		}
	}

	return (
		<button
			type="button"
			className="contact-copy-button"
			data-copied={copied || undefined}
			onClick={copy}
		>
			<span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
		</button>
	);
}

import Link from "next/link";
import { Arrow } from "./Arrow";

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-inner">
				<Link href="/" className="footer-name">
					Rosemale-John
				</Link>
				<p>Thoughtfully built. Always improving.</p>
				<div className="footer-links">
					<a
						href="https://github.com/rosemalejohn"
						target="_blank"
						rel="noreferrer"
					>
						GitHub <Arrow diagonal />
					</a>
					<a
						href="https://linkedin.com/in/rosemalejohn"
						target="_blank"
						rel="noreferrer"
					>
						LinkedIn <Arrow diagonal />
					</a>
				</div>
			</div>
		</footer>
	);
}

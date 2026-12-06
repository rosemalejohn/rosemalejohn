import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Arrow";
import { LocalTime } from "./LocalTime";
import { ProfileNavigation } from "./ProfileNavigation";

export default function Header() {
	return (
		<header className="site-header">
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<div className="header-inner">
				<div className="header-bar">
					<Link href="/" className="identity" aria-label="Rosemale-John home">
						<span className="identity-avatar">
							<Image
								src="/me.png"
								alt=""
								width={80}
								height={80}
								className="identity-photo"
							/>
						</span>
						<span className="identity-text">
							<span className="identity-name">
								Rosemale-John<span className="identity-dot">.</span>
							</span>
							<span className="identity-role">Full-stack AI engineer</span>
						</span>
					</Link>
					<ProfileNavigation />
					<div className="header-actions">
						<LocalTime />
						<a href="mailto:rosemalejohn@gmail.com" className="header-contact">
							Let’s talk <Arrow diagonal />
						</a>
					</div>
				</div>
			</div>
		</header>
	);
}

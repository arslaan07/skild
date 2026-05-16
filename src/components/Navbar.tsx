import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";
export function Navbar() {
	return (
		<nav className="navbar">
			<div className="brand">
				<div className="mark">
					<div className="glyph" />
				</div>
				<Link to="/">
													<span>Skild</span>
				</Link>
			</div>

			<div className="actions">
				<Link to="/sign-in/$" className="btn-primary">
					{" "}
					Sign in{" "}
				</Link>
				<LogIn />
			</div>
		</nav>
	);
}

import { Link } from "@tanstack/react-router";
import { ArrowBigUp, ArrowUpRight, Bookmark, Check, Copy, MessagesSquare } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const COPY_RESET_MS = 2000;

type SkillCardProps = {
	skill: SkillRecord;
};

export function SkillCard({ skill }: SkillCardProps) {
	return (
		<article className="skill-card">
			<Link
				to="/skills"
				tabIndex={-1}
				aria-label={`Open ${skill.title}`}
			></Link>
			<div className="chrome">
				<div className="chrome-bar">
					<div className="lights">
						<div className="light red" />
						<div className="light amber" />
						<div className="light green" />
					</div>
					<div className="host">registry.sh</div>
				</div>
			</div>

			<div className="body">
				<div className="meta">
					<div className="author">
						<img src="/logo512.png" alt="author avatar" className="avatar" />
						<div className="author-copy">
							<p>Adrian</p>
							<p>{new Date(skill.createdAt as string).toLocaleString()}</p>
						</div>
					</div>
					<p className="category">{skill.category}</p>
				</div>
				<div className="summary">
					<Link to="skills" className="title-link">
						<h3>{skill.title}</h3>
					</Link>

					<p>{skill.description}</p>
				</div>
				<div className="command">
					<div className="command-copy">
						<span>{">_"}</span>
						<p>{skill.installCommand}</p>
					</div>
					<CopyInstallButton command={skill.installCommand} />
				</div>
                <div className="footer">
                    <div className="stats">
                        <button type="button" className="upvote" disabled>
                            <ArrowBigUp size={16} fill="currentColor" />
                            <span>{skill.tags.length}</span>
                        </button>
                        <div className="comments">
                            <MessagesSquare size={14} />
                            <span>{skill.authorEmail ? 1 : 0}</span>
                        </div>
                    </div>
                    <div className="actions">
                        <Link to="/skills" className="open" title={`Open ${skill.title}`}>
                        <span>Open</span>
                        <ArrowUpRight size={14}/>
                        </Link>

                        <button type="button"
                        className="save" aria-label="Saved state" disabled>
                            <Bookmark size={16} />
                        </button>
                    </div>
                </div>
			</div>
		</article>
	);
}

function CopyInstallButton({ command }: { command: string }) {
	const [copied, setCopied] = useState(false);
	const resetTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => {
		return () => {
			if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
		};
	}, []);

	const handleCopy = async (event: React.MouseEvent) => {
		event.stopPropagation();
		try {
			await navigator.clipboard.writeText(command);
			if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
			setCopied(true);
			resetTimeoutRef.current = setTimeout(
				() => setCopied(false),
				COPY_RESET_MS,
			);
		} catch {
			// Clipboard unavailable — leave icon unchanged
		}
	};

	return (
		<button
			type="button"
			className={copied ? "copy copied" : "copy"}
			aria-label={copied ? "Copied" : "Copy install command"}
			onClick={handleCopy}
		>
			{copied ? (
				<Check size={14} aria-hidden />
			) : (
				<Copy size={14} aria-hidden />
			)}
		</button>
	);
}

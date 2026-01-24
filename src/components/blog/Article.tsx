import { Link } from "@tanstack/react-router";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import * as m from "@/paraglide/messages";

interface ArticleProps {
	children: React.ReactNode;
}

export function Article({ children }: ArticleProps) {
	return (
		<article className="mx-auto max-w-190 px-6 py-12 text-gray-1200 antialiased sm:py-32">
			<div className="flex justify-between items-start mb-20">
				<div>
					<Link
						to="/"
						className="text-medium inline-block font-medium no-underline"
					>
						João Cardoso
					</Link>
					<h2 className="text-neutral-500 font-medium">{m.role()}</h2>
				</div>
				<LocaleSwitcher />
			</div>

			<div className="prose">{children}</div>
		</article>
	);
}

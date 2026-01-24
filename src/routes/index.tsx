import { createFileRoute } from "@tanstack/react-router";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import * as m from "@/paraglide/messages";
import { Articles } from "@/components/Articles";
import { SocialLinks } from "@/components/SocialLinks";

export const Route = createFileRoute("/")({
	component: App,
	ssr: true,
	head: () => ({
		meta: [
			{ title: "João Cardoso" },
			{ name: "description", content: m.siteDescription() },
			{ property: "og:title", content: "João Cardoso" },
			{ property: "og:description", content: m.siteDescription() },
			{ property: "og:url", content: "https://joaocardoso.dev" },
		],
	}),
});

function App() {
	return (
		<main className="root layout-root mx-auto max-w-190 overflow-x-hidden px-6 py-12 text-gray-1200 antialiased sm:py-32 md:overflow-x-visible isolate">
			<div className="flex justify-between items-start mb-8">
				<div>
					<h1 className="text-medium inline-block font-medium no-underline">
						João Cardoso
					</h1>
					<h2 className="text-neutral-500 font-medium">{m.role()}</h2>
				</div>
				<LocaleSwitcher />
			</div>
			<SocialLinks />

			<p className="text-gray-600 my-20">
				{m.bio()}{" "}
				<a
					href={m.tucupyLink()}
					className="font-semibold"
					target="_blank"
					rel="noreferrer"
				>
					Tucupy
				</a>
				.
			</p>

			<div className="mt-12">
				<h2 className="mb-5 block font-medium sm:mb-4">{m.writing()}</h2>
				<Articles />
			</div>
		</main>
	);
}

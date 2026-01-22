import { createFileRoute } from "@tanstack/react-router";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import * as m from "@/paraglide/messages";

export const Route = createFileRoute("/")({ component: App });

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
		</main>
	);
}

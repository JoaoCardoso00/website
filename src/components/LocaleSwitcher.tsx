import { getLocale, locales, setLocale } from "@/paraglide/runtime";

const localeLabels: Record<string, string> = {
	en: "EN",
	"pt-BR": "PT",
};

export default function LocaleSwitcher() {
	const currentLocale = getLocale();

	return (
		<div className="flex gap-2">
			{locales.map((locale, index) => (
				<span key={locale} className="flex items-center gap-2">
					{index > 0 && <span className="text-gray-400">/</span>}
					<button
						type="button"
						onClick={() => setLocale(locale)}
						aria-pressed={locale === currentLocale}
						aria-label={`Switch to ${locale === "en" ? "English" : "Português"}`}
						className={`cursor-pointer ${
							locale === currentLocale
								? "underline"
								: "text-gray-500 hover:text-gray-900"
						}`}
					>
						{localeLabels[locale] ?? locale.toUpperCase()}
					</button>
				</span>
			))}
		</div>
	);
}

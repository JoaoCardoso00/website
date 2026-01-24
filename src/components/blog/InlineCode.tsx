interface InlineCodeProps {
	children: React.ReactNode;
}

export function InlineCode({ children }: InlineCodeProps) {
	return (
		<code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm">
			{children}
		</code>
	);
}

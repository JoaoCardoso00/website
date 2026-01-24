interface DemoProps {
	children: React.ReactNode;
	title?: string;
}

export function Demo({ children, title }: DemoProps) {
	return (
		<div className="my-8 rounded-lg border border-gray-200 overflow-hidden">
			{title && (
				<div className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-1100">
					{title}
				</div>
			)}
			<div className="p-6">{children}</div>
		</div>
	);
}

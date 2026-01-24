interface ParagraphProps {
	children: React.ReactNode;
}

export function Paragraph({ children }: ParagraphProps) {
	return <p className="my-4 leading-7 text-gray-1100">{children}</p>;
}

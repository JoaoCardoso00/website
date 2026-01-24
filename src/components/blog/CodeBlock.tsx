import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/cjs/styles/prism";

interface CodeBlockProps {
	children: string;
	language?: string;
}

export function CodeBlock({ children, language = "typescript" }: CodeBlockProps) {
	return (
		<SyntaxHighlighter
			language={language}
			style={oneLight}
			customStyle={{
				margin: "1.5rem 0",
				borderRadius: "0.5rem",
				fontSize: "0.875rem",
			}}
		>
			{children}
		</SyntaxHighlighter>
	);
}

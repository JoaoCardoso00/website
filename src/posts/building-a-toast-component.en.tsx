import {
	Article,
	Heading,
	Paragraph,
	CodeBlock,
	Demo,
} from "@/components/blog";

export const meta = {
	title: "Building a Toast Component",
	description: "My experience building a toast library for React.",
	date: "2024-01-15",
	slug: "building-a-toast-component",
};

export default function Post() {
	return (
		<Article>
			<Heading level={2}>{meta.title}</Heading>
			<Paragraph>
				Toast notifications are a common UI pattern for showing brief messages
				to users. In this post, I'll share my experience building a toast
				library for React.
			</Paragraph>

			<Heading level={2}>The Challenge</Heading>
			<Paragraph>
				Building a toast component seems simple at first, but there are many
				considerations: positioning, stacking, animations, accessibility, and
				managing state across the application.
			</Paragraph>

			<Heading level={2}>Basic Usage</Heading>
			<Paragraph>Here's how the final API looks:</Paragraph>
			<CodeBlock language="tsx">{`import { toast } from './toast';

// Show a simple toast
toast('Hello, world!');

// Show with options
toast.success('Saved successfully!');
toast.error('Something went wrong');`}</CodeBlock>

			<Heading level={2}>Interactive Demo</Heading>
			<Demo title="Toast Demo">
				<button
					type="button"
					className="rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-800"
					onClick={() => alert("Toast would appear here!")}
				>
					Show Toast
				</button>
			</Demo>

			<Heading level={2}>Key Takeaways</Heading>
			<Paragraph>
				The most important lesson was keeping the API simple while maintaining
				flexibility. Start with the common cases and add complexity only when
				needed.
			</Paragraph>
		</Article>
	);
}

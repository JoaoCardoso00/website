import { Link } from "@tanstack/react-router";
import { getAllPosts } from "@/posts";

export function Articles() {
	const posts = getAllPosts();

	return (
		<div className="flex flex-col gap-7 sm:gap-4">
			{posts.map((post) => (
				<Link
					key={post.meta.slug}
					to="/blog/$slug"
					params={{ slug: post.meta.slug }}
					className="-mx-3 flex flex-col rounded-md px-3 no-underline hover:bg-[#F5F4F4] sm:py-3"
				>
					<span>{post.meta.title}</span>
					<span className="text-gray-500">{post.meta.description}</span>
				</Link>
			))}
		</div>
	);
}

import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPost, type PostMeta } from "@/posts";

export const Route = createFileRoute("/blog/$slug")({
	component: BlogPost,
	ssr: true,
	loader: ({ params }): { meta: PostMeta } => {
		const post = getPost(params.slug);
		if (!post) {
			throw notFound();
		}
		return { meta: post.meta };
	},
	head: ({ loaderData }) => ({
		meta: [
			{ title: `${loaderData?.meta.title} - João Cardoso` },
			{ name: "description", content: loaderData?.meta.description },
			{ property: "og:type", content: "article" },
			{ property: "og:title", content: loaderData?.meta.title },
			{ property: "og:description", content: loaderData?.meta.description },
			{
				property: "og:url",
				content: `https://joaocardoso.dev/blog/${loaderData?.meta.slug}`,
			},
			{ property: "article:author", content: "João Cardoso" },
			{ property: "article:published_time", content: loaderData?.meta.date },
			{ name: "twitter:title", content: loaderData?.meta.title },
			{ name: "twitter:description", content: loaderData?.meta.description },
		],
	}),
});

function BlogPost() {
	const { slug } = Route.useParams();
	const post = getPost(slug);
	if (!post) return null;

	const { Component } = post;
	return <Component />;
}

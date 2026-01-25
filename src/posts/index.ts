import type { ComponentType } from "react";
import { getLocale, type Locale } from "@/paraglide/runtime";

export interface PostMeta {
	title: string;
	description: string;
	date: string;
	slug: string;
}

export interface Post {
	meta: PostMeta;
	Component: ComponentType;
}

// Import all post variants

type LocalizedPosts = Record<Locale, Record<string, Post>>;

const posts: LocalizedPosts = {
	en: {},
	"pt-BR": {},
};

export function getPost(slug: string, locale?: Locale): Post | undefined {
	const currentLocale = locale ?? getLocale();
	return posts[currentLocale]?.[slug];
}

export function getAllPosts(locale?: Locale): Post[] {
	const currentLocale = locale ?? getLocale();
	const localePosts = posts[currentLocale] ?? posts.en;
	return Object.values(localePosts).sort(
		(a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime(),
	);
}

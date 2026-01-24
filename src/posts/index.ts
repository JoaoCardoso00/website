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
import * as buildingAToastComponentEn from "./building-a-toast-component.en";
import * as buildingAToastComponentPtBR from "./building-a-toast-component.pt-BR";

type LocalizedPosts = Record<Locale, Record<string, Post>>;

const posts: LocalizedPosts = {
	en: {
		"building-a-toast-component": {
			meta: buildingAToastComponentEn.meta,
			Component: buildingAToastComponentEn.default,
		},
	},
	"pt-BR": {
		"building-a-toast-component": {
			meta: buildingAToastComponentPtBR.meta,
			Component: buildingAToastComponentPtBR.default,
		},
	},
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

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
	getAllCategories,
	getArticlesByCategory,
	getContentItem,
	getNowContent,
} from "@/lib/content.server";
import { urlSegmentToType } from "@/lib/typeConfig";

export const getCategories = createServerFn({ method: "GET" }).handler(
	async () => {
		return getAllCategories();
	},
);

export const getBlogListing = createServerFn({ method: "GET" }).handler(
	async () => {
		return getArticlesByCategory("blog", "date", "desc");
	},
);

export const getThoughtsListing = createServerFn({ method: "GET" }).handler(
	async () => {
		return getArticlesByCategory("thoughts", "date", "desc");
	},
);

export const getWeeklogsListing = createServerFn({ method: "GET" }).handler(
	async () => {
		return getArticlesByCategory("weeklog", "date", "desc");
	},
);

export const getPostByCategorySlug = createServerFn({ method: "GET" })
	.inputValidator(
		z.object({
			category: z.string(),
			slug: z.string(),
		}),
	)
	.handler(async ({ data }) => {
		const normalizedCategory = urlSegmentToType(data.category);
		const post = await getContentItem(normalizedCategory, data.slug);

		if (!post) {
			return null;
		}

		return post;
	});

export const getNowPage = createServerFn({ method: "GET" }).handler(
	async () => {
		const source = await getNowContent();

		return {
			content: source,
		};
	},
);

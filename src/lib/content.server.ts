import "@tanstack/react-start/server-only";
import type { FrontmatterValue } from "@/lib/frontmatter";
import {
	generatedContentEntries,
	generatedNowContent,
} from "@/generated/content.generated";

type ContentTypeConfig = {
	sourceDir: string;
	category?: string;
};

export type ContentEntry = {
	slug: string;
	sourceDir: string;
	sourcePath: string;
	content: string;
	title: string;
	category: string;
	frontmatter: Record<string, FrontmatterValue>;
	date?: string;
	tags: string[];
	excerpt?: string;
	description?: string;
	image?: string;
	readTime: string;
};

export type ContentItem = {
	slug: string;
	title: string;
	category: string;
	date?: string;
	tags: string[];
	excerpt?: string;
	description?: string;
	image?: string;
	readTime: string;
};

export type PostContent = {
	slug: string;
	content: string;
	meta: ContentItem;
};

const CONTENT_TYPE_CONFIG: Record<string, ContentTypeConfig> = {
	blog: {
		sourceDir: "blogs",
		category: "blog",
	},
	thoughts: {
		sourceDir: "blogs",
		category: "thoughts",
	},
	weeklog: {
		sourceDir: "blogs",
		category: "weeklog",
	},
};

function getTypeConfig(contentType: string): ContentTypeConfig {
	return (
		CONTENT_TYPE_CONFIG[contentType] ?? {
			sourceDir: contentType,
		}
	);
}

function sortItems<T extends Record<string, unknown>>(
	items: T[],
	sortBy: string,
	sortOrder: "asc" | "desc",
): T[] {
	return [...items].sort((a, b) => {
		const aValue = Array.isArray(a[sortBy]) ? a[sortBy]?.[0] : a[sortBy];
		const bValue = Array.isArray(b[sortBy]) ? b[sortBy]?.[0] : b[sortBy];
		const aComparable = typeof aValue === "string" ? aValue : "";
		const bComparable = typeof bValue === "string" ? bValue : "";

		if (sortBy === "date") {
			const aDate = new Date(aComparable);
			const bDate = new Date(bComparable);

			if (!Number.isNaN(aDate.getTime()) && !Number.isNaN(bDate.getTime())) {
				return sortOrder === "desc"
					? bDate.getTime() - aDate.getTime()
					: aDate.getTime() - bDate.getTime();
			}
		}

		const comparison = aComparable.localeCompare(bComparable);
		return sortOrder === "asc" ? comparison : -comparison;
	});
}

export async function getContentEntries(
	contentType: string,
): Promise<ContentEntry[]> {
	const config = getTypeConfig(contentType);
	const items = generatedContentEntries.filter(
		(item) => item.sourceDir === config.sourceDir,
	);

	if (!config.category) {
		return items;
	}

	return items.filter((item) => item.category === config.category);
}

export async function getArticlesByCategory(
	category: string,
	sortBy = "date",
	sortOrder: "asc" | "desc" = "desc",
): Promise<ContentItem[]> {
	const items = (await getContentEntries(category)).map((entry) => {
		return {
			slug: entry.slug,
			title: entry.title,
			category: entry.category,
			date: entry.date,
			tags: entry.tags,
			excerpt: entry.excerpt,
			description: entry.description,
			image: entry.image,
			readTime: entry.readTime,
		} satisfies ContentItem;
	});

	return sortItems(items, sortBy, sortOrder);
}

export async function getContentItem(
	contentType: string,
	slug: string,
): Promise<PostContent | null> {
	const entry = (await getContentEntries(contentType)).find(
		(item) => item.slug === slug,
	);

	if (!entry) {
		return null;
	}

	const articles = await getArticlesByCategory(contentType, "date", "desc");
	const meta = articles.find((item) => item.slug === slug);

	if (!meta) {
		return null;
	}

	return {
		slug,
		content: entry.content,
		meta,
	};
}

export async function getAllCategories(): Promise<string[]> {
	const items = generatedContentEntries.filter(
		(item) => item.sourceDir === "blogs",
	);
	const categories = new Set<string>();

	for (const item of items) {
		if (item.category) {
			categories.add(item.category);
		}
	}

	return Array.from(categories).sort();
}

export async function getNowContent(): Promise<string> {
	return generatedNowContent;
}

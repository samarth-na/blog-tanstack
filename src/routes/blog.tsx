import { createFileRoute } from "@tanstack/react-router";
import { EditorialImageCard } from "@/components/list/EditorialImageCard";
import type { CardItem } from "@/components/list/types";
import { getBlogListing } from "@/lib/content.functions";

export const Route = createFileRoute("/blog")({
	loader: async () => ({
		articles: await getBlogListing(),
	}),
	component: BlogPage,
});

function BlogPage() {
	const { articles } = Route.useLoaderData();
	const cardItems: CardItem[] = articles.map((article) => ({
		slug: article.slug,
		title: article.title,
		image: article.image,
		tags: article.tags,
		description: article.description,
		date: article.date || "",
		readTime: article.readTime,
	}));

	return (
		<div className="animate-fade-in-down space-y-8">
			<p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
				Issue 01 / Blog Chronicle
			</p>
			<h1 className="text-balance font-serif text-4xl font-medium leading-[0.92] tracking-[-0.012em] md:text-4xl">
				Blog
			</h1>
			<EditorialImageCard
				items={cardItems}
				type="blog"
				searchPlaceholder="Search blog posts..."
				showCardDate={false}
				showCardReadTime
			/>
		</div>
	);
}

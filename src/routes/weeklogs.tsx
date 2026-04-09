import { createFileRoute } from "@tanstack/react-router";
import { EditorialCard } from "@/components/list/EditorialCard";
import type { CardItem } from "@/components/list/types";
import { getWeeklogsListing } from "@/lib/content.functions";

export const Route = createFileRoute("/weeklogs")({
	loader: async () => ({
		articles: await getWeeklogsListing(),
	}),
	component: WeeklogsPage,
});

function WeeklogsPage() {
	const { articles } = Route.useLoaderData();
	const cardItems: CardItem[] = articles.map((article) => ({
		slug: article.slug,
		title: article.title,
		image: article.image,
		tags: article.tags,
		description: article.excerpt,
		date: article.date || "",
		readTime: article.readTime,
	}));

	return (
		<div className="animate-fade-in-down space-y-8">
			<p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
				Dispatches / Weekly Notes
			</p>
			<h1 className="text-balance font-serif text-3xl font-medium leading-[0.92] tracking-[-0.012em] md:text-4xl">
				Weeklogs
			</h1>
			<EditorialCard
				items={cardItems}
				type="weeklogs"
				searchPlaceholder="Search weeklogs..."
				showCardTags={false}
				showCardReadTime={false}
				showCardDate
				metaInlineWithTitle
			/>
		</div>
	);
}

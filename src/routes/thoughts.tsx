import { createFileRoute } from "@tanstack/react-router";
import { EditorialList } from "@/components/list/EditorialList";
import type { ListItem } from "@/components/list/types";
import { getThoughtsListing } from "@/lib/content.functions";

export const Route = createFileRoute("/thoughts")({
	loader: async () => ({
		articles: await getThoughtsListing(),
	}),
	component: ThoughtsPage,
});

function ThoughtsPage() {
	const { articles } = Route.useLoaderData();
	const listItems: ListItem[] = articles.map((article) => ({
		slug: article.slug,
		title: article.title,
		date: article.date || "",
		tags: article.tags,
		readTime: article.readTime,
		excerpt: article.excerpt,
	}));

	return (
		<div className="animate-fade-in-down space-y-8">
			<p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
				Notes / Reflections
			</p>
			<h1 className="text-balance font-serif text-3xl font-medium leading-[0.92] tracking-[-0.012em] md:text-4xl">
				Thoughts
			</h1>
			<EditorialList
				items={listItems}
				type="thoughts"
				searchPlaceholder="Search thoughts..."
			/>
		</div>
	);
}

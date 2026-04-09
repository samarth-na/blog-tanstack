import { createFileRoute, notFound } from "@tanstack/react-router";
import { BackToBlogLink } from "@/components/blog/BackToBlogLink";
import { getPostByCategorySlug } from "@/lib/content.functions";
import { MarkdownRenderer } from "@/lib/markdown";

export const Route = createFileRoute("/$category/$slug")({
	loader: async ({ params }) => {
		const post = await getPostByCategorySlug({
			data: {
				category: params.category,
				slug: params.slug,
			},
		});

		if (!post) {
			throw notFound();
		}

		return post;
	},
	component: PostPage,
});

function PostPage() {
	const post = Route.useLoaderData();

	return (
		<article className="animate-fade-in-down">
			<div className="mb-4">
				<BackToBlogLink slug={post.slug} category={post.meta.category} />
			</div>
			<div className="mb-8 flex items-center gap-2 border-b border-muted-foreground pb-4 text-sm text-muted-foreground">
				{post.meta.date && <span>{post.meta.date}</span>}
				{post.meta.readTime && (
					<>
						<span>·</span>
						<span>{post.meta.readTime}</span>
					</>
				)}
			</div>
			<MarkdownRenderer content={post.content} />
		</article>
	);
}

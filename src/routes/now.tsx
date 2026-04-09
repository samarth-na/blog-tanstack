import { createFileRoute } from "@tanstack/react-router";
import { getNowPage } from "@/lib/content.functions";
import { MarkdownRenderer } from "@/lib/markdown";

export const Route = createFileRoute("/now")({
	loader: async () => await getNowPage(),
	component: NowPage,
});

function NowPage() {
	const { content } = Route.useLoaderData();

	return (
		<div className="max-w-none">
			<p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
				/ Current Snapshot
			</p>
			<h1 className="pb-4 font-serif text-3xl font-medium leading-[0.92] tracking-[-0.012em] md:text-4xl">
				Now
			</h1>
			<MarkdownRenderer content={content} />
		</div>
	);
}

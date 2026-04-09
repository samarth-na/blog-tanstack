"use client";

import posthog from "posthog-js";
import { AppLink } from "@/components/router/AppLink";
import { typeToLabel, typeToUrl } from "@/lib/typeConfig";

interface BackToBlogLinkProps {
	slug?: string;
	category?: string;
}

export function BackToBlogLink({ slug, category }: BackToBlogLinkProps) {
	const handleClick = () => {
		posthog.capture("back_to_blog_clicked", {
			from_slug: slug,
			category,
		});
	};

	const backPath = category ? typeToUrl(category) : "/thoughts";
	const backLabel = category
		? `← back to ${typeToLabel(category).toLowerCase()}`
		: "← back to thoughts";

	return (
		<AppLink
			href={backPath}
			onClick={handleClick}
			className="text-sm text-muted-foreground hover:text-foreground transition-colors"
		>
			{backLabel}
		</AppLink>
	);
}

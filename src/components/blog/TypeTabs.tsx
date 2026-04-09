"use client";

import posthog from "posthog-js";
import React from "react";
import { AppLink } from "@/components/router/AppLink";
import { useCurrentPathname } from "@/components/router/useCurrentPathname";
import { typeToLabel, typeToUrl } from "@/lib/typeConfig";

interface TypeTabsProps {
	categories?: string[];
}

export function TypeTabs({ categories = [] }: TypeTabsProps) {
	const pathname = useCurrentPathname();

	const handleCategoryClick = (category: string) => {
		posthog.capture("category_tab_clicked", {
			category,
			from_path: pathname,
		});
	};

	if (categories.length === 0) {
		return null;
	}

	return (
		<nav className="flex gap-2 text-[11px] tracking-[0.2em] uppercase font-mono text-muted-foreground flex-wrap">
			{categories.map((category, index) => (
				<React.Fragment key={category}>
					<AppLink
						href={typeToUrl(category)}
						onClick={() => handleCategoryClick(category)}
						className={`${pathname === typeToUrl(category) ? "text-foreground" : ""} hover:text-foreground transition-colors`}
					>
						{typeToLabel(category)}
					</AppLink>
					{index < categories.length - 1 && <span>/</span>}
				</React.Fragment>
			))}
		</nav>
	);
}

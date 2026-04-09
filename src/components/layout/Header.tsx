"use client";

import posthog from "posthog-js";
import React from "react";
import { TypeTabs } from "@/components/blog/TypeTabs";
import { AppLink } from "@/components/router/AppLink";
import { useCurrentPathname } from "@/components/router/useCurrentPathname";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SITE_CONFIG, STATIC_NAV_ITEMS } from "@/data/config";

interface HeaderProps {
	logo?: string;
	categories?: string[];
}

export function Header({
	logo = SITE_CONFIG.logo,
	categories = [],
}: HeaderProps) {
	const currentPath = useCurrentPathname();

	const handleNavClick = (item: { label: string; href: string }) => {
		posthog.capture("navigation_clicked", {
			label: item.label,
			href: item.href,
		});
	};

	return (
		<header className="animate-header-reveal sticky top-0 z-50 mb-4 flex flex-col items-start justify-between gap-3 bg-background/95 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/70 sm:flex-row sm:items-end sm:gap-2">
			<div className="flex w-full items-center justify-between sm:w-auto">
				<AppLink
					href="/"
					onClick={() => handleNavClick({ label: "home", href: "/" })}
					className="text-3xl sm:text-4xl md:text-5xl leading-[0.92] tracking-[-0.014em] font-medium font-serif hover:text-teal-700 transition-colors"
				>
					{logo}
				</AppLink>
				<div className="sm:hidden">
					<ThemeToggle />
				</div>
			</div>
			<div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
				<TypeTabs categories={categories} />
				<nav className="flex gap-2 text-[11px] tracking-[0.2em] uppercase font-mono text-muted-foreground flex-wrap">
					{STATIC_NAV_ITEMS.map((item, i) => (
						<React.Fragment key={item.href}>
							<span>/</span>
							<AppLink
								href={item.href}
								onClick={() => handleNavClick(item)}
								className={`${currentPath === item.href ? "text-foreground" : ""} hover:text-foreground transition-colors`}
							>
								{item.label}
							</AppLink>

							{i < STATIC_NAV_ITEMS.length - 1}
						</React.Fragment>
					))}
				</nav>
				<div className="hidden sm:block">
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}

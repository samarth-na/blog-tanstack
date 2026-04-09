"use client";

import { Link as RouterLink } from "@tanstack/react-router";
import type React from "react";

type AppLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
	href: string;
};

function isExternalHref(href: string): boolean {
	return (
		/^(?:[a-z]+:)?\/\//i.test(href) ||
		href.startsWith("mailto:") ||
		href.startsWith("tel:")
	);
}

export function AppLink({ href, children, rel, ...props }: AppLinkProps) {
	if (isExternalHref(href)) {
		return (
			<a
				href={href}
				rel={props.target === "_blank" ? (rel ?? "noreferrer noopener") : rel}
				{...props}
			>
				{children}
			</a>
		);
	}

	return (
		<RouterLink to={href} {...props}>
			{children}
		</RouterLink>
	);
}

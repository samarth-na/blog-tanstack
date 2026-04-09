"use client";

import { useLocation } from "@tanstack/react-router";

export function useCurrentPathname(): string {
	return useLocation({
		select: (location) => location.pathname,
	});
}

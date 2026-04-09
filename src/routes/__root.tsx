import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { getCategories } from "@/lib/content.functions";
import { NotFoundPage } from "@/routes/-components/NotFoundPage";
import PostHogProvider from "../integrations/posthog/provider";
import appCss from "../styles.css?url";

interface MyRouterContext {
	queryClient: QueryClient;
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var p=window.matchMedia("(prefers-color-scheme:dark)").matches;if(t==="black"){document.documentElement.classList.add("dark","black")}else if(t==="dark"||(!t&&p)){document.documentElement.classList.add("dark")}else{document.documentElement.classList.remove("dark","black")}}catch(e){}})()`;

export const Route = createRootRouteWithContext<MyRouterContext>()({
	loader: async () => ({
		categories: await getCategories(),
	}),
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Samarth",
			},
			{
				name: "description",
				content: "my blog/portfolio/personal website",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
	component: RootLayout,
	notFoundComponent: NotFoundPage,
});

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: theme bootstrapping must run before hydration */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="min-h-screen bg-background font-sans antialiased [overflow-wrap:anywhere]">
				{children}
				<Scripts />
			</body>
		</html>
	);
}

function RootLayout() {
	const { categories } = Route.useLoaderData();

	return (
		<PostHogProvider>
			<ThemeProvider>
				<ScrollRail />
				<div className="flex min-h-screen flex-col">
					<div className="flex-1">
						<div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
							<Header categories={categories} />
							<main className="sm:mx-2">
								<Outlet />
							</main>
						</div>
					</div>
					<div className="mx-auto w-full max-w-3xl px-4 pb-8 sm:px-6 sm:pb-12">
						<Footer />
					</div>
				</div>
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "TanStack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
			</ThemeProvider>
		</PostHogProvider>
	);
}

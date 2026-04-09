import { AppLink } from "@/components/router/AppLink";

export function NotFoundPage() {
	return (
		<div className="flex min-h-[60vh] flex-col items-center justify-center space-y-4">
			<h1 className="font-serif text-4xl font-medium">404</h1>
			<p className="text-muted-foreground">Page not found</p>
			<AppLink
				href="/"
				className="text-primary underline transition-colors hover:text-primary/80"
			>
				Go back home
			</AppLink>
		</div>
	);
}

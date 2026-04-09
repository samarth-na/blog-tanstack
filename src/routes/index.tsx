import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: HomePage,
});

function HomePage() {
	return (
		<div className="max-w-3xl animate-fade-in-down space-y-6">
			<div className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber-500">
				under-construction
			</div>
			<h3 className="font-serif text-2xl leading-[0.95] font-medium tracking-[-0.012em] text-balance text-foreground md:text-4xl">
				Software Architect
			</h3>
			<p className="max-w-2xl text-base leading-[1.55] text-muted-foreground">
				Hello I&apos;m samarth a tech enthusiast. with a keen interest in linux
				and software architecutre.
			</p>
			<p className="max-w-2xl text-base leading-[1.55] text-muted-foreground">
				I am full stack software engineer with experience in frontend using
				react and nextjs backend using typescript, bun and node, CI/CD with
				github actions and gitlabs, databases with sql no sql solutioins and
				system admin with ubuntu and fedora.
			</p>
			<p className="max-w-2xl text-base leading-[1.55] text-muted-foreground">
				I am currently an undergraduate student in India. this is my little
				corner ive carved for my works and thoughts. im currently in{" "}
				<a
					href="https://www.google.com/search?q=indore"
					className="text-primary"
				>
					Indore
				</a>{" "}
				studying to graduate as a software engineer in 2027.
			</p>
			<p className="max-w-2xl text-base leading-[1.55] text-muted-foreground">
				this is a combination of blog, portfolio and personal website. right now
				things are everywhere.
			</p>
		</div>
	);
}

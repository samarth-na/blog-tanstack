import { createFileRoute } from "@tanstack/react-router";
import { getAllCategories } from "@/lib/content.server";

export const Route = createFileRoute("/api/content-types")({
	server: {
		handlers: {
			GET: async () => {
				const categories = await getAllCategories();
				return Response.json(categories);
			},
		},
	},
});

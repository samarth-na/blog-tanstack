import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/components/markdown/MarkdownComponents";

type MarkdownRendererProps = {
	content: string;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
	return (
		<ReactMarkdown components={markdownComponents} remarkPlugins={[remarkGfm]}>
			{content}
		</ReactMarkdown>
	);
}

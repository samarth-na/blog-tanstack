export type FrontmatterValue = string | string[];

export type ParsedFrontmatter = Record<string, FrontmatterValue>;

export function parseFrontmatter(content: string): ParsedFrontmatter {
	const match = content.match(/^---\n([\s\S]*?)\n---\n/);
	if (!match) return {};

	const frontmatter: ParsedFrontmatter = {};
	const lines = match[1].split("\n");

	for (const line of lines) {
		const colonIndex = line.indexOf(":");
		if (colonIndex === -1) continue;

		const key = line.slice(0, colonIndex).trim();
		let value = line.slice(colonIndex + 1).trim();

		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1);
		}

		if (value.startsWith("[") && value.endsWith("]")) {
			frontmatter[key] = value
				.slice(1, -1)
				.split(",")
				.map((item) => item.trim().replace(/^["']|["']$/g, ""))
				.filter(Boolean);
		} else {
			frontmatter[key] = value;
		}
	}

	return frontmatter;
}

export function extractBody(content: string): string {
	return content.replace(/^---[\s\S]*?---\n/, "").trim();
}

export function getStringValue(
	frontmatter: ParsedFrontmatter,
	key: string,
	defaultValue = "",
): string {
	const value = frontmatter[key];
	if (Array.isArray(value)) {
		return value[0] || defaultValue;
	}
	return value || defaultValue;
}

export function getArrayValue(
	frontmatter: ParsedFrontmatter,
	key: string,
	defaultValue: string[] = [],
): string[] {
	const value = frontmatter[key];
	if (Array.isArray(value)) {
		return value;
	}
	return value ? [value] : defaultValue;
}

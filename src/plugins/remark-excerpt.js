import { toString as plainText } from "mdast-util-to-string";

function findMarker(node) {
	if (node.type === "html" && /^<!--\s*more\s*-->$/i.test(node.value.trim())) {
		return node;
	}
	for (const child of node.children ?? []) {
		const marker = findMarker(child);
		if (marker) return marker;
	}
}

export function remarkExcerpt() {
	return (tree, { data }) => {
		const frontmatter = data.astro.frontmatter;
		const marker = findMarker(tree);
		// 使用不可见的分界点，让首页复用 Astro 渲染后的 Markdown。
		if (marker && !frontmatter.description?.trim()) {
			marker.value = '<span data-excerpt-end="true" hidden></span>';
			frontmatter.hasMore = true;
		}
		frontmatter.excerpt = plainText(tree.children.find(node => node.type === "paragraph"));
	};
}

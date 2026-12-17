<script lang="ts">
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import { uiIcons } from "../constants/ui-icons";
import { url } from "@utils/url-utils.ts";
import { onMount, tick } from "svelte";
import type { SearchResult } from "@/global";

let keyword = "";
let open = false;
let trigger: HTMLButtonElement;
let panel: HTMLDivElement;
let input: HTMLInputElement;
let request = 0;
let result: SearchResult[] = [];
let isSearching = false;
let pagefindLoaded = false;
let initialized = false;

const fakeResult: SearchResult[] = [
	{
		url: url("/"),
		meta: {
			title: "This Is a Fake Search Result",
		},
		excerpt:
			"Because the search cannot work in the <mark>dev</mark> environment.",
	},
	{
		url: url("/"),
		meta: {
			title: "If You Want to Test the Search",
		},
		excerpt: "Try running <mark>npm build && npm preview</mark> instead.",
	},
];

async function togglePanel() {
	open = !open;
	if (open) {
		await tick();
		input.focus();
	}
}

function outside(event: Event) {
	if (event.target instanceof Node && !panel.contains(event.target) && !trigger.contains(event.target)) open = false;
}

function escape(event: KeyboardEvent) {
	if (open && event.key === "Escape") {
		open = false;
		trigger.focus();
	}
}

const search = async (keyword: string): Promise<void> => {
	const id = ++request;
	if (!keyword.trim()) {
		result = [];
		isSearching = false;
		return;
	}
	if (!initialized) {
		return;
	}

	isSearching = true;

	try {
		let searchResults: SearchResult[] = [];

		if (import.meta.env.PROD && pagefindLoaded && window.pagefind) {
			const response = await window.pagefind.search(keyword);
			searchResults = await Promise.all(
				response.results.map((item) => item.data()),
			);
		} else if (import.meta.env.DEV) {
			searchResults = fakeResult;
		} else {
			searchResults = [];
			console.error("Pagefind is not available in production environment.");
		}

		if (id === request) result = searchResults;
	} catch (error) {
		if (id !== request) return;
		console.error("Search error:", error);
		result = [];
	} finally {
		if (id === request) isSearching = false;
	}
};

onMount(() => {
	const initializeSearch = () => {
		initialized = true;
		pagefindLoaded =
			typeof window !== "undefined" &&
			!!window.pagefind &&
			typeof window.pagefind.search === "function";
		console.log("Pagefind status on init:", pagefindLoaded);
	};

	if (import.meta.env.DEV) {
		console.log(
			"Pagefind is not available in development mode. Using mock data.",
		);
		initializeSearch();
	} else {
		document.addEventListener("pagefindready", () => {
			console.log("Pagefind ready event received.");
			initializeSearch();
		});
		document.addEventListener("pagefindloaderror", () => {
			console.warn(
				"Pagefind load error event received. Search functionality will be limited.",
			);
			initializeSearch(); // Initialize with pagefindLoaded as false
		});

		// Fallback in case events are not caught or pagefind is already loaded by the time this script runs
		setTimeout(() => {
			if (!initialized) {
				console.log("Fallback: Initializing search after timeout.");
				initializeSearch();
			}
		}, 2000); // Adjust timeout as needed
	}
});

$: if (initialized) search(keyword);
</script>

<svelte:window on:click={outside} on:focusin={outside} on:keydown={escape} />
<button type="button" bind:this={trigger} on:click={togglePanel} aria-label={i18n(I18nKey.search)}
        aria-expanded={open} aria-controls="search-panel" id="search-switch"
        class="nav-action rounded-lg w-11 h-11">
    <Icon ssr={true} icon={uiIcons["search"]} class="text-[1.25rem]" />
</button>

<div id="search-panel" bind:this={panel} class:float-panel-closed={!open} inert={!open}
     class="float-panel search-panel absolute md:w-[26rem] top-20 left-4 md:left-auto right-4 p-2">
    <div class="flex items-center gap-2 h-11 px-3 rounded-xl bg-black/[0.04] dark:bg-white/5">
        <Icon ssr={true} icon={uiIcons["search"]} class="shrink-0 text-xl text-50" />
        <input type="search" bind:this={input} placeholder={i18n(I18nKey.search)} aria-label={i18n(I18nKey.search)}
               bind:value={keyword} class="flex-1 min-w-0 w-full text-base md:text-sm bg-transparent text-90" />
    </div>
    {#if initialized && keyword.trim() && !isSearching && !result.length}
        <p class="text-50 text-sm p-3" role="status">未找到相关文章</p>
    {/if}
    <!-- search results -->
    {#each result as item}
        <a href={item.url} on:click={() => open = false}
           class="transition first-of-type:mt-2 group block
       rounded-xl text-base px-3 py-2 hover:bg-[var(--btn-plain-bg-hover)] active:bg-[var(--btn-plain-bg-active)]">
            <div class="transition text-90 inline-flex font-bold group-hover:text-[var(--primary)]">
                {item.meta.title}<Icon ssr={true} icon={uiIcons["chevron-right"]} class="transition text-[0.75rem] translate-x-1 my-auto text-[var(--primary)]"></Icon>
            </div>
            <div class="transition text-sm text-50">
                {@html item.excerpt}
            </div>
        </a>
    {/each}
</div>

<style>
  input:focus {
    outline: 0;
  }
  .search-panel {
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    overflow-wrap: anywhere;
    border: 1px solid var(--surface-edge);
  }
</style>

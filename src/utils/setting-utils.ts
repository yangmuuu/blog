import {
	AUTO_MODE,
	DARK_MODE,
	DEFAULT_THEME,
} from "@constants/constants.ts";
import { expressiveCodeConfig } from "@/config";
import type { LIGHT_DARK_MODE } from "@/types/config";

export function getDefaultHue(): number {
	const fallback = "250";
	const configCarrier = document.getElementById("config-carrier");
	return Number.parseInt(configCarrier?.dataset.hue || fallback, 10);
}

export function getHue(): number {
	const stored = localStorage.getItem("hue");
	return stored ? Number.parseInt(stored, 10) : getDefaultHue();
}

// 切换主题时跳过逐元素过渡，绘制完成后恢复普通交互动画。
let restoreFrame = 0;
function skipThemeTransitions() {
	const root = document.documentElement;
	root.classList.add("theme-changing");
	cancelAnimationFrame(restoreFrame);
	restoreFrame = requestAnimationFrame(() => {
		restoreFrame = requestAnimationFrame(() => root.classList.remove("theme-changing"));
	});
}

export function setHue(hue: number): void {
	const root = document.documentElement;
	const value = String(hue);
	if (root.style.getPropertyValue("--hue") !== value) {
		skipThemeTransitions();
		root.style.setProperty("--hue", value);
	}
	if (localStorage.getItem("hue") !== value) localStorage.setItem("hue", value);
}

export function applyThemeToDocument(theme: LIGHT_DARK_MODE) {
	const root = document.documentElement;
	const dark = theme === DARK_MODE ||
		(theme === AUTO_MODE && window.matchMedia("(prefers-color-scheme: dark)").matches);
	if (root.classList.contains("dark") !== dark) {
		skipThemeTransitions();
		root.classList.toggle("dark", dark);
	}
	if (root.dataset.theme !== expressiveCodeConfig.theme) {
		root.dataset.theme = expressiveCodeConfig.theme;
	}
}

export function setTheme(theme: LIGHT_DARK_MODE): void {
	localStorage.setItem("theme", theme);
	applyThemeToDocument(theme);
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	return (localStorage.getItem("theme") as LIGHT_DARK_MODE) || DEFAULT_THEME;
}

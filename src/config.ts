import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Phrolova",
	subtitle: "Forever",
	lang: "zh_CN", // 语言代码，例如 'en'、'zh_CN'、'ja' 等
	themeColor: {
		hue: 250, // 主题色的默认色相，范围为 0 到 360。例如红色为 0，蓝绿色为 200，青色为 250，粉色为 345
		fixed: false, // 向访客隐藏主题色选择器
	},
	banner: {
		enable: true,
		src: "assets/images/demo-banner.png", // 路径相对于 /src 目录。若以 '/' 开头，则相对于 /public 目录
		position: "center", // 相当于 object-position，仅支持 'top'、'center' 和 'bottom'，默认为 'center'
		credit: {
			enable: false, // 显示横幅图片的署名文字
			text: "", // 要显示的署名文字
			url: "", // （可选）原作或作者页面的链接
		},
	},
	toc: {
		enable: true, // 在文章右侧显示目录
		depth: 2, // 目录中显示的最大标题层级，范围为 1 到 3
	},
	favicon: [
		// 将此数组留空即可使用默认网站图标
		// {
		//   src: '/favicon/icon.png',    // 网站图标路径，相对于 /public 目录
		//   theme: 'light',              // （可选）取值为 'light' 或 'dark'，仅在浅色和深色模式使用不同的网站图标时设置
		//   sizes: '32x32',              // （可选）网站图标尺寸，仅在提供多种尺寸的网站图标时设置
		// }
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/yangmuuu", // 站内链接无需包含基础路径，系统会自动添加
			external: true, // 显示外部链接图标，并在新标签页中打开链接
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/demo-avatar.png", // 路径相对于 /src 目录。若以 '/' 开头，则相对于 /public 目录
	name: "Phrolova",
	bio: "begin.",
	links: [
		// {
		// 	name: "Twitter",
		// 	icon: "fa6-brands:twitter", // 访问 https://icones.js.org/ 查询图标代码
		// 	// 如果项目尚未包含对应的图标集，请使用以下命令安装
		// 	// `pnpm add @iconify-json/<icon-set-name>`
		// 	url: "https://twitter.com",
		// },
		// {
		// 	name: "Steam",
		// 	icon: "fa6-brands:steam",
		// 	url: "https://store.steampowered.com",
		// },
		// {
		// 	name: "GitHub",
		// 	icon: "fa6-brands:github",
		// 	url: "https://github.com/saicaca/fuwari",
		// },
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// 注意：部分样式（如背景色）已被覆盖，详见 astro.config.mjs 文件。
	// 请选择深色代码主题，因为当前博客主题仅支持深色背景
	theme: "github-dark",
};

import type { Component } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

export interface QuickNavItem {
	href: string;
	aria: string;
	iconClass: string;
	external?: boolean;
}
export interface QuickNavPopupProps extends HTMLAttributes<HTMLElement> {
	/**
	 * id of the main content element, set as href for the scroll-to-top button;
	 * @defaults `'content'`
	 */
	contentId?: string;
	start: QuickNavItem[];
	end: QuickNavItem[];
}

/**
 * quick navigation popup at the bottom center when scrolling pass 20% of the page;
 * contains a scroll-to-top button
 */
declare const QuickNavPopup: Component<QuickNavPopupProps>;
export default QuickNavPopup;

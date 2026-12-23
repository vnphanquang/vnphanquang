<script lang="ts">
	let {
		class: cls,
		start,
		end,
		contentId = 'content',
		...rest
	}: import('./quick-nav-popup.svelte').QuickNavPopupProps = $props();
</script>

<div
	class={[
		'z-overlay mobile:inset-x-0 tablet:inset-s-1/2 tablet:-translate-x-1/2 fixed inset-be-0 overflow-visible',
		cls,
	]}
	{...rest}
>
	<nav
		class="bg-stroke-50 text-fill-50 tablet:border-fill-50 tablet:border-onehalf mobile:justify-evenly flex items-center px-2"
		lang="en"
		aria-label="Quick Navigation"
	>
		<ul class="contents">
			{#each start as item, i (item.href)}
				<li class={[i === start.length - 1 && contentId && 'pr-8']}>
					{@render inlink(item)}
				</li>
			{/each}
			{#if contentId}
				<li class="absolute inset-s-1/2 inset-bs-0 -translate-1/2">
					<a
						class="c-link-lazy bg-stroke-50 relative flex flex-col items-center justify-end gap-2 rounded-full p-2"
						href="#{contentId}"
					>
						<span
							class="bg-fill-50 -z-px absolute -inset-s-1 -inset-e-1 inset-bs-1/2 inset-be-0 h-[calc(50%+0.25rem)] rounded-b-full"
						></span>
						<i class="i i-[ph--caret-up] h-6 w-6"></i>
						<span class="sr-only">Scroll to top</span>
					</a>
				</li>
			{/if}
			{#each end as item, i (item.href)}
				<li class={[i === 0 && contentId && 'pl-8']}>
					{@render inlink(item)}
				</li>
			{/each}
		</ul>
	</nav>
</div>

{#snippet inlink({
	href,
	aria,
	iconClass,
	external,
}: import('./quick-nav-popup.svelte').QuickNavItem)}
	<a
		class="c-link-lazy flex flex-col items-center justify-end gap-2 p-2"
		{href}
		{...external && { target: '_blank', rel: 'noreferrer noopener' }}
	>
		<i class={['i h-6 w-6', iconClass]}></i>
		<span class="sr-only">{aria}</span>
	</a>
{/snippet}

<style>
	@import '@vnphanquang/gach/styles/custom-medias';

	nav {
		transition-timing-function: var(--default-transition-timing-function);
		transition-duration: 250ms;
		transition-property: clip-path;

		@media (--tablet) {
			clip-path: circle(1.25rem at 50% 1.25px);

			&:hover {
				clip-path: circle(10rem at 50% 0);
				transition-duration: 150ms;
			}
		}

		@supports (animation-timeline: scroll()) {
			translate: 0 1.5rem;

			visibility: hidden;
			opacity: 0;

			animation: reveal-quick-nav linear both;
			animation-timeline: scroll(root block);
			animation-range: 20% 25%;
		}
	}

	@keyframes reveal-quick-nav {
		0% {
			translate: 0 1.5rem;
			visibility: hidden;
			opacity: 0;
		}

		100% {
			translate: 0 0;
			visibility: visible;
			opacity: 1;
		}
	}
</style>

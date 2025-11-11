<script>
	import '$lib/styles/main.scss';
	import { base } from '$app/paths';
	import { page } from '$app/stores';

	let { children } = $props();

	let isHome = $derived($page.url.pathname === `${base}/` || $page.url.pathname === base);
	let currentPath = $derived($page.url.pathname);
</script>

<div class="layout" class:home={isHome}>
	{#if isHome}
		<!-- Home page: main above nav -->
		<main class="home">
			{@render children()}
		</main>
		<nav class="home">
			<a class="nav home-link" href="{base}/">
				<span class="arrow">←</span><span class="slash">/</span>home
			</a>

			<div class="nav-links">
				<a class="nav" href="{base}/about" class:active={currentPath === `${base}/about`}>
					<span class="arrow">→</span><span class="slash">/</span>about
				</a>
				<a class="nav" href="{base}/projects" class:active={currentPath === `${base}/projects`}>
					<span class="arrow">→</span><span class="slash">/</span>projects
				</a>
				<a class="nav" href="{base}/blog" class:active={currentPath === `${base}/blog`}>
					<span class="arrow">→</span><span class="slash">/</span>blog
				</a>
				<a class="nav" href="{base}/pics" class:active={currentPath === `${base}/pics`}>
					<span class="arrow">→</span><span class="slash">/</span>pics
				</a>
				<a class="nav" href="{base}/contact" class:active={currentPath === `${base}/contact`}>
					<span class="arrow">→</span><span class="slash">/</span>contact
				</a>
			</div>
		</nav>
	{:else}
		<!-- Other pages: nav above main -->
		<nav>
			<a class="nav home-link" href="{base}/">
				<span class="arrow">←</span><span class="slash">/</span>home
			</a>

			<div class="nav-links">
				<a class="nav" href="{base}/about" class:active={currentPath === `${base}/about`}>
					<span class="arrow">→</span><span class="slash">/</span>about
				</a>
				<a class="nav" href="{base}/projects" class:active={currentPath === `${base}/projects`}>
					<span class="arrow">→</span><span class="slash">/</span>projects
				</a>
				<a class="nav" href="{base}/blog" class:active={currentPath === `${base}/blog`}>
					<span class="arrow">→</span><span class="slash">/</span>blog
				</a>
				<a class="nav" href="{base}/pics" class:active={currentPath === `${base}/pics`}>
					<span class="arrow">→</span><span class="slash">/</span>pics
				</a>
				<a class="nav" href="{base}/contact" class:active={currentPath === `${base}/contact`}>
					<span class="arrow">→</span><span class="slash">/</span>contact
				</a>
			</div>
		</nav>
		<main>
			{@render children()}
		</main>
	{/if}
</div>

<style lang="scss">
	/* ...existing styles... */
</style>

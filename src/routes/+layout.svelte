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
	@use '$lib/styles/variables' as var;

	.layout {
		min-height: 100vh;
		width: 100%;

		&.home {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 2rem; // Add equal padding on all sides
		}
	}

	main {
		width: 100%;
		padding: 2rem;
		max-width: 1200px;
		margin: 0 auto; // Center the main content

		&.home {
			padding: 0; // Remove padding since .layout.home handles it
			max-width: 800px; // Match your home-content max-width
		}
	}

	nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem 2rem;
		background: rgba(255, 255, 255, 0.02);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);

		&.home {
			background: transparent;
			border-bottom: none;
			padding: 0;
			max-width: 800px; // Match your home-content max-width
			margin: 0 auto;
			margin-top: 2rem;

			.home-link {
				display: none;
			}

			.nav-links {
				flex-direction: row;
				align-items: center;
				gap: 2rem;
				justify-content: center;
				width: 100%;
			}

			a.nav {
				font-size: 1.75rem;
			}
		}
	}
	.nav-links {
		display: flex;
		gap: 2rem;
	}

	a.nav {
		color: var.$color-primary-dark;
		text-decoration: none;
		transition: color 0.2s ease;

		position: relative;
		font-size: 1.5rem;
		font-family: 'Space Mono', monospace;
		display: inline-flex;
		align-items: center;
		white-space: nowrap;
		padding-left: 0;
		opacity: 0.7;
		transition:
			opacity 0.3s ease,
			color 0.3s ease;

		.arrow,
		.slash {
			display: inline-block;
			width: 1ch;
			text-align: center;
			flex-shrink: 0;
			transition:
				transform 0.3s ease,
				opacity 0.3s ease,
				color 0.3s ease;
			transform-origin: center;
		}

		.arrow {
			position: absolute;
			left: 0;
			opacity: 0;
			transform: rotate(-90deg) scale(0.5);
		}

		.slash {
			opacity: 1;
			transform: rotate(0deg) scale(1);
		}

		&:hover {
			opacity: 1;

			.arrow {
				opacity: 1;
				transform: rotate(0deg) scale(1);
			}

			.slash {
				opacity: 0;
				transform: rotate(90deg) scale(0.5);
			}
		}

		&.active {
			opacity: 1;
			font-weight: 600;
			pointer-events: none;
			cursor: default;

			.slash {
				color: var.$color-primary;
			}
		}
	}

	nav.home a.nav {
		opacity: 1;
	}

	/* ==========================================================================
   Media Queries
   ========================================================================== */

	@media (max-width: 600px) {
		.layout {
			&.home {
				align-items: flex-start; // Left-align everything
				justify-content: flex-start; // Stack from top instead of centering
				padding: 1rem; // Reduce padding on mobile
			}
		}

		main {
			padding: 1rem;

			&.home {
				padding: 0; // Remove all padding
				width: 100%; // Ensure full width
			}
		}

		nav {
			padding: 1rem;
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
			width: 100%;

			&.home {
				padding: 0; // Remove all padding
				margin-top: 2rem; // Add space between main and nav
				gap: 1rem;
				align-items: flex-start;
				width: 100%;

				.nav-links {
					flex-direction: column;
					align-items: flex-start;
					gap: 1rem;
					justify-content: flex-start;
					width: 100%;
				}

				a.nav {
					font-size: 1.5rem;
				}
			}
		}

		.nav-links {
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
			width: 100%;
		}

		a.nav {
			font-size: 1.25rem;
			width: 100%;
		}

		.home-link {
			margin-bottom: 0.5rem;
			width: 100%;
		}
	}
</style>

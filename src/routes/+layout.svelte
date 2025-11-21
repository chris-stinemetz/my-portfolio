<script>
	import '$lib/styles/main.scss';
	import { base } from '$app/paths';
	import { page } from '$app/stores';

	let { children } = $props();

	let isHome = $derived($page.url.pathname === `${base}/` || $page.url.pathname === base);
	let currentPath = $derived($page.url.pathname);
	let mobileMenuOpen = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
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
				<!-- <a class="nav" href="{base}/blog" class:active={currentPath === `${base}/blog`}>
					<span class="arrow">→</span><span class="slash">/</span>blog
				</a>
				<a class="nav" href="{base}/pics" class:active={currentPath === `${base}/pics`}>
					<span class="arrow">→</span><span class="slash">/</span>pics
				</a> -->
				<a class="nav" href="{base}/contact" class:active={currentPath === `${base}/contact`}>
					<span class="arrow">→</span><span class="slash">/</span>contact
				</a>
			</div>
		</nav>
	{:else}
		<!-- Other pages: nav above main with hamburger menu on mobile -->
		<nav>
			<a class="nav home-link" href="{base}/" onclick={closeMobileMenu}>
				<span class="arrow">←</span><span class="slash">/</span>home
			</a>

			<!-- Hamburger button (only visible on mobile) -->
			<button
				class="hamburger"
				class:open={mobileMenuOpen}
				onclick={toggleMobileMenu}
				aria-label="Toggle menu"
			>
				<span></span>
				<span></span>
				<span></span>
			</button>

			<div class="nav-links" class:mobile-open={mobileMenuOpen}>
				<a
					class="nav"
					href="{base}/about"
					class:active={currentPath === `${base}/about`}
					onclick={closeMobileMenu}
				>
					<span class="arrow">→</span><span class="slash">/</span>about
				</a>
				<a
					class="nav"
					href="{base}/projects"
					class:active={currentPath === `${base}/projects`}
					onclick={closeMobileMenu}
				>
					<span class="arrow">→</span><span class="slash">/</span>projects
				</a>
				<!-- <a
					class="nav"
					href="{base}/blog"
					class:active={currentPath === `${base}/blog`}
					onclick={closeMobileMenu}
				>
					<span class="arrow">→</span><span class="slash">/</span>blog
				</a>
				<a
					class="nav"
					href="{base}/pics"
					class:active={currentPath === `${base}/pics`}
					onclick={closeMobileMenu}
				>
					<span class="arrow">→</span><span class="slash">/</span>pics
				</a> -->
				<a
					class="nav"
					href="{base}/contact"
					class:active={currentPath === `${base}/contact`}
					onclick={closeMobileMenu}
				>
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
			padding: 2rem;
		}
	}

	main {
		width: 100%;
		padding: 2rem;
		max-width: 1200px;
		margin: 0 auto;

		&.home {
			padding: 0;
			max-width: 800px;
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
			max-width: 800px;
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

	/* Hamburger Menu Button */
	.hamburger {
		display: none;
		flex-direction: column;
		justify-content: space-around;
		width: 2rem;
		height: 2rem;
		background: transparent;
		border: none;
		cursor: pointer;
		padding: 0;
		z-index: 1001;

		span {
			width: 2rem;
			height: 0.2rem;
			background: var.$color-primary;
			border-radius: 10px;
			transition: all 0.3s ease;
			transform-origin: center;
		}

		&.open {
			span:nth-child(1) {
				transform: rotate(45deg) translateY(0.6rem);
			}

			span:nth-child(2) {
				opacity: 0;
			}

			span:nth-child(3) {
				transform: rotate(-45deg) translateY(-0.6rem);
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
				align-items: flex-start;
				justify-content: flex-start;
				padding: 1rem;
			}
		}

		main {
			padding: 1rem;
			padding-top: 4rem; /* Add padding for fixed nav */

			&.home {
				padding: 0;
				padding-top: 0; /* Remove padding on home page */
				width: 100%;
			}
		}

		nav {
			padding: 1rem;
			position: fixed; /* Changed from relative to fixed */
			top: 0;
			left: 0;
			right: 0;
			z-index: 10000; /* Ensure nav is above everything */
			background: var.$color-bg-dark; /* Use variable instead of hard-coded */
			backdrop-filter: blur(10px); /* Add blur for better visibility */

			/* Show hamburger on non-home pages */
			&:not(.home) {
				.hamburger {
					display: flex;
					position: relative;
					z-index: 10001; /* Hamburger above nav */
				}

				.nav-links {
					position: fixed;
					top: 0;
					right: -100%;
					height: 100vh;
					width: 70%;
					max-width: 300px;
					background: var.$color-bg-dark; /* Use variable instead of hard-coded */
					border-left: 1px solid rgba(255, 255, 255, 0.1);
					flex-direction: column;
					align-items: flex-start;
					gap: 2rem;
					padding: 5rem 2rem 2rem;
					transition: right 0.3s ease;
					z-index: 10000; /* Match nav z-index */
					box-shadow: -4px 0 20px rgba(0, 0, 0, 0.5);

					&.mobile-open {
						right: 0;
					}
				}

				a.nav {
					font-size: 1.5rem;
					width: 100%;
				}
			}

			/* Home page nav stays the same */
			&.home {
				position: static; /* Keep home nav in flow */
				padding: 0;
				margin-top: 2rem;
				gap: 1rem;
				align-items: flex-start;
				width: 100%;
				background: transparent;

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

		.home-link {
			margin-bottom: 0;
		}
	}
</style>

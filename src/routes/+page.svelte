<script lang="ts">
	import logoAnimation from '$lib/assets/logo/pfpin.json';
	import { onMount, onDestroy } from 'svelte';
	import type { AnimationItem } from 'lottie-web';

	let lottie: any;
	let lottieContainer: HTMLDivElement;
	let animation: AnimationItem | undefined;

	onMount(async () => {
		lottie = await import('lottie-web/build/player/lottie_light.min.js');
		console.log('Lottie loaded:', lottie);

		if (lottieContainer) {
			console.log('Container found:', lottieContainer);

			animation = lottie.loadAnimation({
				name: 'logo',
				container: lottieContainer,
				renderer: 'svg',
				loop: false,
				autoplay: true,
				animationData: logoAnimation
			});

			console.log('Animation created:', animation);

			// Add the 'logo' class when animation completes
			if (animation) {
				animation.addEventListener('complete', () => {
					console.log('Animation complete! Adding logo class');
					console.log('Container before:', lottieContainer.className);
					lottieContainer.classList.add('logo');
					console.log('Container after:', lottieContainer.className);
				});
			}
		}
	});

	onDestroy(() => {
		if (animation) {
			animation.destroy();
		}
	});
</script>

<div class="grid-layout">
	<section class="home-content">
		<div class="terminal__header">
			<h1 class="main-content">
				<span class="highlight-text">chris-stinemetz</span><span class="accent-text">.dev</span>
			</h1>

			<div class="logo-start" bind:this={lottieContainer}></div>
		</div>

		<p class="terminal__intro">
			<span class="name-highlight">chris stinemetz</span>
			<span class="divider">//</span>
			<span class="role">software engineer</span>
			<br />
			<span class="description">building scalable data infrastructure & cloud-native solutions</span
			>
		</p>

		<div class="tech-categories">
			<div class="tech-category">
				<span class="category-label">orchestration:</span>
				<span class="tech-stack">
					<span class="tech-item">Kubernetes</span>
					<span class="bullet">•</span>
					<span class="tech-item">ArgoCD</span>
					<span class="bullet">•</span>
					<span class="tech-item">Helm</span>
				</span>
			</div>
			<div class="tech-category">
				<span class="category-label">infrastructure:</span>
				<span class="tech-stack">
					<span class="tech-item">Azure</span>
					<span class="bullet">•</span>
					<span class="tech-item">Terraform</span>
					<span class="bullet">•</span>
					<span class="tech-item">Crossplane</span>
					<!-- <span class="bullet">•</span>
					<span class="tech-item">GitOps</span> -->
				</span>
			</div>
			<div class="tech-category">
				<span class="category-label">data & monitoring:</span>
				<span class="tech-stack">
					<span class="tech-item">Elasticsearch</span>
					<span class="bullet">•</span>
					<span class="tech-item">Airflow</span>
					<span class="bullet">•</span>
					<span class="tech-item">Python</span>
				</span>
			</div>
		</div>
	</section>
</div>

<style lang="scss">
	@use '$lib/styles/variables' as var;

	/* ==========================================================================
       Layout & Grid
       ========================================================================== */

	.grid-layout {
		position: relative;
		display: flex;
		justify-content: center;
		width: 100%;

		&::before {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: radial-gradient(circle at center, var.$color-primary 0%, transparent 50%);
			opacity: 0.03;
			animation: pulse 8s ease-in-out infinite;
			pointer-events: none;
		}
	}

	/* ==========================================================================
       Header Section
       ========================================================================== */

	.terminal__header {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		margin-bottom: 2rem;
	}

	.main-content {
		font-family: 'Space Mono', monospace;
		font-weight: 600;
		font-size: 3.5rem;
		line-height: 1.2;
		font-variant-ligatures: no-common-ligatures;
		letter-spacing: -0.02em;
		margin: 0;

		.highlight-text {
			color: var.$color-primary-dark;
			text-shadow: 0 0 30px var.$color-accent;
		}

		.accent-text {
			color: var.$color-primary-dark;
			position: relative;

			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 0;
				width: 100%;
				height: 3px;
				background: linear-gradient(90deg, var.$color-accent, var.$color-accent-light);
				animation: slideIn 1s ease-out;
			}
		}
	}

	.logo-start,
	.logo-start:global(.logo) {
		width: 3.75rem;
		height: 3.75rem;
	}

	.logo-start:global(.logo) {
		border-radius: 50%;
		transition: transform 1.5s ease;

		&:hover {
			cursor: pointer;
			transform: rotate(360deg);
		}
	}

	/* ==========================================================================
       Intro Section
       ========================================================================== */

	.terminal__intro {
		font-size: 1.25rem;
		font-weight: 300;
		color: var.$color-text;
		margin: 0;
		line-height: 1.8;

		.name-highlight {
			font-weight: 700;
			font-size: 1.5rem;
			text-shadow: none; // Remove competing shadow
			color: var.$color-secondary; // Use earthy brown instead of light orange
		}

		.divider {
			color: var.$color-primary-dark;
			margin: 0 0.5rem;
			font-weight: 700;
			font-size: 1.3rem;
		}

		.role {
			color: var.$color-secondary; // Use earthy brown instead of light orange
			font-weight: 600;
			font-style: italic;
			font-size: 1.2rem;
			text-shadow: none; // Remove competing shadow
		}

		.description {
			display: block;
			margin-top: 0.75rem;
			color: var.$color-text; // Use standard text color instead of light
			font-size: 1rem;
			font-weight: 800;
		}
	}

	/* ==========================================================================
       Tech Categories
       ========================================================================== */

	.tech-categories {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-top: 1.5rem;
		font-family: 'Space Mono', monospace;
	}

	.tech-category {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;

		.category-label {
			color: var.$color-primary-dark;
			font-weight: 700;
			font-size: 1.25rem;
			text-transform: lowercase;
			letter-spacing: 0.05em;
			min-width: 160px; /* Increased from 140px for better alignment */
			flex-shrink: 0;
		}

		.tech-stack {
			display: flex;
			flex-wrap: wrap;
			gap: 0.5rem;
			align-items: center;
		}

		.tech-item {
			color: var.$color-text-dark;
			background: var.$color-primary-light;
			padding: 0.3rem 0.65rem;
			border-radius: 4px;
			border: 1px solid var.$color-primary;
			font-size: 1.25rem;
			font-weight: 500;
			transition: all 0.3s ease;
			position: relative;
			overflow: hidden;

			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: -100%;
				width: 100%;
				height: 100%;
				background: linear-gradient(90deg, transparent, var.$color-accent, transparent);
				opacity: 0.3;
				transition: left 0.5s ease;
			}

			&:hover {
				background: var.$color-accent;
				color: var.$color-text-light;
				border-color: var.$color-accent-light;
				transform: translateY(-2px);
				box-shadow: 0 4px 12px var.$color-accent;

				&::before {
					left: 100%;
				}
			}
		}

		.bullet {
			color: var.$color-accent;
			font-weight: bold;
			font-size: 0.85rem;
		}
	}

	/* ==========================================================================
       Animations
       ========================================================================== */

	@keyframes pulse {
		0%,
		100% {
			transform: scale(1);
			opacity: 0.03;
		}
		50% {
			transform: scale(1.1);
			opacity: 0.05;
		}
	}

	@keyframes slideIn {
		from {
			transform: scaleX(0);
			transform-origin: left;
		}
		to {
			transform: scaleX(1);
			transform-origin: left;
		}
	}

	/* ==========================================================================
   Media Queries
   ========================================================================== */
	@media (max-width: 600px) {
		.grid-layout {
			padding: 0; // Remove padding
			justify-content: flex-start; // Align content to the left instead of center

			&::before {
				display: none; // Remove background effect on mobile for better performance
			}
		}

		.home-content {
			max-width: 100%;
			overflow-x: hidden;
		}

		.logo-start,
		.logo-start:global(.logo) {
			display: none;
		}

		.main-content {
			font-size: 2rem;
			word-break: break-word;
		}

		.terminal__header {
			flex-direction: column;
			gap: 0.5rem;
			align-items: flex-start;
			margin-bottom: 1.5rem;
		}

		.terminal__intro {
			font-size: 1rem;
			line-height: 1.6;

			.name-highlight {
				font-size: 1.2rem;
				display: block;
				margin-bottom: 0;
				padding-bottom: 0.25rem;
				border-bottom: 1px solid rgba(56, 89, 74, 0.3); // Subtle line with transparency
				width: fit-content; // Only underline the text, not full width
			}

			.divider {
				display: none; // Hide the divider on mobile
			}

			.role {
				font-size: 1rem;
				display: block; // Stack on its own line
				margin-top: 0.5rem; // Space after the line
			}

			.description {
				font-size: 0.9rem;
				margin-top: 0.5rem;
			}
		}
		.tech-categories {
			display: none;
			// gap: 1rem;
			// margin-top: 1.5rem;
		}

		.tech-category {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;

			.category-label {
				min-width: auto;
				font-size: 0.9rem;
			}

			.tech-stack {
				width: 100%;
			}

			.tech-item {
				font-size: 0.85rem;
				padding: 0.4rem 0.6rem;
			}

			.bullet {
				font-size: 0.7rem;
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			animation-delay: 0ms !important;
			animation-duration: 0ms !important;
			transition-duration: 0ms !important;
		}

		.logo-start:global(.logo):hover {
			transform: none;
		}
	}
</style>

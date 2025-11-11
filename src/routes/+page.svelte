<script>
	import { base } from '$app/paths';
</script>

<div class="grid-layout">
	<section class="home-content">
		<div class="terminal__header">
			<h1 class="main-content">
				<span class="highlight-text">Stiner</span><span class="accent-text">Dev</span>
			</h1>

			<div class="svg">
				<img src="{base}/images/logo-custom.svg" alt="logo" class="terminal__logo" />
			</div>
		</div>

		<p class="terminal__intro">
			<span class="name-highlight">chris stinemetz</span>
			<span class="divider">//</span>
			<span class="role">software engineer</span>
			<br />
			<span class="description">building scalable data infrastructure & cloud-native solutions</span
			>
			<span class="tech-stack">
				<span class="tech-item">kubernetes</span>
				<span class="bullet">•</span>
				<span class="tech-item">airflow</span>
				<span class="bullet">•</span>
				<span class="tech-item">etl</span>
				<span class="bullet">•</span>
				<span class="tech-item">devops</span>
			</span>
		</p>
	</section>
</div>

<style lang="scss">
	@use '$lib/styles/variables' as var;

	.grid-layout {
		position: relative;

		// Add subtle animated background gradient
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

	.home-content {
		position: relative;
		z-index: 1;
	}

	.svg {
		width: 3.75rem;
		height: 3.75rem;
		border-radius: 50%;
		transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
		filter: drop-shadow(0 0 10px var.$color-accent);

		img {
			width: 100%;
			height: 100%;
		}

		&:hover {
			cursor: pointer;
			transform: rotate(360deg) scale(1.1);
			filter: drop-shadow(0 0 20px var.$color-accent-light);
		}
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
			color: var.$color-accent-text;
			text-shadow: 0 0 30px var.$color-accent;
			animation: glow 3s ease-in-out infinite;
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

	@keyframes glow {
		0%,
		100% {
			text-shadow: 0 0 20px var.$color-accent;
		}
		50% {
			text-shadow:
				0 0 40px var.$color-accent-light,
				0 0 60px var.$color-accent;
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

	.terminal__header {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		margin-bottom: 2rem;
	}
	.terminal__intro {
		font-size: 1.25rem;
		font-weight: 300;
		color: var.$color-text;
		margin: 0;
		line-height: 1.8;

		.name-highlight {
			font-weight: 700;
			font-size: 1.5rem;
			color: var.$color-accent-text;
			text-shadow: 0 0 20px var.$color-accent;
			// Remove gradient that was making it hard to read
		}

		.divider {
			color: var.$color-accent-light;
			margin: 0 0.5rem;
			font-weight: 700;
			font-size: 1.3rem;
		}

		.role {
			color: var.$color-accent-text-light;
			font-weight: 600;
			font-style: italic;
			font-size: 1.2rem;
		}

		.description {
			display: block;
			margin-top: 0.75rem;
			color: var.$color-text-light;
			font-size: 1.15rem;
			font-weight: 400;
		}

		.tech-stack {
			display: flex;
			flex-wrap: wrap;
			gap: 0.75rem;
			margin-top: 1rem;
			font-size: 1rem;
			font-weight: 600;
			font-family: 'Space Mono', monospace;
			letter-spacing: 0.05em;
		}

		.tech-item {
			color: var.$color-accent-text-dark;
			background: var.$color-primary-light;
			padding: 0.35rem 0.75rem;
			border-radius: 6px;
			border: 1px solid var.$color-primary;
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
		}
	}

	@media (max-width: 600px) {
		.svg {
			display: none;
		}

		.main-content {
			font-size: 2.5rem;
		}

		.terminal__header {
			flex-direction: column;
			gap: 0.5rem;
			align-items: flex-start;
			margin-bottom: 1.5rem;
		}

		.terminal__intro {
			font-size: 1rem;

			.name-highlight {
				font-size: 1.2rem;
			}

			.description {
				font-size: 1rem;
			}

			.tech-stack {
				margin-top: 0.75rem;
				gap: 0.5rem;
			}

			.tech-item {
				font-size: 0.9rem;
				padding: 0.25rem 0.5rem;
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

		.svg {
			&:hover {
				transform: none;
			}
		}
	}
</style>

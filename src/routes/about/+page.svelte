<script>
	import { fade } from 'svelte/transition';
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>About | Chris Stinemetz</title>
	<meta
		name="description"
		content="DevOps Engineer specializing in Kubernetes, cloud infrastructure, and automation"
	/>
</svelte:head>

<div class="about-container" in:fade={{ duration: 300 }}>
	<header class="about-header">
		<h1>About Me</h1>
		<p class="subtitle">
			DevOps Engineer <span class="divider">//</span> Cloud Infrastructure
			<span class="divider">//</span> Automation Enthusiast
		</p>
	</header>

	<section class="content">
		<div class="section-block intro">
			<h2><span class="section-number">01.</span> The Journey</h2>
			<p>
				My path into software engineering started with a simple goal: <span class="highlight"
					>work smarter, not harder</span
				>. What began as writing Perl scripts to automate tedious tasks ignited a passion that would
				reshape my career. Those early automation wins fueled an insatiable curiosity about
				technology—SQL, Linux system administration, web development with HTML, CSS, PHP, and
				JavaScript.
			</p>
			<p>
				After years of self-study and hands-on learning, I made the commitment to formalize my
				knowledge, earning my <strong
					>Bachelor of Science in Computer Science from Regis University</strong
				>
				in Colorado—all while balancing marriage, two young children, and a full-time job. It wasn't
				easy, but it proved that dedication and passion can overcome any obstacle.
			</p>
		</div>

		<div class="section-block passion">
			<h2><span class="section-number">02.</span> What Drives Me</h2>
			<p>
				<strong>Automation.</strong> It's the thread that connects everything I do. My introduction to
				Kubernetes in 2018 was a revelation. With a solid foundation in Docker and containers, watching
				Kubernetes orchestrate complex systems felt like watching magic become engineering. The DevOps
				ecosystem—from CI with Jenkins to CD with ArgoCD—fascinates me because it transforms deployment
				chaos into elegant, repeatable processes.
			</p>
			<div class="highlight-box">
				<p>
					<strong>Recent Win:</strong> I designed and deployed an
					<span class="tech-highlight">ArgoCD hub-and-spoke architecture</span>
					that abstracts administrative complexity from application teams while maintaining centralized
					control. The solution scales elegantly, making team onboarding seamless.
				</p>
			</div>
		</div>

		<div class="section-block current">
			<h2><span class="section-number">03.</span> Current Focus</h2>
			<div class="focus-grid">
				<div class="focus-item">
					<div class="focus-icon">🚀</div>
					<h3>SvelteKit</h3>
					<p>
						Building this portfolio site while deepening my understanding of modern web frameworks.
						My HTML, CSS, and JavaScript foundation makes the learning curve enjoyable.
					</p>
				</div>
				<div class="focus-item">
					<div class="focus-icon">☁️</div>
					<h3>Crossplane</h3>
					<p>
						Evolving from consumer to creator—learning to build Custom Resource Definitions (CRDs)
						and compositions to extend infrastructure-as-code capabilities.
					</p>
				</div>
			</div>
		</div>

		<div class="section-block beyond-code">
			<h2><span class="section-number">04.</span> Beyond the Code</h2>
			<div class="faith-section">
				<p>
					<strong>Faith first.</strong> I put my trust in Jesus Christ as my personal savior, who gives
					me strength and courage to pursue my endeavors in technology and life.
				</p>
			</div>
			<p>
				I'm an avid reader, constantly absorbing the latest in technology and industry advancements.
				My <span class="tech-highlight">home lab</span>—a self-hosted Kubernetes cluster—serves as
				both playground and proving ground for new technologies. I'm also a
				<span class="tech-highlight">Ubiquiti networking enthusiast</span>, managing my own UniFi
				home network (because why wouldn't you run enterprise-grade networking at home?).
			</p>
			<div class="location-badge">
				<span class="location-icon">📍</span>
				<span
					>Based in <strong>Jacksonville, Florida</strong> (previously Kansas City for nearly 20 years)</span
				>
			</div>
		</div>

		<div class="section-block looking-for">
			<h2><span class="section-number">05.</span> What I'm Looking For</h2>
			<p class="intro-text">
				<strong>The challenge</strong> is what appeals to me most. I thrive in environments with:
			</p>
			<ul class="checklist">
				<li>Strong technical initiatives and clear vision</li>
				<li>Talented teams that value collaboration and knowledge sharing</li>
				<li>Opportunities for both full-time and contract engagements</li>
				<li>
					Company culture that values innovation—whether that's the agility of a startup or the
					resources and established reputation of a larger organization
				</li>
			</ul>
			<p class="closing-text">
				If you're building something interesting and need someone who can architect scalable cloud
				infrastructure, automate the complex, and contribute to a high-performing team, let's talk.
			</p>
		</div>
	</section>

	<div class="cta">
		<a href="{base}/contact" class="button-primary"><span>Get In Touch</span></a>
		<a href="{base}/projects" class="button-secondary">View My Work</a>
	</div>
</div>

<style lang="scss">
	@use '$lib/styles/variables' as var;

	.about-container {
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem 1.5rem;
		color: var.$color-text;
	}

	/* Header */
	.about-header {
		text-align: center;
		margin-bottom: 4rem;
		padding-bottom: 2rem;
		border-bottom: 2px solid var.$color-primary;
		position: relative;

		&::after {
			content: '';
			position: absolute;
			bottom: -2px;
			left: 50%;
			transform: translateX(-50%);
			width: 100px;
			height: 2px;
			background: var.$color-accent;
		}
	}

	.about-header h1 {
		font-size: 3rem;
		margin-bottom: 1rem;
		color: var.$color-primary;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.subtitle {
		font-size: 1.125rem;
		color: var.$color-text-muted;
		font-weight: 400;

		.divider {
			color: var.$color-accent;
			margin: 0 0.5rem;
			font-weight: 700;
		}
	}

	/* Content Sections */
	.content {
		display: flex;
		flex-direction: column;
		gap: 3.5rem;
	}

	.section-block {
		position: relative;
		padding-left: 2rem;

		&::before {
			content: '';
			position: absolute;
			left: 0;
			top: 0;
			width: 3px;
			height: 100%;
			background: linear-gradient(180deg, var.$color-primary, var.$color-accent);
			opacity: 0.5;
		}
	}

	.section-block h2 {
		font-size: 1.875rem;
		margin-bottom: 1.5rem;
		color: var.$color-text-light;
		font-weight: 700;
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.section-number {
		color: var.$color-accent;
		font-size: 1.5rem;
		font-weight: 700;
		font-family: var.$font-stack;
	}

	.section-block p {
		line-height: 1.8;
		margin-bottom: 1.25rem;
		color: var.$color-text;
		font-size: 1.05rem;
	}

	.highlight {
		color: var.$color-secondary;
		font-weight: 600;
	}

	.tech-highlight {
		color: var.$color-accent;
		font-weight: 600;
	}

	/* Highlight Box */
	.highlight-box {
		background: var.$color-bg-dark;
		border-left: 4px solid var.$color-accent;
		padding: 1.5rem;
		margin: 1.5rem 0;
		border-radius: 4px;

		p {
			margin-bottom: 0;
			color: var.$color-text-light;
		}
	}

	/* Focus Grid */
	.focus-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1.5rem;
		margin-top: 1.5rem;
	}

	.focus-item {
		background: var.$color-bg-dark;
		padding: 1.75rem;
		border-radius: 8px;
		border: 1px solid var.$color-primary;
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 4px;
			background: linear-gradient(90deg, var.$color-primary, var.$color-accent);
			transform: scaleX(0);
			transform-origin: left;
			transition: transform 0.3s ease;
		}

		&:hover {
			border-color: var.$color-accent;
			transform: translateY(-4px);
			box-shadow: 0 8px 24px rgba(255, 150, 60, 0.2);

			&::before {
				transform: scaleX(1);
			}
		}
	}

	.focus-icon {
		font-size: 2rem;
		margin-bottom: 1rem;
	}

	.focus-item h3 {
		font-size: 1.375rem;
		margin-bottom: 0.875rem;
		color: var.$color-secondary;
		font-weight: 600;
	}

	.focus-item p {
		margin-bottom: 0;
		font-size: 0.975rem;
		color: var.$color-text-muted;
	}

	/* Faith Section */
	.faith-section {
		background: linear-gradient(135deg, var.$color-primary 0%, var.$color-secondary 100%);
		padding: 1.5rem;
		border-radius: 8px;
		margin-bottom: 1.5rem;

		p {
			margin-bottom: 0;
			color: var.$color-text-dark;
			font-size: 1.05rem;
		}
	}

	/* Location Badge */
	.location-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		background: var.$color-bg-dark;
		padding: 1rem 1.5rem;
		border-radius: 8px;
		margin-top: 1.5rem;
		border: 1px solid var.$color-primary;
		font-size: 1.05rem;
		color: var.$color-text;

		.location-icon {
			font-size: 1.25rem;
		}

		strong {
			color: var.$color-accent;
		}
	}

	/* Checklist */
	.checklist {
		list-style: none;
		padding-left: 0;
		margin: 1.5rem 0;
	}

	.checklist li {
		padding: 0.875rem 0 0.875rem 2.5rem;
		position: relative;
		line-height: 1.7;
		color: var.$color-text;
		font-size: 1.05rem;
		transition: transform 0.2s ease;

		&::before {
			content: '→';
			position: absolute;
			left: 0.5rem;
			color: var.$color-accent;
			font-weight: bold;
			font-size: 1.25rem;
			transition: transform 0.2s ease;
		}

		&:hover {
			transform: translateX(0.5rem);

			&::before {
				transform: translateX(0.25rem);
			}
		}
	}

	.intro-text,
	.closing-text {
		font-size: 1.05rem;
	}

	.closing-text {
		margin-top: 1.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var.$color-primary;
	}

	/* CTA Buttons */
	.cta {
		display: flex;
		gap: 1.25rem;
		justify-content: center;
		margin-top: 4rem;
		flex-wrap: wrap;
	}

	.button-primary,
	.button-secondary {
		padding: 0.875rem 2.25rem;
		border-radius: 6px;
		text-decoration: none;
		font-weight: 600;
		font-size: 1.05rem;
		transition: all 0.3s ease;
		display: inline-block;
		font-family: var.$font-stack;
		position: relative;
		overflow: hidden;
	}

	.button-primary {
		background: var.$color-accent;
		color: var.$color-text-dark;
		border: 2px solid var.$color-accent;

		&::before {
			content: '';
			position: absolute;
			top: 50%;
			left: 50%;
			width: 0;
			height: 0;
			border-radius: 50%;
			background: var.$color-accent-light;
			transform: translate(-50%, -50%);
			transition:
				width 0.4s ease,
				height 0.4s ease;
		}

		span {
			position: relative;
			z-index: 1;
		}

		&:hover {
			transform: translateY(-3px);
			box-shadow: 0 8px 24px rgba(255, 150, 60, 0.4);

			&::before {
				width: 300px;
				height: 300px;
			}
		}
	}

	.button-secondary {
		background: transparent;
		color: var.$color-primary;
		border: 2px solid var.$color-primary;

		&:hover {
			background: var.$color-primary;
			color: var.$color-text-dark;
			transform: translateY(-3px);
			box-shadow: 0 8px 24px rgba(95, 140, 115, 0.3);
		}
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.about-container {
			padding: 1.5rem 1rem;
		}

		.about-header h1 {
			font-size: 2.25rem;
		}

		.subtitle {
			font-size: 1rem;
		}

		.section-block {
			padding-left: 1rem;
		}

		.section-block h2 {
			font-size: 1.5rem;
		}

		.section-number {
			font-size: 1.25rem;
		}

		.focus-grid {
			grid-template-columns: 1fr;
		}

		.cta {
			flex-direction: column;
			align-items: stretch;
		}

		.button-primary,
		.button-secondary {
			width: 100%;
			text-align: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			animation-duration: 0.01ms !important;
			animation-iteration-count: 1 !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>

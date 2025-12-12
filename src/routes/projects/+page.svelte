<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Featured projects (manually curated)
	const featuredProjects = [
		{
			name: 'my-portfolio',
			title: 'Portfolio Website',
			description:
				'Modern portfolio built with SvelteKit, featuring GitHub API integration, contact form with Formspree, and responsive design.',
			tags: ['SvelteKit', 'TypeScript', 'SCSS', 'GitHub API'],
			featured: true
		}
		// Add more featured projects as you build them
	];

	let selectedFilter = $state('all');
	let searchQuery = $state('');

	// Get all unique languages from repos
	let allLanguages = $derived(
		[
			...new Set(
				data.repos.filter((repo) => repo.primaryLanguage).map((repo) => repo.primaryLanguage!.name)
			)
		].sort()
	);

	// Filter repos based on selected filter and search
	let filteredRepos = $derived(
		data.repos.filter((repo) => {
			const matchesFilter =
				selectedFilter === 'all' ||
				(repo.primaryLanguage && repo.primaryLanguage.name === selectedFilter);
			const matchesSearch =
				searchQuery === '' ||
				repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				repo.description?.toLowerCase().includes(searchQuery.toLowerCase());
			return matchesFilter && matchesSearch;
		})
	);

	function formatDate(dateString: string): string {
		const date = new Date(dateString);
		const now = new Date();
		const diffTime = Math.abs(now.getTime() - date.getTime());
		const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

		if (diffDays === 0) return 'Today';
		if (diffDays === 1) return 'Yesterday';
		if (diffDays < 7) return `${diffDays} days ago`;
		if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
		if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
		return `${Math.floor(diffDays / 365)} years ago`;
	}

	function getLanguagePercentage(
		repo: any
	): Array<{ name: string; percentage: number; color: string }> {
		const totalSize = repo.languages.edges.reduce((sum: number, edge: any) => sum + edge.size, 0);
		return repo.languages.edges
			.map((edge: any) => ({
				name: edge.node.name,
				percentage: Math.round((edge.size / totalSize) * 100),
				color: edge.node.color || '#858585'
			}))
			.filter((lang: any) => lang.percentage > 5); // Only show languages > 5%
	}
</script>

<svelte:head>
	<title>Projects | Chris Stinemetz</title>
	<meta
		name="description"
		content="DevOps projects, infrastructure automation, and open-source contributions by Chris Stinemetz"
	/>
</svelte:head>

<div class="projects-container" in:fade={{ duration: 300 }}>
	<!-- Header -->
	<header class="projects-header">
		<h1>Projects & Contributions</h1>
		<p class="subtitle">
			Building with <span class="divider">//</span> Kubernetes
			<span class="divider">//</span> Cloud Native
			<span class="divider">//</span> Automation
		</p>
	</header>

	<!-- GitHub Stats -->
	{#if !data.error}
		<section class="stats-section" in:fly={{ y: 20, duration: 400, delay: 100 }}>
			<div class="stat-card">
				<div class="stat-value">{data.totalContributions}</div>
				<div class="stat-label">Contributions This Year</div>
			</div>
			<div class="stat-card">
				<div class="stat-value">{data.totalRepos}</div>
				<div class="stat-label">Public Repositories</div>
			</div>
			<div class="stat-card">
				<div class="stat-value">{data.followers}</div>
				<div class="stat-label">GitHub Followers</div>
			</div>
			<div class="stat-card">
				<div class="stat-value">{filteredRepos.length}</div>
				<div class="stat-label">Projects Showing</div>
			</div>
		</section>
	{/if}

	<!-- Filters & Search -->
	<div class="controls" in:fly={{ y: 20, duration: 400, delay: 200 }}>
		<div class="search-box">
			<span class="search-icon">🔍</span>
			<input
				type="text"
				placeholder="Search projects..."
				bind:value={searchQuery}
				class="search-input"
			/>
		</div>

		<div class="filter-buttons">
			<button
				type="button"
				class="filter-btn"
				class:active={selectedFilter === 'all'}
				onclick={(e) => {
					e.preventDefault();
					selectedFilter = 'all';
				}}
			>
				All
			</button>
			{#each allLanguages as language}
				<button
					type="button"
					class="filter-btn"
					class:active={selectedFilter === language}
					onclick={(e) => {
						e.preventDefault();
						selectedFilter = language;
					}}
				>
					{language}
				</button>
			{/each}
		</div>
	</div>

	<!-- Projects Grid -->
	<div class="projects-grid">
		{#each filteredRepos as repo, index (repo.id)}
			<article class="project-card" in:fly={{ y: 20, duration: 400, delay: 100 + index * 50 }}>
				<div class="project-header">
					<h3>
						<a href={repo.url} target="_blank" rel="noopener noreferrer">
							{repo.name}
						</a>
						{#if repo.isFork}
							<span class="fork-badge" title="Forked repository">🔱 Fork</span>
						{/if}
					</h3>
					<div class="project-stats">
						{#if repo.stargazerCount > 0}
							<span class="stat" title="Stars">⭐ {repo.stargazerCount}</span>
						{/if}
						{#if repo.forkCount > 0}
							<span class="stat" title="Forks">🔱 {repo.forkCount}</span>
						{/if}
					</div>
				</div>

				<p class="project-description">
					{repo.description || 'No description provided'}
				</p>

				<!-- Language breakdown -->
				{#if repo.languages.edges.length > 0}
					<div class="languages">
						{#each getLanguagePercentage(repo) as lang}
							<div class="language-tag" style="--lang-color: {lang.color}">
								<span class="lang-dot"></span>
								{lang.name}
								<span class="lang-percentage">{lang.percentage}%</span>
							</div>
						{/each}
					</div>
				{/if}

				<div class="project-footer">
					<span class="update-time">Updated {formatDate(repo.updatedAt)}</span>
					<a href={repo.url} class="view-link" target="_blank" rel="noopener noreferrer">
						View on GitHub →
					</a>
				</div>
			</article>
		{/each}
	</div>

	{#if filteredRepos.length === 0}
		<div class="no-results">
			<p>No projects found matching your criteria.</p>
			<button
				onclick={() => {
					searchQuery = '';
					selectedFilter = 'all';
				}}
			>
				Clear Filters
			</button>
		</div>
	{/if}

	<!-- GitHub Link -->
	<div class="github-cta">
		<a
			href="https://github.com/chris-stinemetz"
			target="_blank"
			rel="noopener noreferrer"
			class="button-primary"
		>
			View All on GitHub →
		</a>
	</div>
</div>

<style lang="scss">
	@use '$lib/styles/variables' as var;

	.projects-container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem 1.5rem;
		color: var.$color-text;
	}

	/* Header */
	.projects-header {
		text-align: center;
		margin-bottom: 3rem;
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

	.projects-header h1 {
		font-size: 3rem;
		margin-bottom: 1rem;
		color: var.$color-primary;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.subtitle {
		font-size: 1.125rem;
		color: var.$color-text-muted;

		.divider {
			color: var.$color-accent;
			margin: 0 0.5rem;
			font-weight: 700;
		}
	}

	/* Stats Section */
	.stats-section {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1.5rem;
		margin-bottom: 3rem;
	}

	.stat-card {
		background: var.$color-bg-dark;
		padding: 2rem 1.5rem;
		border-radius: 8px;
		border: 1px solid var.$color-primary;
		text-align: center;
		transition: all 0.3s ease;

		&:hover {
			border-color: var.$color-accent;
			transform: translateY(-4px);
			box-shadow: 0 8px 24px rgba(255, 150, 60, 0.2);
		}
	}

	.stat-value {
		font-size: 2.5rem;
		font-weight: 700;
		color: var.$color-accent;
		margin-bottom: 0.5rem;
	}

	.stat-label {
		font-size: 0.95rem;
		color: var.$color-text-muted;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	/* Controls */
	.controls {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-bottom: 3rem;
	}

	.search-box {
		position: relative;
		max-width: 400px;
	}

	.search-icon {
		position: absolute;
		left: 1rem;
		top: 50%;
		transform: translateY(-50%);
		font-size: 1.25rem;
	}

	.search-input {
		width: 100%;
		padding: 0.875rem 1rem 0.875rem 3rem;
		background: var.$color-bg-dark;
		border: 1px solid var.$color-primary;
		border-radius: 8px;
		color: var.$color-text;
		font-family: inherit;
		font-size: 1rem;
		transition: all 0.3s ease;

		&:focus {
			outline: none;
			border-color: var.$color-accent;
			box-shadow: 0 0 0 3px rgba(255, 150, 60, 0.1);
		}
	}

	.filter-buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.filter-btn {
		padding: 0.5rem 1rem;
		background: var.$color-bg-dark;
		border: 1px solid var.$color-primary;
		border-radius: 6px;
		color: var.$color-text;
		font-family: var.$font-stack;
		font-size: 0.95rem;
		cursor: pointer;
		transition: all 0.3s ease;

		&:hover {
			border-color: var.$color-accent;
			background: rgba(255, 150, 60, 0.1);
		}

		&.active {
			background: var.$color-accent;
			border-color: var.$color-accent;
			color: var.$color-text-dark;
			font-weight: 600;
		}
	}

	/* Projects Grid */
	.projects-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
		gap: 2rem;
		margin-bottom: 3rem;
	}

	.project-card {
		background: var.$color-bg-dark;
		padding: 1.75rem;
		border-radius: 8px;
		border: 1px solid var.$color-primary;
		transition: all 0.3s ease;
		display: flex;
		flex-direction: column;
		gap: 1rem;

		&:hover {
			border-color: var.$color-accent;
			transform: translateY(-4px);
			box-shadow: 0 8px 24px rgba(255, 150, 60, 0.2);
		}
	}

	.project-header {
		display: flex;
		justify-content: space-between;
		align-items: start;
		gap: 1rem;
	}

	.project-card h3 {
		font-size: 1.25rem;
		margin: 0;
		flex: 1;

		a {
			color: var.$color-secondary;
			text-decoration: none;
			transition: color 0.2s ease;

			&:hover {
				color: var.$color-accent;
			}
		}
	}

	.fork-badge {
		font-size: 0.75rem;
		padding: 0.125rem 0.5rem;
		background: rgba(95, 140, 115, 0.2);
		border: 1px solid var.$color-primary;
		border-radius: 4px;
		color: var.$color-text-muted;
		margin-left: 0.5rem;
		font-weight: 500;
		display: inline-flex;
		align-items: center;
		vertical-align: middle;
	}

	.project-stats {
		display: flex;
		gap: 0.75rem;
		font-size: 0.875rem;
	}

	.stat {
		color: var.$color-text-muted;
		white-space: nowrap;
	}

	.project-description {
		color: var.$color-text;
		line-height: 1.6;
		margin: 0;
		flex: 1;
	}

	.languages {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.language-tag {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.25rem 0.75rem;
		background: var.$color-bg-softer;
		border-radius: 12px;
		font-size: 0.875rem;
		color: var.$color-text-muted;
	}

	.lang-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--lang-color);
	}

	.lang-percentage {
		font-weight: 600;
		color: var.$color-text-light;
	}

	.project-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 1rem;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		font-size: 0.875rem;
	}

	.update-time {
		color: var.$color-text-muted;
	}

	.view-link {
		color: var.$color-accent;
		text-decoration: none;
		font-weight: 600;
		transition: color 0.2s ease;

		&:hover {
			color: var.$color-accent-light;
		}
	}

	/* No Results */
	.no-results {
		text-align: center;
		padding: 3rem 1rem;
		color: var.$color-text-muted;

		button {
			margin-top: 1rem;
			padding: 0.75rem 1.5rem;
			background: var.$color-accent;
			color: var.$color-text-dark;
			border: none;
			border-radius: 6px;
			font-weight: 600;
			cursor: pointer;
			transition: all 0.3s ease;

			&:hover {
				transform: translateY(-2px);
				box-shadow: 0 4px 12px rgba(255, 150, 60, 0.3);
			}
		}
	}

	/* GitHub CTA */
	.github-cta {
		text-align: center;
		margin-top: 4rem;
	}

	.button-primary {
		display: inline-block;
		padding: 1rem 2rem;
		background: var.$color-accent;
		color: var.$color-text-dark;
		border: 2px solid var.$color-accent;
		border-radius: 6px;
		text-decoration: none;
		font-weight: 600;
		font-size: 1.05rem;
		transition: all 0.3s ease;

		&:hover {
			transform: translateY(-3px);
			box-shadow: 0 8px 24px rgba(255, 150, 60, 0.4);
		}
	}

	/* Responsive */
	@media (max-width: 768px) {
		.projects-container {
			padding: 1.5rem 1rem;
		}

		.projects-header h1 {
			font-size: 2.25rem;
		}

		.stats-section {
			grid-template-columns: repeat(2, 1fr);
		}

		.projects-grid {
			grid-template-columns: 1fr;
		}

		.search-box {
			max-width: 100%;
		}
	}

	/* ==========================================================================
   Media Queries
   ========================================================================== */
	@media (max-width: 768px) {
		.projects-container {
			padding: 1.5rem 1rem;
		}

		.projects-header h1 {
			font-size: 2.25rem;
		}

		.subtitle {
			font-size: 1rem;

			.divider {
				margin: 0 0.25rem;
			}
		}

		.stats-section {
			grid-template-columns: repeat(2, 1fr);
			gap: 1rem;
		}

		.stat-card {
			padding: 1.5rem 1rem;
		}

		.stat-value {
			font-size: 2rem;
		}

		.stat-label {
			font-size: 0.85rem;
		}

		.controls {
			gap: 1rem;
		}

		.search-box {
			max-width: 100%;
		}

		.search-input {
			padding: 0.75rem 1rem 0.75rem 2.75rem;
			font-size: 0.95rem;
		}

		.filter-buttons {
			gap: 0.5rem;
		}

		.filter-btn {
			padding: 0.4rem 0.75rem;
			font-size: 0.875rem;
		}

		.projects-grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.project-card {
			padding: 1.5rem;
		}

		.project-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.75rem;
		}

		.project-card h3 {
			font-size: 1.15rem;
		}

		.fork-badge {
			display: block;
			margin-left: 0;
			margin-top: 0.25rem;
			width: fit-content;
		}

		.project-stats {
			width: 100%;
			justify-content: flex-start;
		}

		.project-description {
			font-size: 0.95rem;
		}

		.languages {
			gap: 0.375rem;
		}

		.language-tag {
			font-size: 0.8rem;
			padding: 0.2rem 0.6rem;
		}

		.lang-dot {
			width: 8px;
			height: 8px;
		}

		.project-footer {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.75rem;
			padding-top: 0.75rem;
		}

		.button-primary {
			padding: 0.875rem 1.5rem;
			font-size: 1rem;
		}

		.github-cta {
			margin-top: 3rem;
		}
	}

	@media (max-width: 480px) {
		.projects-header h1 {
			font-size: 1.875rem;
		}

		.subtitle {
			font-size: 0.9rem;
			line-height: 1.5;
		}

		.stats-section {
			grid-template-columns: 1fr;
		}

		.stat-card {
			padding: 1.25rem 1rem;
		}

		.stat-value {
			font-size: 1.75rem;
		}

		.project-card {
			padding: 1.25rem;
		}

		.project-card h3 {
			font-size: 1.05rem;
		}

		.filter-btn {
			padding: 0.35rem 0.65rem;
			font-size: 0.825rem;
		}
	}
</style>

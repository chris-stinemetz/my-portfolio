<script lang="ts">
	import { fade } from 'svelte/transition';
	import { Clock } from 'lucide-svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Blog | Chris Stinemetz</title>
	<meta
		name="description"
		content="Technical blog posts about DevOps, infrastructure, and development"
	/>
</svelte:head>

<div class="blog-container" in:fade={{ duration: 300 }}>
	<header class="blog-header">
		<h1>Blog</h1>
		<p class="subtitle">
			Thoughts on <span class="divider">//</span> DevOps
			<span class="divider">//</span> Infrastructure
			<span class="divider">//</span> Development
		</p>
	</header>

	<div class="posts-grid">
		{#each data.posts as post}
			<article class="post-card glass">
				<div class="post-header">
					<h2>
						<a href="/blog/{post.slug}">{post.title}</a>
					</h2>
					<div class="post-meta">
						<time datetime={post.date}>
							{new Date(post.date).toLocaleDateString('en-US', {
								year: 'numeric',
								month: 'long',
								day: 'numeric'
							})}
						</time>
						{#if post.readingTime}
							<span class="reading-time">
								<Clock size={14} />
								{post.readingTime} min read
							</span>
						{/if}
					</div>
				</div>

				<p class="post-description">{post.description}</p>

				{#if post.tags && post.tags.length > 0}
					<div class="post-tags">
						{#each post.tags as tag}
							<span class="tag">{tag}</span>
						{/each}
					</div>
				{/if}

				<a href="/blog/{post.slug}" class="read-more">
					Read more <span class="arrow">→</span>
				</a>
			</article>
		{/each}
	</div>
</div>

<style lang="scss">
	@use '$lib/styles/variables' as var;

	.blog-container {
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem;
	}

	.blog-header {
		text-align: center;
		margin-bottom: 3rem;

		h1 {
			font-size: 3rem;
			font-weight: 800;
			margin-bottom: 1rem;
			color: var.$color-primary;
		}

		.subtitle {
			font-size: 1.2rem;
			color: var.$color-text-light;
			font-family: 'Space Mono', monospace;
		}

		.divider {
			color: var.$color-primary-dark;
			margin: 0 0.5rem;
		}
	}

	.posts-grid {
		display: grid;
		gap: 2rem;
	}

	.post-card {
		padding: 2rem;
		border-radius: 8px;
		transition:
			transform 0.3s ease,
			box-shadow 0.3s ease;
		border: 1px solid rgba(255, 255, 255, 0.1);

		&:hover {
			transform: translateY(-4px);
			box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
		}
	}

	.post-header {
		margin-bottom: 1rem;

		h2 {
			font-size: 1.75rem;
			margin-bottom: 0.5rem;

			a {
				color: var.$color-primary;
				text-decoration: none;
				transition: color 0.3s ease;

				&:hover {
					color: var.$color-primary-light;
				}
			}
		}

		.post-meta {
			display: flex;
			align-items: center;
			gap: 1rem;
			font-size: 0.9rem;
			color: var.$color-text-light;
			font-family: 'Space Mono', monospace;
		}

		.reading-time {
			display: flex;
			align-items: center;
			gap: 0.25rem;
		}
	}

	.post-description {
		color: var.$color-text;
		line-height: 1.6;
		margin-bottom: 1rem;
	}

	.post-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.tag {
		background: rgba(74, 158, 255, 0.1);
		border: 1px solid rgba(74, 158, 255, 0.3);
		padding: 0.25rem 0.75rem;
		border-radius: 4px;
		font-size: 0.85rem;
		color: var.$color-primary-light;
		font-family: 'Space Mono', monospace;
	}

	.read-more {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var.$color-primary;
		text-decoration: none;
		font-weight: 600;
		transition: gap 0.3s ease;

		&:hover {
			gap: 0.75rem;
		}

		.arrow {
			font-size: 1.2rem;
		}
	}

	.glass {
		background: rgba(255, 255, 255, 0.02);
		backdrop-filter: blur(10px);
	}

	@media (max-width: 768px) {
		.blog-header h1 {
			font-size: 2rem;
		}

		.post-card {
			padding: 1.5rem;
		}

		.post-meta {
			flex-direction: column;
			align-items: flex-start !important;
			gap: 0.5rem !important;
		}
	}
</style>

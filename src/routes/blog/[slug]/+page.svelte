<script lang="ts">
	import { fade } from 'svelte/transition';
	import { ArrowLeft, Clock } from 'lucide-svelte';
	import { browser } from '$app/environment';
	import ShareButtons from '$lib/components/ShareButtons.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Get current URL for sharing
	let currentUrl = $state('');

	$effect(() => {
		if (browser) {
			currentUrl = window.location.href;
		}
	});

	// Get the component dynamically
	let PostContent = $derived(data.post.content);
</script>

<svelte:head>
	<title>{data.post.title} | Chris Stinemetz</title>
	<meta name="description" content={data.post.description} />
</svelte:head>

<article class="blog-post" in:fade={{ duration: 300 }}>
	<nav class="back-nav">
		<a href="/blog">
			<ArrowLeft size={20} />
			Back to Blog
		</a>
	</nav>

	<header class="post-header">
		<h1>{data.post.title}</h1>
		<div class="post-meta">
			<time datetime={data.post.date}>
				{new Date(data.post.date).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})}
			</time>
			{#if data.post.author}
				<span class="divider">//</span>
				<span class="author">{data.post.author}</span>
			{/if}
			{#if data.post.readingTime}
				<span class="divider">//</span>
				<span class="reading-time">
					<Clock size={14} />
					{data.post.readingTime} min read
				</span>
			{/if}
		</div>
		{#if data.post.tags && data.post.tags.length > 0}
			<div class="post-tags">
				{#each data.post.tags as tag}
					<span class="tag">{tag}</span>
				{/each}
			</div>
		{/if}
	</header>

	{#if browser && currentUrl}
		<ShareButtons title={data.post.title} url={currentUrl} />
	{/if}

	<div class="post-content">
		<PostContent />
	</div>

	{#if browser && currentUrl}
		<ShareButtons title={data.post.title} url={currentUrl} />
	{/if}
</article>

<!-- Keep all your existing styles -->
<style lang="scss">
	@use '$lib/styles/variables' as var;

	.blog-post {
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem;
	}

	.back-nav {
		margin-bottom: 2rem;

		a {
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
		}
	}

	.post-header {
		margin-bottom: 3rem;
		padding-bottom: 2rem;
		border-bottom: 2px solid rgba(255, 255, 255, 0.1);

		h1 {
			font-size: 2.5rem;
			font-weight: 800;
			margin-bottom: 1rem;
			color: var.$color-primary;
			line-height: 1.2;
		}

		.post-meta {
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			gap: 0.5rem;
			font-size: 0.95rem;
			color: var.$color-text-light;
			font-family: 'Space Mono', monospace;
			margin-bottom: 1rem;

			.divider {
				color: var.$color-primary-dark;
			}

			.reading-time {
				display: flex;
				align-items: center;
				gap: 0.25rem;
			}
		}

		.post-tags {
			display: flex;
			flex-wrap: wrap;
			gap: 0.5rem;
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
	}

	.post-content {
		font-size: 1.1rem;
		line-height: 1.8;
		color: var.$color-text;

		:global(h2) {
			font-size: 1.75rem;
			margin: 2rem 0 1rem;
			color: var.$color-primary;
		}

		:global(h3) {
			font-size: 1.4rem;
			margin: 1.5rem 0 0.75rem;
			color: var.$color-primary-light;
		}

		:global(p) {
			margin-bottom: 1.5rem;
		}

		:global(a) {
			color: var.$color-primary;
			text-decoration: underline;
			transition: color 0.3s ease;

			&:hover {
				color: var.$color-primary-light;
			}
		}

		:global(code) {
			background: rgba(0, 0, 0, 0.4);
			padding: 0.2rem 0.4rem;
			border-radius: 4px;
			font-size: 0.9em;
			font-family: 'Space Mono', monospace;
		}

		:global(pre) {
			background: rgba(0, 0, 0, 0.6);
			padding: 1.5rem;
			border-radius: 8px;
			overflow-x: auto;
			margin: 1.5rem 0;
			border: 1px solid rgba(255, 255, 255, 0.1);

			:global(code) {
				background: none;
				padding: 0;
			}
		}

		:global(ul),
		:global(ol) {
			margin: 1.5rem 0;
			padding-left: 2rem;

			:global(li) {
				margin-bottom: 0.75rem;
			}
		}

		:global(blockquote) {
			border-left: 4px solid var.$color-primary;
			padding-left: 1.5rem;
			margin: 1.5rem 0;
			font-style: italic;
			color: var.$color-text-light;
		}

		:global(img) {
			max-width: 100%;
			border-radius: 8px;
			margin: 1.5rem 0;
		}
	}

	@media (max-width: 768px) {
		.post-header h1 {
			font-size: 2rem;
		}

		.post-content {
			font-size: 1rem;
		}
	}
</style>

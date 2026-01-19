<script lang="ts">
	import { Share2, Twitter, Linkedin, Link2 } from 'lucide-svelte';

	let { title, url } = $props<{ title: string; url: string }>();

	let showCopied = $state(false);

	function shareOnTwitter() {
		const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
		window.open(twitterUrl, '_blank', 'width=550,height=420');
	}

	function shareOnLinkedIn() {
		const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
		window.open(linkedInUrl, '_blank', 'width=550,height=420');
	}

	async function copyToClipboard() {
		try {
			await navigator.clipboard.writeText(url);
			showCopied = true;
			setTimeout(() => {
				showCopied = false;
			}, 2000);
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	}

	async function shareNative() {
		if (navigator.share) {
			try {
				await navigator.share({
					title,
					url
				});
			} catch (err) {
				console.error('Share failed:', err);
			}
		}
	}
</script>

<div class="share-buttons">
	<span class="share-label">Share this post</span>

	<div class="buttons">
		{#if navigator.share}
			<button class="share-btn native" onclick={shareNative} title="Share">
				<Share2 size={20} />
				<span class="btn-text">Share</span>
			</button>
		{/if}

		<button class="share-btn twitter" onclick={shareOnTwitter} title="Share on Twitter">
			<Twitter size={20} />
			<span class="btn-text">Twitter</span>
		</button>

		<button class="share-btn linkedin" onclick={shareOnLinkedIn} title="Share on LinkedIn">
			<Linkedin size={20} />
			<span class="btn-text">LinkedIn</span>
		</button>

		<button
			class="share-btn copy"
			onclick={copyToClipboard}
			title={showCopied ? 'Copied!' : 'Copy link'}
		>
			<Link2 size={20} />
			<span class="btn-text">{showCopied ? 'Copied!' : 'Copy'}</span>
		</button>
	</div>
</div>

<style lang="scss">
	@use '$lib/styles/_variables' as var;

	.share-buttons {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 2rem;
		background: linear-gradient(135deg, rgba(74, 158, 255, 0.05) 0%, rgba(139, 111, 71, 0.05) 100%);
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.1);
		margin: 2rem 0;
		backdrop-filter: blur(10px);
	}

	.share-label {
		font-weight: 700;
		color: var.$color-primary;
		font-size: 1rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		font-family: 'Space Mono', monospace;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.share-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem 1.5rem;
		border: 2px solid rgba(255, 255, 255, 0.2);
		background: rgba(255, 255, 255, 0.05);
		color: var.$color-text;
		border-radius: 8px;
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		font-weight: 600;
		font-size: 0.9rem;
		overflow: hidden;
		font-family: 'Space Mono', monospace;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: -100%;
			width: 100%;
			height: 100%;
			background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
			transition: left 0.5s;
		}

		&:hover::before {
			left: 100%;
		}

		&:hover {
			transform: translateY(-2px) scale(1.02);
			box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
		}

		&:active {
			transform: translateY(0) scale(0.98);
		}

		&.native {
			background: linear-gradient(135deg, rgba(74, 158, 255, 0.2) 0%, rgba(74, 158, 255, 0.1) 100%);
			border-color: rgba(74, 158, 255, 0.4);
			color: var.$color-primary-light;

			&:hover {
				background: linear-gradient(
					135deg,
					rgba(74, 158, 255, 0.3) 0%,
					rgba(74, 158, 255, 0.2) 100%
				);
				border-color: rgba(74, 158, 255, 0.6);
				box-shadow: 0 8px 20px rgba(74, 158, 255, 0.3);
			}
		}

		&.twitter {
			background: linear-gradient(
				135deg,
				rgba(29, 161, 242, 0.15) 0%,
				rgba(29, 161, 242, 0.05) 100%
			);
			border-color: rgba(29, 161, 242, 0.3);
			color: #1da1f2;

			&:hover {
				background: linear-gradient(
					135deg,
					rgba(29, 161, 242, 0.25) 0%,
					rgba(29, 161, 242, 0.15) 100%
				);
				border-color: rgba(29, 161, 242, 0.6);
				box-shadow: 0 8px 20px rgba(29, 161, 242, 0.3);
			}
		}

		&.linkedin {
			background: linear-gradient(135deg, rgba(0, 119, 181, 0.15) 0%, rgba(0, 119, 181, 0.05) 100%);
			border-color: rgba(0, 119, 181, 0.3);
			color: #0077b5;

			&:hover {
				background: linear-gradient(
					135deg,
					rgba(0, 119, 181, 0.25) 0%,
					rgba(0, 119, 181, 0.15) 100%
				);
				border-color: rgba(0, 119, 181, 0.6);
				box-shadow: 0 8px 20px rgba(0, 119, 181, 0.3);
			}
		}

		&.copy {
			background: linear-gradient(
				135deg,
				rgba(139, 111, 71, 0.15) 0%,
				rgba(139, 111, 71, 0.05) 100%
			);
			border-color: rgba(139, 111, 71, 0.3);
			color: var.$color-secondary;

			&:hover {
				background: linear-gradient(
					135deg,
					rgba(139, 111, 71, 0.25) 0%,
					rgba(139, 111, 71, 0.15) 100%
				);
				border-color: rgba(139, 111, 71, 0.6);
				box-shadow: 0 8px 20px rgba(139, 111, 71, 0.3);
			}
		}

		.btn-text {
			@media (max-width: 640px) {
				display: none;
			}
		}
	}

	@media (max-width: 768px) {
		.share-buttons {
			padding: 1.5rem;
		}

		.buttons {
			width: 100%;
			justify-content: center;
		}

		.share-btn {
			flex: 1;
			min-width: 50px;
			padding: 0.75rem;
			justify-content: center;

			&::before {
				display: none; // Disable shine effect on mobile for performance
			}
		}
	}
</style>

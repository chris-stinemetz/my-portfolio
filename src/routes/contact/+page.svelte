<script lang="ts">
	import { fade } from 'svelte/transition';

	let formState: 'idle' | 'submitting' | 'success' | 'error' = $state('idle');
	let formData = $state({
		name: '',
		email: '',
		subject: '',
		message: ''
	});

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		formState = 'submitting';

		try {
			const response = await fetch('https://formspree.io/f/xovrrnqb', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(formData)
			});

			if (response.ok) {
				formState = 'success';
				formData = { name: '', email: '', subject: '', message: '' };
			} else {
				formState = 'error';
			}
		} catch (error) {
			formState = 'error';
		}
	}
</script>

<svelte:head>
	<title>Contact | Chris Stinemetz</title>
	<meta name="description" content="Get in touch with Chris Stinemetz - DevOps Engineer" />
</svelte:head>

<div class="contact-container" in:fade={{ duration: 300 }}>
	<header class="contact-header">
		<h1>Get In Touch</h1>
		<p class="subtitle">
			Let's discuss your next project <span class="divider">//</span> Open to opportunities
		</p>
	</header>

	<div class="contact-content">
		<div class="contact-info">
			<h2>Let's Connect</h2>
			<p>
				Whether you're looking for a DevOps engineer, want to collaborate on a project, or just want
				to chat about Kubernetes and cloud infrastructure, I'd love to hear from you.
			</p>

			<div class="info-items">
				<div class="info-item">
					<span class="icon">📧</span>
					<div>
						<h3>Email</h3>
						<a href="mailto:chris.stinemetz@gmail.com">chris.stinemetz@gmail.com</a>
					</div>
				</div>

				<div class="info-item">
					<span class="icon">🐙</span>
					<div>
						<h3>GitHub</h3>
						<a href="https://github.com/chris-stinemetz" target="_blank" rel="noopener noreferrer"
							>github.com/chris-stinemetz</a
						>
					</div>
				</div>

				<div class="info-item">
					<span class="icon">📍</span>
					<div>
						<h3>Location</h3>
						<p>Jacksonville, Florida</p>
					</div>
				</div>
			</div>
		</div>

		<form class="contact-form" onsubmit={handleSubmit}>
			<div class="form-group">
				<label for="name">Name</label>
				<input
					type="text"
					id="name"
					bind:value={formData.name}
					required
					disabled={formState === 'submitting'}
				/>
			</div>

			<div class="form-group">
				<label for="email">Email</label>
				<input
					type="email"
					id="email"
					bind:value={formData.email}
					required
					disabled={formState === 'submitting'}
				/>
			</div>

			<div class="form-group">
				<label for="subject">Subject</label>
				<input
					type="text"
					id="subject"
					bind:value={formData.subject}
					required
					disabled={formState === 'submitting'}
				/>
			</div>

			<div class="form-group">
				<label for="message">Message</label>
				<textarea
					id="message"
					bind:value={formData.message}
					rows="6"
					required
					disabled={formState === 'submitting'}
				></textarea>
			</div>

			{#if formState === 'success'}
				<div class="alert alert-success" in:fade>
					✓ Message sent successfully! I'll get back to you within 24-48 hours.
				</div>
			{/if}

			{#if formState === 'error'}
				<div class="alert alert-error" in:fade>
					✗ Something went wrong. Please try again or email me directly.
				</div>
			{/if}

			<button type="submit" class="submit-button" disabled={formState === 'submitting'}>
				{formState === 'submitting' ? 'Sending...' : 'Send Message'}
			</button>
		</form>
	</div>
</div>

<style lang="scss">
	@use '$lib/styles/variables' as var;

	.contact-container {
		max-width: 1100px;
		margin: 0 auto;
		padding: 2rem 1.5rem;
		color: var.$color-text;
	}

	/* Header */
	.contact-header {
		text-align: center;
		margin-bottom: 4rem;
		padding-bottom: 2rem;
		border-bottom: 2px solid var.$color-primary;
		position: relative;

		&::after {
			content: '';
			position: absolute;
			bottom: -2px;
			left: 50%;.
			transform: translateX(-50%);
			width: 100px;
			height: 2px;
			background: var.$color-accent;
		}
	}

	.contact-header h1 {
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

	/* Content Layout */
	.contact-content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		align-items: start;
	}

	/* Contact Info */
	.contact-info h2 {
		font-size: 1.875rem;
		margin-bottom: 1rem;
		color: var.$color-text-light;
		font-weight: 700;
	}

	.contact-info > p {
		line-height: 1.8;
		margin-bottom: 2rem;
		color: var.$color-text;
		font-size: 1.05rem;
	}

	.info-items {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.info-item {
		display: flex;
		align-items: start;
		gap: 1rem;
		padding: 1rem;
		background: var.$color-bg-dark;
		border-radius: 8px;
		border: 1px solid var.$color-primary;
		transition: all 0.3s ease;

		&:hover {
			border-color: var.$color-accent;
			transform: translateX(0.5rem);
		}

		.icon {
			font-size: 1.5rem;
			flex-shrink: 0;
		}

		h3 {
			font-size: 1.125rem;
			margin-bottom: 0.25rem;
			color: var.$color-secondary;
			font-weight: 600;
		}

		a {
			color: var.$color-accent;
			text-decoration: none;
			transition: color 0.2s ease;

			&:hover {
				color: var.$color-accent-light;
			}
		}

		p {
			margin: 0;
			color: var.$color-text-muted;
		}
	}

	/* Form Styles */
	.contact-form {
		background: var.$color-bg-dark;
		padding: 2rem;
		border-radius: 8px;
		border: 1px solid var.$color-primary;
	}

	.form-group {
		margin-bottom: 1.5rem;
	}

	label {
		display: block;
		margin-bottom: 0.5rem;
		color: var.$color-text-light;
		font-weight: 600;
		font-size: 0.95rem;
	}

	input,
	textarea {
		width: 100%;
		padding: 0.875rem;
		background: var.$color-bg-softer;
		border: 1px solid var.$color-primary;
		border-radius: 4px;
		color: var.$color-text;
		font-family: inherit;
		font-size: 1rem;
		transition: all 0.3s ease;

		&:focus {
			outline: none;
			border-color: var.$color-accent;
			box-shadow: 0 0 0 3px rgba(255, 150, 60, 0.1);
		}

		&:disabled {
			opacity: 0.6;
			cursor: not-allowed;
		}
	}

	textarea {
		resize: vertical;
		min-height: 120px;
	}

	.submit-button {
		width: 100%;
		padding: 1rem;
		background: var.$color-accent;
		color: var.$color-text-dark;
		border: 2px solid var.$color-accent;
		border-radius: 6px;
		font-weight: 600;
		font-size: 1.05rem;
		cursor: pointer;
		transition: all 0.3s ease;
		font-family: var.$font-stack;

		&:hover:not(:disabled) {
			transform: translateY(-2px);
			box-shadow: 0 8px 24px rgba(255, 150, 60, 0.4);
		}

		&:disabled {
			opacity: 0.6;
			cursor: not-allowed;
		}
	}

	/* Alert Messages */
	.alert {
		padding: 1rem;
		border-radius: 4px;
		margin-bottom: 1rem;
		font-weight: 500;
	}

	.alert-success {
		background: rgba(95, 140, 115, 0.2);
		border: 1px solid var.$color-primary;
		color: var.$color-primary;
	}

	.alert-error {
		background: rgba(255, 100, 100, 0.2);
		border: 1px solid rgba(255, 100, 100, 0.5);
		color: rgba(255, 150, 150, 1);
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.contact-container {
			padding: 1.5rem 1rem;
		}

		.contact-header h1 {
			font-size: 2.25rem;
		}

		.contact-content {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.contact-form {
			padding: 1.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			animation-duration: 0.01ms !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>

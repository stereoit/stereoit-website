<script lang="ts">
	import { dev } from '$app/environment';
	import { trackEvent } from '$lib/analytics';
	import { onMount } from 'svelte';

	// Svelte 5 state for interactive custom mouse glow
	let x = $state(0);
	let y = $state(0);
	let isMouseInWindow = $state(false);

	function handleMouseMove(e: MouseEvent) {
		x = e.clientX;
		y = e.clientY;
		isMouseInWindow = true;
	}

	function handleMouseLeave() {
		isMouseInWindow = false;
	}

	// Svelte 5 state for Theme Override
	let activeTheme = $state('option-b');

	onMount(() => {
		// Default to Option B (Alabaster & Terracotta) as our official brand direction
		const saved = localStorage.getItem('stereoit-theme') || 'option-b';
		activeTheme = saved;

		if ((window as any).setStereoitTheme) {
			(window as any).setStereoitTheme(saved);
		}

		// Listen for layout theme state sync
		window.addEventListener('theme-changed', (e: any) => {
			activeTheme = e.detail.theme;
		});
	});

	function selectTheme(theme: string) {
		activeTheme = theme;
		if ((window as any).setStereoitTheme) {
			(window as any).setStereoitTheme(theme);
		}
	}

	// Contact Form state management (Svelte 5 runes)
	let formName = $state('');
	let formEmail = $state('');
	let formDesc = $state('');
	let formWebsite = $state('');
	let formSubmitting = $state(false);
	let formError = $state('');
	let formSubmitted = $state(false);

	function resetForm() {
		formName = '';
		formEmail = '';
		formDesc = '';
		formWebsite = '';
		formError = '';
		formSubmitted = false;
	}

	async function handleFormSubmit(e: Event) {
		e.preventDefault();
		if (formSubmitting) return;

		formError = '';
		formSubmitting = true;

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					name: formName,
					email: formEmail,
					description: formDesc,
					website: formWebsite
				})
			});

			if (!response.ok) {
				trackEvent('contact_form_submit_error', { reason: 'http_error' });
				let message = 'Could not send your message. Please try again or email info@stereoit.com.';
				try {
					const data = await response.json();
					if (data && typeof data.error === 'string' && data.error.trim()) {
						message = `${data.error} You can also reach us at info@stereoit.com.`;
					}
				} catch {
					// Keep default fallback error message
				}
				formError = message;
				return;
			}

			trackEvent('contact_form_submit_success');
			formName = '';
			formEmail = '';
			formDesc = '';
			formWebsite = '';
			formSubmitted = true;
		} catch {
			trackEvent('contact_form_submit_error', { reason: 'network_error' });
			formError = 'Network error while sending your message. Please try again or email info@stereoit.com.';
		} finally {
			formSubmitting = false;
		}
	}

	const harnessStages = [
		{
			num: '01',
			title: 'Specification',
			detail: 'Intent, contracts & constraints',
			status: 'Defined',
			variant: 'default'
		},
		{
			num: '02',
			title: 'Context Layer',
			detail: 'Architecture, domain & rules',
			status: 'Curated',
			variant: 'default'
		},
		{
			num: '03',
			title: 'Agent Harness',
			detail: 'Controlled execution & guardrails',
			status: 'Active',
			variant: 'primary'
		},
		{
			num: '04',
			title: 'Verification',
			detail: 'Automated checks & audits',
			status: 'Verified',
			variant: 'tertiary'
		}
	] as const;
</script>

<div
	onmousemove={handleMouseMove}
	onmouseleave={handleMouseLeave}
	role="none"
	style="--x: {x}px; --y: {y}px;"
	class="min-h-screen bg-bg-primary bg-grid-blueprint relative flex flex-col selection:bg-primary selection:text-on-primary transition-colors duration-400 font-sans overflow-x-clip"
>
	<!-- Subtle Atmospheric Glows -->
	{#if isMouseInWindow}
		<div class="fixed inset-0 pointer-events-none z-0 radial-glow-mint transition-opacity duration-300"></div>
		<div class="fixed inset-0 pointer-events-none z-0 radial-glow-cyan transition-opacity duration-300"></div>
	{:else}
		<!-- Default static ambient illumination -->
		<div class="absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none z-0 bg-primary/3 blur-[120px]"></div>
		<div class="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full pointer-events-none z-0 bg-tertiary/2 blur-[140px]"></div>
	{/if}

	<!-- Header / Navigation Bar -->
	<header class="sticky top-0 z-50 bg-bg-primary/90 backdrop-blur-md border-b border-border-grid px-6 py-4 transition-colors duration-400">
		<div class="max-w-7xl mx-auto flex items-center justify-between">
			<!-- Logo -->
			<a href="#home" class="flex items-center gap-2 group">
				<span class="font-heading text-2xl font-bold tracking-tight text-text-main transition-colors duration-300">
					stereo<span class="text-primary group-hover:text-tertiary transition-colors duration-300">IT</span>
				</span>
				<span class="w-1.5 h-1.5 bg-primary rounded-full"></span>
			</a>

			<!-- Desktop Nav Links -->
			<nav class="hidden md:flex items-center gap-8 text-sm font-medium">
				<a href="#philosophy" class="text-text-body hover:text-text-main transition-colors duration-200">
					Philosophy
				</a>
				<a href="#capabilities" class="text-text-body hover:text-text-main transition-colors duration-200">
					Capabilities
				</a>
				<a href="#architecture" class="text-text-body hover:text-text-main transition-colors duration-200">
					Spec-Driven
				</a>
				{#if dev}
					<a href="/storybook" class="text-text-body hover:text-text-main transition-colors duration-200">
						Storybook
					</a>
				{/if}
			</nav>

			<!-- Contact Button -->
			<a
				href="#contact"
				onclick={() => trackEvent('cta_get_in_touch_click', { location: 'header' })}
				class="px-4 py-2 rounded bg-primary text-on-primary text-sm font-medium hover:bg-text-main hover:text-bg-primary transition-all duration-200 shadow-sm"
			>
				Get in Touch
			</a>
		</div>
	</header>

	<!-- Main Layout Container -->
	<main class="flex-grow z-10">
		<!-- HERO SECTION -->
		<section id="home" class="max-w-7xl mx-auto px-6 pt-12 pb-16 md:pt-18 md:pb-22 flex flex-col gap-6 border-b border-border-grid transition-colors duration-400">
			<div class="flex flex-wrap items-center gap-3 text-xs font-medium text-primary tracking-wide">
				<span class="px-2.5 py-1 rounded border border-primary/25 bg-primary/5 font-semibold">Est. 2010 · Prague</span>
				<span class="text-text-body font-normal">AI Engineering Partners</span>
			</div>

			<!-- Main Heading Area -->
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
				<div class="lg:col-span-7 flex flex-col gap-6 text-left">
					<h1 class="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-text-main leading-[1.08] transition-colors duration-400">
						AI Engineering Built on
						<span class="text-primary">Enduring Architecture.</span>
					</h1>
					<p class="text-lg text-text-body font-normal max-w-2xl leading-relaxed transition-colors duration-400">
						AI has made writing code cheap. Designing the right context, harness, and infrastructure is what separates fragile experiments from production systems. We partner with leadership teams to deliver enterprise-grade AI engineering grounded in over 15 years of architectural rigor.
					</p>

					<div class="flex flex-wrap gap-3 pt-1">
						<a
							href="#contact"
							onclick={() => trackEvent('cta_get_in_touch_click', { location: 'hero' })}
							class="px-7 py-3.5 bg-primary text-on-primary font-semibold text-sm rounded hover:bg-text-main hover:text-bg-primary transition-all duration-200 text-center shadow-sm"
						>
							Get in Touch
						</a>
						<a
							href="#philosophy"
							class="px-7 py-3.5 border border-border-grid bg-bg-secondary/50 text-text-main font-medium text-sm rounded hover:bg-bg-secondary transition-all duration-200 text-center"
						>
							How We Think
						</a>
					</div>
				</div>

				<!-- Desktop AI Engineering Harness Pipeline Preview -->
				<div class="lg:col-span-5 hidden lg:block">
					<div class="border border-border-grid bg-card-bg rounded-xl p-6 relative overflow-hidden backdrop-blur-sm shadow-sm">
						<div class="relative z-10">
							<div class="flex items-center justify-between border-b border-border-grid pb-3.5 mb-5">
								<span class="text-sm font-semibold text-text-main">
									AI Engineering Harness
								</span>
								<span class="text-xs text-text-body">
									Delivery Pipeline
								</span>
							</div>

							<div class="relative flex flex-col gap-3">
								{#each harnessStages as stage, idx}
									<div class="relative flex items-stretch gap-3.5">
										<div class="flex flex-col items-center shrink-0">
											<div
												class="w-9 h-9 rounded flex items-center justify-center font-mono text-xs font-semibold border {stage.variant === 'primary'
													? 'bg-primary text-on-primary border-primary'
													: stage.variant === 'tertiary'
														? 'bg-tertiary-container text-on-tertiary-container border-tertiary/40'
														: 'bg-primary-container text-on-primary-container border-primary/30'}"
											>
												{stage.num}
											</div>
											{#if idx < harnessStages.length - 1}
												<div class="w-px flex-grow bg-border-grid mt-1.5 -mb-1.5"></div>
											{/if}
										</div>

										<div
											class="flex-1 rounded-lg border px-4 py-3 flex items-center justify-between gap-3 {stage.variant === 'primary'
												? 'bg-primary-container/60 border-primary/50'
												: 'bg-bg-primary/70 border-border-grid'}"
										>
											<div class="text-left">
												<div class="text-sm font-semibold text-text-main">
													{stage.title}
												</div>
												<p class="text-xs text-text-body mt-0.5">
													{stage.detail}
												</p>
											</div>
											<span
												class="text-xs font-medium px-2.5 py-0.5 rounded border shrink-0 {stage.variant === 'primary'
													? 'bg-primary text-on-primary border-primary'
													: stage.variant === 'tertiary'
														? 'bg-tertiary-container text-on-tertiary-container border-tertiary/30'
														: 'bg-bg-secondary text-primary border-border-grid'}"
											>
												{stage.status}
											</span>
										</div>
									</div>
								{/each}
							</div>

							<div class="mt-5 pt-3.5 border-t border-border-grid flex items-center justify-between text-xs text-text-body">
								<span>Est. 2010 · Prague</span>
								<span>Deterministic guardrails</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- SECTION 01: THE AI PARADOX (FAST, GOOD, CHEAP) -->
		<section id="philosophy" class="max-w-7xl mx-auto px-6 py-14 md:py-20 border-b border-border-grid transition-colors duration-400">
			<div class="flex flex-col gap-8">
				<!-- Editorial Intro -->
				<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
					<div class="lg:col-span-6 flex flex-col gap-3 text-left">
						<div class="text-xs font-semibold text-primary uppercase tracking-wider">
							01 · The AI Paradox
						</div>
						<h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-text-main leading-[1.15] transition-colors duration-300">
							Fast. Good. Cheap.<br />
							<span class="text-primary font-semibold">You can only choose two.</span>
						</h2>
					</div>
					<div class="lg:col-span-6 text-text-body text-base space-y-3 leading-relaxed text-left">
						<p>
							AI finally makes generating code fast and cheap. Without architectural discipline, however, it simply accelerates fragile debt—systems that look complete in a demo and collapse under enterprise governance, scale, or change.
						</p>
						<p>
							At <span class="text-text-main font-semibold">stereoIT</span>, we reject hype-driven shortcuts. We combine AI velocity with rigorous engineering so leadership teams get <span class="text-primary font-semibold">Speed and Quality</span>—software engineered to withstand audits, growth, and long-term ownership.
						</p>
					</div>
				</div>

				<!-- The AI Paradox Matrix (Enlarged Desktop Layout) -->
				<div class="border border-border-grid bg-card-bg rounded-xl p-6 sm:p-8 lg:p-10 relative overflow-hidden backdrop-blur-sm shadow-sm">
					<div class="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-border-grid">
						<h3 class="text-base font-semibold text-text-main">
							The AI Paradox Matrix
						</h3>
						<span class="text-xs text-text-body">
							Delivery Tradeoff Geometry
						</span>
					</div>

					<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
						<!-- Large Equilateral Triangle SVG -->
						<div class="lg:col-span-7 flex justify-center items-center py-1">
							<svg
								aria-label="The AI Paradox Matrix equilateral triangle comparing Fast, Cheap, and Good"
								class="w-full max-w-[500px] h-auto"
								role="img"
								viewBox="0 0 520 420"
							>
								<circle
									cx="260"
									cy="240"
									r="165"
									fill="none"
									stroke="var(--token-color-border-grid)"
									stroke-dasharray="5 5"
									stroke-width="1.25"
								/>
								<polygon
									points="260,55 85,358 435,358"
									fill="var(--token-color-bg-primary)"
									fill-opacity="0.65"
									stroke="var(--token-color-border-grid)"
									stroke-width="1.75"
								/>
								<polygon
									points="260,55 435,358 315,290 260,155"
									fill="var(--token-color-primary)"
									fill-opacity="0.16"
								/>
								<line
									x1="260"
									y1="55"
									x2="435"
									y2="358"
									stroke="var(--token-color-primary)"
									stroke-width="4.5"
									stroke-linecap="round"
								/>
								<circle cx="260" cy="55" r="7" fill="var(--token-color-primary)" />
								<circle cx="85" cy="358" r="7" fill="var(--token-color-text-body)" />
								<circle cx="435" cy="358" r="7" fill="var(--token-color-primary)" />

								<text
									x="260"
									y="30"
									text-anchor="middle"
									fill="var(--token-color-text-main)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="14"
									font-weight="700"
									letter-spacing="1.5"
								>FAST</text>
								<text
									x="78"
									y="392"
									text-anchor="middle"
									fill="var(--token-color-text-main)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="14"
									font-weight="700"
									letter-spacing="1.5"
								>CHEAP</text>
								<text
									x="442"
									y="392"
									text-anchor="middle"
									fill="var(--token-color-primary)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="14"
									font-weight="700"
									letter-spacing="1.5"
								>GOOD</text>

								<text
									x="375"
									y="185"
									text-anchor="start"
									fill="var(--token-color-primary)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="600"
									letter-spacing="0.5"
									transform="rotate(60 375 185)"
								>stereoIT path</text>

								<text
									x="245"
									y="264"
									text-anchor="middle"
									fill="var(--token-color-text-body)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="500"
								>Constraint</text>
								<text
									x="245"
									y="282"
									text-anchor="middle"
									fill="var(--token-color-text-body)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="500"
								>boundary</text>
							</svg>
						</div>

						<!-- Readable Callout Cards -->
						<div class="lg:col-span-5 flex flex-col gap-4 text-left">
							<div class="p-5 rounded-lg bg-primary-container/70 border border-primary/50 shadow-sm">
								<div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
									<span class="text-xs font-semibold text-primary uppercase tracking-wider">
										Fast + Good
									</span>
									<span class="px-2 py-0.5 rounded bg-primary text-on-primary text-xs font-medium">
										stereoIT Standard
									</span>
								</div>
								<h4 class="text-lg font-bold text-text-main mb-1">
									Curated AI Engineering
								</h4>
								<p class="text-sm text-text-body leading-relaxed">
									Spec-driven delivery uniting senior architectural judgment with deterministic AI harnesses and verification.
								</p>
							</div>

							<div class="p-5 rounded-lg bg-bg-primary/70 border border-border-grid">
								<div class="text-xs font-semibold text-red-500 uppercase tracking-wider mb-1.5">
									Fast + Cheap
								</div>
								<h4 class="text-base font-bold text-text-main mb-1">
									Vibe-Coded Debt
								</h4>
								<p class="text-sm text-text-body leading-relaxed">
									Unstructured AI output creates convincing prototypes that fracture under security, compliance, and scale.
								</p>
							</div>

							<div class="p-5 rounded-lg bg-bg-primary/70 border border-border-grid">
								<div class="text-xs font-semibold text-text-body uppercase tracking-wider mb-1.5">
									Good + Cheap
								</div>
								<h4 class="text-base font-bold text-text-main mb-1">
									The Myth
								</h4>
								<p class="text-sm text-text-body leading-relaxed">
									Enterprise-grade reliability always requires deliberate design, context curation, and experienced oversight.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- SECTION 02: CAPABILITIES (GREENFIELD & BROWNFIELD) -->
		<section id="capabilities" class="max-w-7xl mx-auto px-6 py-14 md:py-20 border-b border-border-grid transition-colors duration-400">
			<div class="flex flex-col gap-3 mb-10 text-left">
				<div class="text-xs font-semibold text-primary uppercase tracking-wider">
					02 · Capabilities
				</div>
				<h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-text-main transition-colors duration-400">
					Greenfield Foundations. <span class="text-primary">Brownfield Modernization.</span>
				</h2>
				<p class="text-text-body max-w-2xl text-base leading-relaxed transition-colors duration-400">
					Whether you are launching an AI-native platform from zero or integrating AI safely into mission-critical legacy estates, we establish the architecture, context, and infrastructure required for predictable delivery.
				</p>
			</div>

			<!-- 2-Card Grid -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
				<div class="group border border-border-grid bg-card-bg rounded-xl p-7 lg:p-8 relative overflow-hidden backdrop-blur-sm hover:border-primary/40 hover:bg-bg-secondary/40 transition-all duration-300 flex flex-col justify-between min-h-[300px]">
					<div>
						<div class="flex items-center justify-between mb-5">
							<span class="text-xs font-semibold text-primary uppercase tracking-wider">Greenfield</span>
							<span class="font-mono text-sm font-semibold text-text-body/50">01</span>
						</div>
						<h3 class="text-2xl font-bold text-text-main mb-3 group-hover:text-primary transition-colors duration-200">
							Greenfield AI-Native Systems
						</h3>
						<p class="text-text-body leading-relaxed text-base">
							Launching a new product or enterprise capability is a rare chance to build it right for the AI era. We architect clean, spec-driven systems with structured context layers, agentic workflows, and cloud infrastructure engineered for governance, security, and long-term scale from day one.
						</p>
					</div>

					<div class="mt-6 flex flex-wrap gap-2 text-xs text-text-body">
						<span class="px-2.5 py-1 border border-border-grid bg-bg-secondary/60 rounded">Spec-driven design</span>
						<span class="px-2.5 py-1 border border-border-grid bg-bg-secondary/60 rounded">Agent harnesses</span>
						<span class="px-2.5 py-1 border border-border-grid bg-bg-secondary/60 rounded">AI infrastructure</span>
					</div>
				</div>

				<div class="group border border-border-grid bg-card-bg rounded-xl p-7 lg:p-8 relative overflow-hidden backdrop-blur-sm hover:border-primary/40 hover:bg-bg-secondary/40 transition-all duration-300 flex flex-col justify-between min-h-[300px]">
					<div>
						<div class="flex items-center justify-between mb-5">
							<span class="text-xs font-semibold text-primary uppercase tracking-wider">Brownfield</span>
							<span class="font-mono text-sm font-semibold text-text-body/50">02</span>
						</div>
						<h3 class="text-2xl font-bold text-text-main mb-3 group-hover:text-primary transition-colors duration-200">
							Brownfield Modernization &amp; AI Integration
						</h3>
						<p class="text-text-body leading-relaxed text-base">
							Most enterprise value lives inside established systems that cannot afford disruption. We turn complex existing codebases into AI-ready assets—curating domain context, establishing automated evals and guardrails, and introducing AI workflows safely with zero operational downtime.
						</p>
					</div>

					<div class="mt-6 flex flex-wrap gap-2 text-xs text-text-body">
						<span class="px-2.5 py-1 border border-border-grid bg-bg-secondary/60 rounded">Context layers</span>
						<span class="px-2.5 py-1 border border-border-grid bg-bg-secondary/60 rounded">Evals &amp; guardrails</span>
						<span class="px-2.5 py-1 border border-border-grid bg-bg-secondary/60 rounded">Zero-downtime evolution</span>
					</div>
				</div>
			</div>
		</section>

		<!-- SECTION 03: SPEC-DRIVEN DEVELOPMENT & 4-PILLAR FLOORPLAN -->
		<section id="architecture" class="max-w-7xl mx-auto px-6 py-14 md:py-20 border-b border-border-grid transition-colors duration-400">
			<div class="flex flex-col gap-10">
				<!-- Top Editorial + Quote Split -->
				<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start text-left">
					<div class="lg:col-span-6 flex flex-col gap-4">
						<div class="text-xs font-semibold text-primary uppercase tracking-wider">
							03 · Spec-Driven Development
						</div>
						<h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-text-main leading-[1.15]">
							Implementation Is Cheap.<br />
							<span class="text-primary">Specification Is the Craft.</span>
						</h2>
						<div class="border-l-4 border-primary pl-5 py-1 mt-1">
							<blockquote class="text-lg sm:text-xl italic font-serif text-text-main leading-relaxed">
								"The goal of software architecture is to minimize the human effort required to build and maintain the required system."
							</blockquote>
							<cite class="text-xs text-primary font-medium not-italic block mt-2">— Robert C. Martin, Clean Architecture</cite>
						</div>
					</div>

					<div class="lg:col-span-6 text-text-body text-base space-y-4 leading-relaxed lg:pt-6">
						<p>
							If you know how to build the harness, generating implementation code is no longer the bottleneck. <span class="text-text-main font-semibold">Design and specification are now the core ingredient</span>—defining intent, boundaries, invariants, and verification criteria with clarity before agents execute.
						</p>
						<p>
							Vibe coding will take an initiative only so far before entropy takes over. Curated, spec-driven AI engineering delivers production results—and keeps delivering quarter after quarter without accumulating unmanageable complexity.
						</p>
						<p>
							That discipline stands directly on top of our software engineering experience since <span class="text-text-main font-semibold">2010</span>—combining proven distributed systems design, clean architecture, and domain modeling with modern AI tooling.
						</p>
					</div>
				</div>

				<!-- Spec-Driven Architecture Floorplan -->
				<div class="border border-border-grid bg-card-bg rounded-xl p-6 sm:p-8 lg:p-10 relative overflow-hidden backdrop-blur-sm shadow-sm text-left">
					<div class="flex flex-wrap items-center justify-between gap-2 pb-5 mb-8 border-b border-border-grid">
						<h3 class="text-base font-semibold text-text-main">
							Spec-Driven Architecture
						</h3>
						<span class="text-xs text-text-body">
							Four Core Pillars
						</span>
					</div>

					<div class="relative max-w-5xl mx-auto">
						<div class="grid grid-cols-1 md:grid-cols-2 border border-border-grid rounded-lg overflow-hidden bg-bg-primary/65">
							<!-- Room 01 -->
							<div class="min-h-[156px] lg:min-h-[172px] p-7 lg:p-8 md:pr-16 lg:pr-20 border-b border-border-grid md:border-r flex flex-col justify-between">
								<div class="flex items-center justify-between gap-2 mb-4">
									<span class="font-mono text-xs text-primary font-semibold">01</span>
									<span class="text-xs text-text-body">Intent</span>
								</div>
								<div>
									<h4 class="text-xl font-bold text-text-main leading-tight mb-1.5">
										Specification &amp; Design
									</h4>
									<p class="text-sm text-text-body leading-relaxed max-w-xs">
										Clear contracts, domain boundaries, and acceptance criteria before a single line is generated.
									</p>
								</div>
							</div>

							<!-- Room 02 -->
							<div class="min-h-[156px] lg:min-h-[172px] p-7 lg:p-8 md:pl-16 lg:pl-20 border-b border-border-grid flex flex-col justify-between">
								<div class="flex items-center justify-between gap-2 mb-4">
									<span class="font-mono text-xs text-primary font-semibold">02</span>
									<span class="text-xs text-text-body">System</span>
								</div>
								<div>
									<h4 class="text-xl font-bold text-text-main leading-tight mb-1.5">
										Context &amp; Harness
									</h4>
									<p class="text-sm text-text-body leading-relaxed max-w-xs">
										Structured repository rules, architectural memory, tool integrations, and execution harnesses.
									</p>
								</div>
							</div>

							<!-- Room 03 -->
							<div class="min-h-[156px] lg:min-h-[172px] p-7 lg:p-8 md:pr-16 lg:pr-20 border-b md:border-b-0 md:border-r border-border-grid flex flex-col justify-between">
								<div class="flex items-center justify-between gap-2 mb-4">
									<span class="font-mono text-xs text-primary font-semibold">03</span>
									<span class="text-xs text-text-body">Control</span>
								</div>
								<div>
									<h4 class="text-xl font-bold text-text-main leading-tight mb-1.5">
										Verification &amp; Evals
									</h4>
									<p class="text-sm text-text-body leading-relaxed max-w-xs">
										Automated checks, regression suites, and enterprise guardrails that keep quality deterministic.
									</p>
								</div>
							</div>

							<!-- Room 04 -->
							<div class="min-h-[156px] lg:min-h-[172px] p-7 lg:p-8 md:pl-16 lg:pl-20 flex flex-col justify-between">
								<div class="flex items-center justify-between gap-2 mb-4">
									<span class="font-mono text-xs text-primary font-semibold">04</span>
									<span class="text-xs text-text-body">Heritage</span>
								</div>
								<div>
									<h4 class="text-xl font-bold text-text-main leading-tight mb-1.5">
										Engineering Foundations
									</h4>
									<p class="text-sm text-text-body leading-relaxed max-w-xs">
										Over 15 years of production software architecture and systems stewardship since 2010.
									</p>
								</div>
							</div>
						</div>

						<!-- Prominent Central Seal (Desktop) -->
						<div class="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[108px] h-[108px] rounded-full bg-primary border-4 border-bg-primary items-center justify-center shadow-md text-center p-2 z-10">
							<span class="text-xs font-bold text-on-primary uppercase tracking-wide leading-tight">
								Durable<br />System
							</span>
						</div>

						<!-- Mobile Seal Indicator -->
						<div class="flex md:hidden justify-center mt-4">
							<span class="px-4 py-1.5 rounded-full bg-primary text-on-primary text-xs font-semibold uppercase tracking-wide">
								Durable System
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- SECTION 04: SENIOR LEVERAGE & LIFECYCLE ROI -->
		<section class="max-w-7xl mx-auto px-6 py-14 md:py-20 border-b border-border-grid transition-colors duration-400">
			<div class="flex flex-col gap-8">
				<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end text-left">
					<div class="lg:col-span-6 flex flex-col gap-3">
						<div class="text-xs font-semibold text-primary uppercase tracking-wider">
							04 · Senior Leverage &amp; ROI
						</div>
						<h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-text-main leading-[1.15]">
							Output Without <span class="text-primary">Organizational Bloat.</span>
						</h2>
					</div>
					<div class="lg:col-span-6 text-text-body text-base space-y-3 leading-relaxed">
						<p>
							The economics of software delivery have fundamentally shifted. One senior AI-native engineer equipped with clear specifications, curated context, and automated verification now routinely outperforms traditional multi-person teams—with sharper accountability, faster decisions, and a fraction of the coordination overhead.
						</p>
						<p>
							For executives and enterprise partners, that means lower execution risk and compounding return on investment: predictable delivery costs that stay linear as your system matures, rather than stalling under runaway rework.
						</p>
					</div>
				</div>

				<!-- Lifecycle ROI Chart -->
				<div class="border border-border-grid bg-card-bg rounded-xl p-6 sm:p-8 lg:p-10 relative overflow-hidden backdrop-blur-sm shadow-sm">
					<div class="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-border-grid">
						<h3 class="text-base font-semibold text-text-main">
							Lifecycle Cost &amp; Effort Trajectory
						</h3>
						<span class="text-xs text-text-body">
							Unstructured AI vs. Curated Engineering
						</span>
					</div>

					<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
						<div class="lg:col-span-8">
							<svg
								aria-label="Lifecycle cost chart comparing Vibe Coding against Curated Spec-Driven Engineering"
								class="w-full h-[250px] sm:h-[300px]"
								role="img"
								viewBox="0 0 680 340"
							>
								<line x1="70" y1="50" x2="640" y2="50" stroke="var(--token-color-border-grid)" stroke-dasharray="5 5" stroke-width="1" />
								<line x1="70" y1="110" x2="640" y2="110" stroke="var(--token-color-border-grid)" stroke-dasharray="5 5" stroke-width="1" />
								<line x1="70" y1="170" x2="640" y2="170" stroke="var(--token-color-border-grid)" stroke-dasharray="5 5" stroke-width="1" />
								<line x1="70" y1="230" x2="640" y2="230" stroke="var(--token-color-border-grid)" stroke-dasharray="5 5" stroke-width="1" />

								<line x1="70" y1="30" x2="70" y2="290" stroke="var(--token-color-text-main)" stroke-width="1.5" />
								<line x1="70" y1="290" x2="640" y2="290" stroke="var(--token-color-text-main)" stroke-width="1.5" />

								<text
									x="24"
									y="160"
									text-anchor="middle"
									transform="rotate(-90 24 160)"
									fill="var(--token-color-text-main)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="600"
								>Total Cost / Effort</text>

								<text
									x="355"
									y="326"
									text-anchor="middle"
									fill="var(--token-color-text-main)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="600"
								>System Lifecycle / Time</text>

								<path
									d="M 70 260 C 220 255, 390 215, 615 48 L 615 204 C 420 212, 220 220, 70 225 Z"
									fill="var(--token-color-primary)"
									fill-opacity="0.06"
								/>

								<path
									d="M 70 260 C 220 255, 390 215, 615 48"
									fill="none"
									stroke="#e11d48"
									stroke-width="2.75"
									stroke-dasharray="7 5"
								/>
								<circle cx="615" cy="48" r="6" fill="#e11d48" />

								<path
									d="M 70 225 C 220 220, 420 212, 615 204"
									fill="none"
									stroke="var(--token-color-primary)"
									stroke-width="3.5"
									stroke-linecap="round"
								/>
								<circle cx="615" cy="204" r="6" fill="var(--token-color-primary)" />

								<text
									x="82"
									y="214"
									fill="var(--token-color-primary)"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="600"
								>Spec &amp; harness setup</text>
								<text
									x="82"
									y="278"
									fill="#e11d48"
									font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif"
									font-size="12"
									font-weight="600"
								>Fast initial demo</text>
							</svg>
						</div>

						<!-- Non-overlapping Callout Cards -->
						<div class="lg:col-span-4 flex flex-col gap-4 text-left">
							<div class="p-5 rounded-lg bg-red-500/8 border border-red-500/35">
								<div class="flex items-center gap-2 mb-1.5">
									<span class="w-4 border-t-2 border-dashed border-red-500 inline-block"></span>
									<span class="text-xs font-semibold text-red-500 uppercase tracking-wider">
										Unstructured AI
									</span>
								</div>
								<h4 class="text-base font-bold text-text-main mb-1">
									Vibe Coding (Unstructured AI)
								</h4>
								<p class="text-sm text-text-body leading-relaxed">
									Fast first impression followed by compounding rework, fragile regressions, and architectural drag.
								</p>
							</div>

							<div class="p-5 rounded-lg bg-primary-container/70 border border-primary/50">
								<div class="flex items-center gap-2 mb-1.5">
									<span class="w-4 h-[3px] bg-primary inline-block rounded-full"></span>
									<span class="text-xs font-semibold text-primary uppercase tracking-wider">
										stereoIT Standard
									</span>
								</div>
								<h4 class="text-base font-bold text-text-main mb-1">
									Curated Spec-Driven Engineering
								</h4>
								<p class="text-sm text-text-body leading-relaxed">
									Linear effort, deterministic verification, and senior leverage that continues delivering over time.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- SECTION 05: CONTACT -->
		<section id="contact" class="max-w-7xl mx-auto px-6 py-14 md:py-20">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
				<div class="lg:col-span-6 flex flex-col gap-6 text-left">
					<div class="text-xs font-semibold text-primary uppercase tracking-wider">
						05 · Contact
					</div>
					<h2 class="text-3xl sm:text-5xl font-bold tracking-tight text-text-main leading-[1.1]">
						Let’s start a <span class="text-primary">conversation.</span>
					</h2>
					<p class="text-text-body text-base max-w-xl leading-relaxed">
						Whether you are exploring AI-native engineering for a new initiative, modernizing an existing platform, or seeking an experienced partner to advise your leadership team—reach out in whatever way works best for you.
					</p>

					<div class="flex flex-col gap-3 text-sm">
						<a
							href="mailto:info@stereoit.com"
							onclick={() => trackEvent('contact_email_click')}
							class="flex items-center gap-2.5 text-text-body hover:text-primary transition-colors duration-200"
						>
							<span class="text-primary font-semibold w-14">Email</span> info@stereoit.com
						</a>
						<a
							href="tel:+420776763478"
							onclick={() => trackEvent('contact_phone_click')}
							class="flex items-center gap-2.5 text-text-body hover:text-primary transition-colors duration-200"
						>
							<span class="text-primary font-semibold w-14">Phone</span> +420 776 763 478
						</a>
					</div>
				</div>

				<!-- Open-ended intake form -->
				<div class="lg:col-span-6 border border-border-grid bg-card-bg rounded-xl p-7 lg:p-8 text-left relative overflow-hidden backdrop-blur-sm shadow-sm">
					{#if formSubmitted}
						<div class="py-10 text-center flex flex-col items-center gap-4">
							<div class="w-11 h-11 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-lg text-primary font-bold">
								✓
							</div>
							<h3 class="text-xl font-bold text-text-main">Message Received</h3>
							<p class="text-text-body text-sm leading-relaxed max-w-sm mx-auto">
								Thank you for reaching out. We will review your note and get back to you promptly to continue the conversation.
							</p>
							<button
								onclick={resetForm}
								class="mt-2 text-xs font-semibold text-primary border-b border-primary/30 pb-0.5 hover:text-text-main hover:border-text-main transition-all duration-200"
							>
								Send Another Message
							</button>
						</div>
					{:else}
						<form onsubmit={handleFormSubmit} class="space-y-5">
							<div class="border-b border-border-grid pb-3.5">
								<h3 class="text-lg font-bold text-text-main leading-tight">Get in Touch</h3>
								<p class="text-xs text-text-body mt-1">Tell us briefly what you have in mind.</p>
							</div>

							<div class="flex flex-col gap-4">
								<div>
									<label for="name" class="block text-xs font-medium text-text-main mb-1.5">Full Name</label>
									<input
										type="text"
										id="name"
										bind:value={formName}
										placeholder="e.g. Robert Smol"
										required
										class="w-full bg-bg-primary/60 border border-border-grid rounded px-3.5 py-2.5 text-sm text-text-main placeholder-text-body/40 focus:border-primary focus:outline-none transition-colors duration-200"
									/>
								</div>

								<div>
									<label for="email" class="block text-xs font-medium text-text-main mb-1.5">Email Address</label>
									<input
										type="email"
										id="email"
										bind:value={formEmail}
										placeholder="e.g. name@company.com"
										required
										class="w-full bg-bg-primary/60 border border-border-grid rounded px-3.5 py-2.5 text-sm text-text-main placeholder-text-body/40 focus:border-primary focus:outline-none transition-colors duration-200"
									/>
								</div>

								<div>
									<label for="desc" class="block text-xs font-medium text-text-main mb-1.5">Message / Project Context</label>
									<textarea
										id="desc"
										bind:value={formDesc}
										placeholder="Share a quick note about your initiative, challenge, or how we can help..."
										rows="4"
										class="w-full bg-bg-primary/60 border border-border-grid rounded px-3.5 py-2.5 text-sm text-text-main placeholder-text-body/40 focus:border-primary focus:outline-none transition-colors duration-200 resize-none"
									></textarea>
								</div>
							</div>

							<!-- Honeypot field for basic spam filtering -->
							<div class="hidden" aria-hidden="true">
								<label for="website">Website</label>
								<input
									type="text"
									id="website"
									name="website"
									bind:value={formWebsite}
									tabindex="-1"
									autocomplete="off"
								/>
							</div>

							{#if formError}
								<p role="alert" class="text-xs text-red-500 border border-red-500/30 bg-red-500/10 rounded px-3 py-2 leading-relaxed">
									{formError}
								</p>
							{/if}

							<button
								type="submit"
								disabled={formSubmitting}
								class="w-full py-3 rounded bg-primary text-on-primary text-sm font-semibold hover:bg-text-main hover:text-bg-primary transition-all duration-200 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
							>
								{formSubmitting ? 'Sending Message...' : 'Get in Touch'}
							</button>
						</form>
					{/if}
				</div>
			</div>
		</section>
	</main>

	<!-- Footer -->
	<footer class="border-t border-border-grid py-8 px-6 mt-auto transition-colors duration-400">
		<div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-text-body">
			<div class="flex flex-col gap-1 text-center md:text-left">
				<div class="text-text-main font-medium">
					&copy; {new Date().getFullYear()} stereoIT s.r.o. All rights reserved.
				</div>
				<div>
					AI Engineering &amp; Digital Architecture · Est. 2010 — Prague, Czech Republic
				</div>
			</div>

			<!-- Theme Segmented Toggle Widget -->
			<div class="flex items-center gap-2">
				<span class="text-xs text-text-body/80">Theme</span>
				<div class="flex items-center rounded border border-border-grid bg-bg-secondary p-0.5 transition-colors duration-300 shrink-0">
					<button
						onclick={() => selectTheme('system')}
						class="px-3 py-1 rounded text-xs whitespace-nowrap transition-all duration-200 {activeTheme === 'system' ? 'bg-primary text-on-primary font-semibold shadow-sm' : 'text-text-body hover:text-text-main'}"
					>
						AUTO
					</button>
					<button
						onclick={() => selectTheme('option-a')}
						class="px-3 py-1 rounded text-xs whitespace-nowrap transition-all duration-200 {activeTheme === 'option-a' ? 'bg-primary text-on-primary font-semibold shadow-sm' : 'text-text-body hover:text-text-main'}"
					>
						DARK SAGE
					</button>
					<button
						onclick={() => selectTheme('option-b')}
						class="px-3 py-1 rounded text-xs whitespace-nowrap transition-all duration-200 {activeTheme === 'option-b' ? 'bg-primary text-on-primary font-semibold shadow-sm' : 'text-text-body hover:text-text-main'}"
					>
						TERRACOTTA
					</button>
				</div>
			</div>

			<div class="flex gap-6 font-medium">
				<a href="#philosophy" class="hover:text-text-main transition-colors duration-200">Philosophy</a>
				<a href="#capabilities" class="hover:text-text-main transition-colors duration-200">Capabilities</a>
				<a href="#contact" class="hover:text-text-main transition-colors duration-200">Contact</a>
			</div>
		</div>
	</footer>
</div>

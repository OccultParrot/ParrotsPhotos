<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import {routes} from '#lib/config.ts';
	import type { LayoutProps } from './$types';

	import Sidebar from '#lib/components/sidebar.svelte';

    let { children } = $props();
</script>

{#snippet home()}
    <a href="/" class="text-[var(--text-primary)]">Home</a>
{/snippet}

{#snippet gallery()}
    <a href="/gallery" class="text-[var(--text-primary)]">Gallery</a>
{/snippet}

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Sidebar items={routes} tabPosition="top" tabOptions>
    {#snippet item(route)}
        <a
            href={route.route}
            class="text-[var(--text-secondary)] hover:text-[var(--dark)] transition-colors duration-300"
        >
            {route.name}
        </a>
    {/snippet}
</Sidebar>

{@render children()}
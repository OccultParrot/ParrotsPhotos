<script lang="ts" generics="T">
    import { ChevronRight, AlignVerticalJustifyStart, AlignVerticalJustifyCenter, AlignVerticalJustifyEnd } from '@lucide/svelte';
    import type { Snippet } from 'svelte';
    import type { SidebarProps, TabPosition } from '../types';

    let { items, item, defaultOpen = false, tabPosition = 'top', tabOptions = false }: SidebarProps<T> = $props();

    const tabPosButtonClasses: string = "rounded-md p-2 cursor-pointer bg-[var(--light)] hover:bg-[var(--text-secondary)] transition duration-400";

    const tabPositions: { position: TabPosition, Icon: typeof ChevronRight }[] = [
        { position: 'top', Icon: AlignVerticalJustifyStart },
        { position: 'middle', Icon: AlignVerticalJustifyCenter },
        { position: 'bottom', Icon: AlignVerticalJustifyEnd },
    ];

    const translatePosition = ( position: TabPosition | null ): string => {
        if (position == 'middle')
            return 'top-1/2 -translate-y-1/2';
        else if (position == 'bottom')
            return 'top-full -translate-y-[150%]';
        else
            return 'top-0 translate-y-1/2';
    }

    let open = $state(defaultOpen);

    let sidebarTabPosition = $state<TabPosition>(tabPosition);
</script>

<!-- Function to render the content of the sidebar -->
{#snippet sidebarListContent( content: Snippet, autoClose: boolean = true )}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
    <li class="mt-2" onclick={ autoClose ? () => (open = false) : undefined }>
        {@render content()}
    </li>
{/snippet}

<!-- Overlay that darkens the rest of the screen when sidebar is open -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
    class="fixed inset-0 bg-yellow-950 transition-all duration-800 {open ? 'opacity-20 z-40' : 'opacity-0 z-0 pointer-events-none'}"
    onclick={ () => (open = false) }
></div>

<!-- Sidebar content -->
<div
    class="fixed left-0 top-0 h-full bg-[var(--primary)] shadow-lg z-50 transition-all duration-800 ease-in-out w-64 {open ? 'translate-x-0' : '-translate-x-full'}"
>
    <div class="p-4 flex flex-col h-full justify-between">
        <div>
            <h2 class="text-[var(--text-primary)] text-xl font-bold mb-4">Sidebar</h2>
            <ul>
                {#each items ?? [] as entry}
                    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
                    <li class="mt-2" onclick={ () => (open = false) }>
                        {@render item(entry)}
                    </li>
                {/each}
            </ul>
        </div>

        <div>
            <div class="mt-4 text-[var(--text-secondary)] flex flex-col items-center text-sm">
                <p>Made by <a class="font-semibold text-[var(--text-primary)]" target="_blank"
                              rel="noopener noreferrer" href="https://github.com/OccultParrot">OccultParrot</a></p>
                <a href="https://github.com/OccultParrot/ParrotsPhotos" target="_blank" rel="noopener noreferrer"
                   class="text-[var(--text-secondary)] italic"> Source Code</a>
            </div>

            <!-- Buttons for changing sidebar position -->
            <ul class="{tabOptions ? '' : 'hidden'} mt-4 flex flex-row justify-between">
                {#each tabPositions as { position, Icon }}
                    {#snippet positionButton()}
                        <button class={ tabPosButtonClasses } onclick={ () => (sidebarTabPosition = position) }>
                            <Icon />
                        </button>
                    {/snippet}
                    {@render sidebarListContent(positionButton, false)}
                {/each}
            </ul>
        </div>
    </div>
</div>

<!-- Sidebar toggle button that follows the sidebar -->
<div
    class="fixed {translatePosition(sidebarTabPosition)} z-50 transition-all duration-800 {open ? 'left-64' : 'left-0'}"
>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div
        class="bg-[var(--light)] hover:bg-[var(--text-secondary)] transition duration-300 p-2 rounded-r-md cursor-pointer shadow-md"
        onclick={ () => (open = !open) }
    >
        <ChevronRight
            class="transition-all duration-300"
            style="transform: rotate({open ? 0 : 180}deg); transition: transform 300ms;"
        />
    </div>
</div>
<script lang="ts">
    const heights = [400, 450, 600, 750, 800];

    function heightFor(i: number) {
        const x = Math.sin(i + 1) * 10000;
        return heights[Math.floor((x - Math.floor(x)) * heights.length)];
    }
</script>

{#snippet photoCard(href:string, alt:string)}
    <!-- Photo Snippet -->
    <li class="mb-4 break-inside-avoid">
        <img class="block w-full h-auto" src={href} alt={alt} />
    </li>
{/snippet}

<div class="sticky top-0 flex flex-col h-[33.333vh] items-center justify-center">
    <h1 class="text-4xl font-bold text-[var(--text-primary)]">My Photos</h1>
    <p class="mt-4 text-lg text-[var(--text-secondary)]">Behold, my masterpieces</p>
</div>

<ul class="relative z-10 bg-[var(--primary)]/50 backdrop-blur-md columns-2 md:columns-4 xl:columns-6 gap-4 p-4">
    {#each { length: 40 } as _, i}
        {@render photoCard(`https://picsum.photos/seed/${i}/600/${heightFor(i)}`, "placeholder")}
    {/each}
</ul>
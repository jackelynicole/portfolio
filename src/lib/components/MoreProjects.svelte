<script lang="ts">
    import { page } from '$app/state';
    import { projects, type Project } from '../data/projects';

    const COUNT = 2;

    const currentSlug = $derived(page.url.pathname.split('/')[2]);

    let picks = $state<Project[]>([]);

    $effect(() => {
        const pool = projects.filter((p) => p.slug !== currentSlug);

        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }

        picks = pool.slice(0, COUNT);
    });
</script>

{#if picks.length}
    <section class="border-t-[0.8px] border-[light-dark(#3c352a,#908f8a)]" aria-labelledby="more-work">
        <!-- <p id="more-work" class="pt-2 text-2xl text-[#3c352a] dark:text-[#cfcabd]">Case Studies</p> -->

        <!-- <ul class="py-4 grid grid-cols-2 gap-5 min-[601px]:gap-y-1 max-[600px]:grid-cols-1">
            {#each picks as project (project.slug)}
                <li class="text-lg/5 min-[601px]:row-span-3 min-[601px]:grid-rows-subgrid">
                    <p class="self-start text-sm font-extralight uppercase">{project.label}</p>
                    <p class="pt-1 self-end text-xl/7 font-medium">{project.name}</p>
                    <p class="self-start">{project.summary}</p>
                </li>
            {/each}
        </ul> -->
        <ul class="grid grid-cols-2 gap-5 py-4 min-[601px]:gap-y-1 max-[600px]:grid-cols-1">
            {#each picks as project (project.slug)}
                <li class="group relative grid text-lg/5 min-[601px]:row-span-3 min-[601px]:grid-rows-subgrid">
                    <p class="self-start text-sm font-extralight uppercase">{project.label}</p>
                    <p class="self-end pt-1 text-2xl/7 font-medium">
                        <a
                            href={`/work/${project.slug}`}
                            class="after:absolute after:inset-0 group-hover:underline"
                        >
                            {project.name}
                        </a>
                    </p>
                    <p class="self-start">{project.summary}</p>
                </li>
            {/each}
        </ul>
    </section>
{/if}
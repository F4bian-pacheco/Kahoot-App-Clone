<script lang="ts">
    let { onclick, children }: { onclick?: (event: MouseEvent) => void; children?: import('svelte').Snippet } = $props();
</script>

<button {onclick} class="px-6 py-2 w-full shadow-lg shadow-black/20 bg-[#46178f] hover:bg-[#5b2bb5] text-white font-bold rounded-lg text-base cursor-pointer active:scale-[.97] transition-colors">
    {@render children?.()}
</button>

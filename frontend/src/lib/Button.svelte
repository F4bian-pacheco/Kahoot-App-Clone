<script lang="ts">
    let { onclick, children }: { onclick?: (event: MouseEvent) => void; children?: import('svelte').Snippet } = $props();
</script>

<button {onclick} class="px-3 py-1 w-full shadow-lg shadow-gray-500/50 bg-black text-white rounded text-[15px] cursor-pointer active:scale-[.97]">
    {@render children?.()}
</button>

<script lang="ts">
    let { color, children }: { color: string; children?: import('svelte').Snippet } = $props();
</script>

<div class="w-1/2 text-white font-bold flex items-center text-3xl {color}">
    {@render children?.()}
</div>

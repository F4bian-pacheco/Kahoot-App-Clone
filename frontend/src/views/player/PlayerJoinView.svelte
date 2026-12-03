<script lang="ts">
    import Button from "../../lib/Button.svelte";
    import type { PlayerGame } from "../../service/player/player.svelte";
    import { push } from 'svelte-spa-router';

    let { game, onjoin }: { game: PlayerGame; onjoin?: () => void } = $props();

    let code = $state("");
    let name = $state("");
    let error = $state(false);

    function join() {
        if (code.trim() && name.trim()) {
            onjoin?.();
            game.join(code, name);
            error = false;
        } else {
            error = true;
        }
    }
</script>

<div class="bg-[#687FE5] min-h-screen w-full flex items-center justify-center relative">
    <button
        onclick={() => push('/')}
        class="absolute top-4 left-4 text-white/80 hover:text-white text-sm cursor-pointer"
    >
        ← Inicio
    </button>
    <div>
        <h2 class="text-white font-bold text-5xl text-center">Quiz</h2>
        <div class="flex gap-3 mt-10 items-center flex-col w-72">
            <input bind:value={code} type="text" placeholder="Game code" class="p-3 rounded-lg w-full text-gray-800 bg-white border-2 border-transparent focus:border-yellow-400 focus:outline-none text-center text-lg font-semibold" />
            <input bind:value={name} type="text" placeholder="Your name" class="p-3 rounded-lg w-full text-gray-800 bg-white border-2 border-transparent focus:border-yellow-400 focus:outline-none text-center text-lg" />
            <Button onclick={join}>Join game</Button>
        </div>
        {#if error}
            <p class="text-white">Please enter a valid game code and name.</p>
        {/if}
    </div>
</div>

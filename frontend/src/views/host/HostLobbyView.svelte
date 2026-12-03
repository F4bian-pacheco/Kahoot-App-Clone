<script lang="ts">
    import Button from "../../lib/Button.svelte";
    import PlayerNameCard from "../../lib/lobby/PlayerNameCard.svelte";
    import { type HostGame, hostState } from "../../service/host/host.svelte";

    let { game }: { game: HostGame } = $props();

    function start() {
        game.start();
    }
</script>

<div class="p-8 text-white">
    <div>
        <h2 class="text-4xl font-bold">Game Code: {hostState.gameCode}</h2>
        <p class="text-purple-200">Share this code with your friends to join the game!</p>
    </div>
    <div class="flex justify-end mb-6">
        <Button onclick={start}>Start Game</Button>
    </div>
    <div class="flex flex-wrap gap-2">
        {#each hostState.players as player (player.id)}
            <PlayerNameCard {player} />
        {:else}
            <p class="text-purple-200">No players have joined yet</p>
        {/each}
    </div>
</div>

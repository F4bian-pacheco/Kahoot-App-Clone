<script lang="ts">
    import Button from "../../lib/Button.svelte";
    import PlayerNameCard from "../../lib/lobby/PlayerNameCard.svelte";
    import { HostGame, players, gameCode } from "../../service/host/host";

    export let game: HostGame;

    function start() {
        game.start();
    }
</script>

<div class="p-8">
    <div>
        <h2 class="text-4xl font-bold">Game Code: {$gameCode}</h2>
        <p class="text-gray-600">Share this code with your friends to join the game!</p>
    </div>
    <div class="flex justify-end">
        <Button on:click={start}>Start Game</Button>
    </div>
    <div class="flex flex-wrap gap-2">
        {#each $players as player (player.id)}
            <PlayerNameCard {player} />
        {:else}
            <p class="text-black">No players have joined yet</p>
        {/each}
    </div>
</div>

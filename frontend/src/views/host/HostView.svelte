<script lang="ts">
    import type { Quiz } from "../../model/quiz";
    import { HostGame, state } from "../../service/host/host";
    import { GameState } from "../../service/net";
    import HostLobbyView from "./HostLobbyView.svelte";
    import HostPlayView from "./HostPlayView.svelte";
    import HostQuizListview from "./HostQuizListview.svelte";

    let game = new HostGame();
    let active = false;
    
    function onHost(event: { detail: Quiz }) {
        game.hostQuiz(event.detail.id);
        active = true
    }
    console.log("HostView loaded", state);

    let views: Record<GameState, any> = {
        [GameState.Lobby]: HostLobbyView,
        [GameState.Play]: HostPlayView,
        [GameState.Reveal]: HostPlayView
    }



</script>

{#if active}
    <svelte:component this={views[$state]} {game} />
{:else}
    <HostQuizListview on:host={onHost} />
{/if}


<script lang="ts">
    import type { Quiz } from "../../model/quiz";
    import { HostGame, hostState } from "../../service/host/host.svelte";
    import { GameState } from "../../service/net";
    import HostLobbyView from "./HostLobbyView.svelte";
    import HostPlayView from "./HostPlayView.svelte";
    import HostQuizListview from "./HostQuizListview.svelte";

    let game = new HostGame();
    let active = $state(false);
    
    function onHost(quiz: Quiz) {
        game.hostQuiz(quiz.id);
        active = true;
    }

    let views: Partial<Record<GameState, any>> = {
        [GameState.Lobby]: HostLobbyView,
        [GameState.Play]: HostPlayView,
        [GameState.Reveal]: HostPlayView
    };

    const View = $derived(views[hostState.state]);

</script>

{#if active}
    <View {game} />
{:else}
    <HostQuizListview onhost={onHost} />
{/if}

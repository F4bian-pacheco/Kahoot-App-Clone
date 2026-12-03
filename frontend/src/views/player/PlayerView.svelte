<script lang="ts">
    import { GameState } from "../../service/net";
    import { PlayerGame, playerState } from "../../service/player/player.svelte";
    import PlayerJoinView from "./PlayerJoinView.svelte";
    import PlayerLobbyView from "./PlayerLobbyView.svelte";
    import PlayerPlayView from "./PlayerPlayView.svelte";

    let game = new PlayerGame();
    let active = $state(false);

    function onJoin() {
        active = true;
    }

    let views: Partial<Record<GameState, any>> = {
        [GameState.Lobby]: PlayerLobbyView,
        [GameState.Play]: PlayerPlayView,
        [GameState.Reveal]: PlayerLobbyView
    };

    const View = $derived(views[playerState.state]);

</script>

{#if active}
    <View {game} />
{:else}
    <PlayerJoinView {game} onjoin={onJoin} />
{/if}

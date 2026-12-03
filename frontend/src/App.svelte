<script lang="ts">
    import Button from "./lib/Button.svelte";
    import QuizCard from "./lib/QuizCard.svelte";
    import type { Player, QuizQuestion } from "./model/quiz";
    import {
        GameState,
        NetService,
        PacketTypes,
        type ChangeGameStatePacket,
        type PlayerJoinPacket,
        type TickPacket,
    } from "./service/net";
    import HostView from "./views/host/HostView.svelte"
    import PlayerView from "./views/player/PlayerView.svelte";
    import Router from "svelte-spa-router";


    let routes = {
        '/': PlayerView,
        '/host': HostView
    }



</script>

<Router {routes} />

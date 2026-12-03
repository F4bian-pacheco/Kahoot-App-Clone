<script lang="ts">
    import HomeView from "./views/HomeView.svelte";
    import HostView from "./views/host/HostView.svelte";
    import PlayerView from "./views/player/PlayerView.svelte";
    import Router from "svelte-spa-router";

    let routes = {
        '/': HomeView,
        '/play': PlayerView,
        '/host': HostView,
        '*': HomeView,
    };
</script>

<Router {routes} />

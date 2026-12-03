<script lang="ts">
    import HostView from "./views/host/HostView.svelte";
    import PlayerView from "./views/player/PlayerView.svelte";
    import Router from "svelte-spa-router";

    let routes = {
        '/': PlayerView,
        '/host': HostView
    };
</script>

<Router {routes} />

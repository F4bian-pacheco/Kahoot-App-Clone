<script lang="ts">
    import { createEventDispatcher } from "svelte";
    import Button from "../../lib/Button.svelte";
    import type { PlayerGame } from "../../service/player/player";

    const dispatch = createEventDispatcher()

    let code:string ="";
    let name:string = "";
    let error:boolean = false;
    export let game: PlayerGame;

    function join(){
        if (code.trim() && name.trim()) {
            dispatch("join");
            game.join(code, name);
            error = false;
        }else{
            error = true;

        }
    }



</script>

<div class="bg-[#687FE5] min-h-screen w-full flex items-center justify-center">
    <div>
        <h2 class="text-white font-bold text-5xl text-center">Quiz</h2>
        <div class="flex gap-2 mt-10 items-center flex-col">
            <input bind:value={code} type="text" placeholder="game code" class="p-2 rounded" />
            <input bind:value={name} type="text" placeholder="name" class="p-2 rounded" />
            <Button on:click={join}>Join game</Button>
        </div>
        {#if error}
            <p class="text-white">Please enter a valid game code and name.</p>
        {/if}
    </div>
</div>

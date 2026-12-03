<script lang="ts">
    import type { PlayerGame } from "../../service/player/player";
    import { COLORS } from "../../model/quiz"
    import QuizChoiceCard from "../../lib/play/QuizChoiceCard.svelte";


    export let game:PlayerGame;

    function onClick(i: number) {
        game.answer(i);
    }
</script>


<div class="flex flex-wrap w-full min-h-screen">
    {#each COLORS as color,i}
        <QuizChoiceCard {color}>
            <button
                class="w-full h-full"
                on:click={() => onClick(i)}
                >
                X
            </button>
        </QuizChoiceCard>
    {/each}
</div>
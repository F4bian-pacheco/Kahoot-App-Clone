<script lang="ts">
    import type { PlayerGame } from "../../service/player/player.svelte";
    import { COLORS } from "../../model/quiz"
    import QuizChoiceCard from "../../lib/play/QuizChoiceCard.svelte";

    let { game }: { game: PlayerGame } = $props();

    function onClick(i: number) {
        game.answer(i);
    }
</script>


<div class="flex flex-wrap w-full min-h-screen">
    {#each COLORS as color, i}
        <QuizChoiceCard {color}>
            <button
                class="w-full h-full"
                onclick={() => onClick(i)}
                >
                X
            </button>
        </QuizChoiceCard>
    {/each}
</div>

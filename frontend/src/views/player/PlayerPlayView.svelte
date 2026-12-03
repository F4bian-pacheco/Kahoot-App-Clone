<script lang="ts">
    import type { PlayerGame } from "../../service/player/player.svelte";
    import { playerState } from "../../service/player/player.svelte";
    import { COLORS, type QuizChoice } from "../../model/quiz";
    import { GameState } from "../../service/net";
    import QuizChoiceCard from "../../lib/play/QuizChoiceCard.svelte";

    let { game }: { game: PlayerGame } = $props();

    function onClick(i: number) {
        if (playerState.hasAnswered) return;
        game.answer(i);
    }

    function getCardColor(i: number, defaultColor: string, choice: QuizChoice) {
        if (playerState.state !== GameState.Reveal) {
            if (playerState.selectedIndex === i) return "bg-gray-500";
            return defaultColor;
        }
        if (choice.correct) return "bg-green-400";
        if (playerState.selectedIndex === i) return "bg-red-400";
        return defaultColor;
    }
</script>

{#if playerState.currentQuestion != null}
    <div class="min-h-screen w-full flex flex-col">
        <div class="bg-white text-3xl border-b p-4 font-bold text-center">
            {playerState.currentQuestion.name}
        </div>
        <div class="flex flex-wrap w-full flex-1">
            {#each COLORS as color, i}
                <QuizChoiceCard color={getCardColor(i, color, playerState.currentQuestion.choices[i])}>
                    <button
                        class="w-full h-full flex items-center justify-center text-3xl font-bold"
                        onclick={() => onClick(i)}
                        disabled={playerState.hasAnswered}
                    >
                        {playerState.currentQuestion.choices[i].name}
                    </button>
                </QuizChoiceCard>
            {/each}
        </div>
    </div>
{:else}
    <div class="min-h-screen w-full flex items-center justify-center">
        <p class="text-white text-2xl">Esperando pregunta...</p>
    </div>
{/if}

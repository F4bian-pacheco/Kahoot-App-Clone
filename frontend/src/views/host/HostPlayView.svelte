<script lang="ts">
    import QuizChoiceCard from "../../lib/play/QuizChoiceCard.svelte";
    import {
        type HostGame,
        hostState,
    } from "../../service/host/host.svelte";

    import { COLORS, type QuizChoice } from "../../model/quiz";
    import { GameState } from "../../service/net";


    function getCardColor(choice: QuizChoice, state: GameState, defaultColor: string) {
        if (state !== GameState.Reveal) return defaultColor

        return choice.correct ? "bg-green-400" : "bg-red-400";
        
    }

    let { game }: { game: HostGame } = $props();
</script>

{#if hostState.currentQuestion != null}
    <div class="min-h-screen h-screen flex flex-col">
        <div class="bg-white text-3xl border-b p-4 font-bold text-center text-gray-800">
            {hostState.currentQuestion.name}
        </div>
        <div class="flex-1 flex flex-col justify-center px-4">
            <div class="flex justify-between items-center">
                <div
                    class="bg-purple-600 text-white text-3xl w-16 h-16 rounded-full flex items-center justify-center ml-4 shadow-lg"
                >
                    {hostState.tick}
                </div>
                <div class="w-24"></div>
            </div>
        </div>
        <div class="flex flex-wrap w-full h-96 p-2 gap-2">
            {#each COLORS as color, i}
                <QuizChoiceCard color={getCardColor(hostState.currentQuestion.choices[i], hostState.state, color)}>
                    <p class="pl-8">{hostState.currentQuestion.choices[i].name}</p>
                </QuizChoiceCard>
            {/each}
        </div>
    </div>
{/if}

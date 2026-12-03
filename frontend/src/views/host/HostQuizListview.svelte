<script lang="ts">
    import QuizCard from "../../lib/QuizCard.svelte";
    import type { Quiz } from "../../model/quiz";
    import { push } from 'svelte-spa-router';

    let { onhost }: { onhost?: (quiz: Quiz) => void } = $props();

    let quizzes: Quiz[] = $state([]);

    async function getQuizzes(): Promise<Quiz[]> {
        const apiHost = window.location.hostname || "localhost";
        let response = await fetch(`http://${apiHost}:3000/api/quizzes`);

        if (!response.ok) {
            alert("Failed to fetch quizzes");
        }

        let json = await response.json();
        return json;
    }

    $effect(() => {
        getQuizzes().then(q => quizzes = q);
    });
</script>

<div class="p-8">
    <div class="flex items-center justify-between mb-6">
        <h2 class="text-4xl font-bold text-white">Your quizzes</h2>
        <button
            onclick={() => push('/')}
            class="text-white/80 hover:text-white text-sm cursor-pointer"
        >
            ← Inicio
        </button>
    </div>
    <div class="flex flex-col gap-3 mt-4">
        {#each quizzes as quiz (quiz.id)}
            <QuizCard {quiz} {onhost} />
        {/each}
    </div>
</div>

<!-- QuizCard.svelte -->
<script lang="ts">
    import type { Quiz } from "../model/quiz";
    import Button from "./Button.svelte";

    let { quiz, onhost }: { quiz: Quiz; onhost?: (quiz: Quiz) => void } = $props();

    function host() {
        onhost?.(quiz);
    }
</script>

<div class="flex justify-between items-center bg-white border border-gray-200 p-4 rounded-xl shadow-md">
    <p class="text-gray-800 font-semibold text-lg">{quiz.name}</p>
    <div class="w-1/12 flex justify-end">
        <Button onclick={host}>Host</Button>
    </div>
</div>

<!-- QuizCard.svelte -->
<script lang="ts">
    import { createEventDispatcher } from "svelte";
    import type { Quiz } from "../model/quiz";
    import Button from "./Button.svelte";

    const dispatch = createEventDispatcher()

    export let quiz: Quiz;

    function host(){
        dispatch("host",quiz)
    }
</script>

<div class="flex justify-between items-center bg-white border p-4 rounded-xl">
    <p>{quiz.name}</p>
    <div class="w-1/12 flex justify-end">
        <Button on:click={host}>Host</Button>
    </div>
</div>

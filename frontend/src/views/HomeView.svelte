<script lang="ts">
    import { push } from 'svelte-spa-router';
</script>

<div class="min-h-screen w-full flex items-center justify-center">
    <div class="flex flex-col items-center gap-6">
        <h1 class="text-white text-6xl font-bold text-center drop-shadow-lg">Quiz</h1>
        <p class="text-purple-200 text-xl">Elige cómo quieres jugar</p>
        <div class="flex flex-col gap-4 w-64">
            <button
                onclick={() => push('/play')}
                class="px-6 py-4 bg-white text-[#46178f] font-bold text-xl rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
                🎮 Jugar
            </button>
            <button
                onclick={() => push('/host')}
                class="px-6 py-4 bg-[#46178f] text-white font-bold text-xl rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer border-2 border-white/30"
            >
                👑 Ser anfitrión
            </button>
        </div>
    </div>
</div>

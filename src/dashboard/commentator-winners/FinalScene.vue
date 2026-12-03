<script setup>
import EventCasters from './components/EventCasters.vue';
import WinningTeam from './components/WinningTeam.vue';

</script>

<template>
    <div class="panel">
        <EventCasters />
        <hr>
        <WinningTeam />
    </div>
</template>

<style scoped>
.panel {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
</style>

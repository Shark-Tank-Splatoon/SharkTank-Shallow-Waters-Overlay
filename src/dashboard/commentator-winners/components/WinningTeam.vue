<script setup>
import { computed, ref } from 'vue'
import { IplSpace, IplInput } from '@iplsplatoon/vue-components';

const winningTeam = nodecg.Replicant('EndWinnerTeam', {
    defaultValue: ''
});

const data = ref('');
winningTeam.on('change', (newValue) => {
    data.value = newValue;
});
const winningTeamText = computed({
    get: () => data.value,
    set: (text) => {
        winningTeam.value = text;
    }
});

</script>

<template>
    <div class="winning-team-input">
        <ipl-space
            color="primary"
        >
            <ipl-input
                v-model="winningTeamText"
                name="winningTeamText"
                label="Winning Team"
            />
        </ipl-space>
    </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import { IplSmallToggle, IplSpace } from '@iplsplatoon/vue-components';

const homelandEdition = nodecg.Replicant('HomelandEnabled', {
    defaultValue: { isVisible: false }
});

const enabled = ref(false);
homelandEdition.on('change', (newValue) => {
    enabled.value = Boolean(newValue);
});

const isVisible = computed({
    get: () => enabled.value,
    set: (value) => {
        homelandEdition.value = value;
    }
});
</script>

<template>
    <div class="mode-switch">
        <ipl-space 
            color="primary"
        >
            <ipl-small-toggle
                v-model="isVisible"
                label="Homeland Edition"
            >
            </ipl-small-toggle>
        </ipl-space>
    </div>
</template>
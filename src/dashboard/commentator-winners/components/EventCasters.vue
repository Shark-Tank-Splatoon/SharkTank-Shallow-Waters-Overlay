<script setup>

import { ref, watch } from 'vue';
import { IplSpace, IplExpandingSpace, IplExpandingSpaceGroup, IplInput } from '@iplsplatoon/vue-components';

const EventCasters = nodecg.Replicant('EndCommentators', {
    defaultValue: [
        {name: '', socialMedia: '', pfpUrl: ''},
        {name: '', socialMedia: '', pfpUrl: ''},
        {name: '', socialMedia: '', pfpUrl: ''},
        {name: '', socialMedia: '', pfpUrl: ''}
    ]
});

const casters = ref([]);
const titles = ['Group 1: Caster 1', 'Group 1: Caster 2', 'Group 2: Caster 1', 'Group 2: Caster 2']

EventCasters.on('change', (newValue) => {
    casters.value = newValue.map((caster) => ({ ...caster }));
});
watch(casters, (newCasters) => {
    if(JSON.stringify(newCasters) === JSON.stringify(EventCasters.value)) return;
    EventCasters.value = newCasters.map((caster) => ({ ...caster }));
}, {deep: true});
</script>

<template>

    <div class="event-casters">
        <ipl-expanding-space-group class="vertical-layout">
            <ipl-expanding-space
                v-for="(caster, index) in casters"
                :key="index"
                :title="titles[index]"
            >
                <ipl-input
                    v-model="caster.name"
                    :name="`caster${index}Name`"
                    label="Name"
                />
                <ipl-input
                    v-model="caster.socialMedia"
                    :name="`caster${index}SocialMedia`"
                    label="Socials"
                />
                <ipl-input
                    v-model="caster.pfpUrl"
                    :name="`caster${index}PFPUrl`"
                    label="PFP Url"
                />
            </ipl-expanding-space>
        </ipl-expanding-space-group>
    </div>
</template>

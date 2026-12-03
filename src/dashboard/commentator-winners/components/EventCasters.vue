<script setup>

import { ref, computed } from 'vue';
import { IplSpace, IplExpandingSpace, IplExpandingSpaceGroup, IplInput } from '@iplsplatoon/vue-components';

const EventCasters = nodecg.Replicant('EndCommentators', {
    defaultValue: [
        {name: '', socialMedia: '', pfpUrl: ''},
        {name: '', socialMedia: '', pfpUrl: ''},
        {name: '', socialMedia: '', pfpUrl: ''},
        {name: '', socialMedia: '', pfpUrl: ''}
    ]
});


</script>

<template>

    <div class="event-casters">
        <ipl-expanding-space-group class="vertical-layout">
            <ipl-expanding-space
                key="caster1"
                title="Group 1: Caster 1"
            >
                <ipl-input
                    v-model="caster1Name"
                    label="Name"
                    placeholder="Polon"
                    name="caster1Name"
                    ></ipl-input>
                <ipl-input
                    v-model="caster1Socials"
                    label="Socials"
                    placeholder="@Polon"
                    name="caster2Socials"
                    ></ipl-input>
                <ipl-input
                    v-model="caster1PFP"
                    label="PFP Url"
                    placeholder="https://cdn.polonbear.com/..."
                    name="caster2PFP"
                    ></ipl-input>
            </ipl-expanding-space>
            <ipl-expanding-space
                key="caster2"
                title="Group 1: Caster 2"
            >
                <ipl-input
                    v-model="caster2Name"
                    label="Name"
                    placeholder="Oxii"
                    name="caster3Name"
                    ></ipl-input>
                <ipl-input
                    v-model="caster2Socials"
                    label="Socials"
                    placeholder="@oxii"
                    name="caster4Socials"
                    ></ipl-input>
                <ipl-input
                    v-model="caster2PFP"
                    label="PFP Url"
                    placeholder="https://cdn.polonbear.com/..."
                    name="caster3PFP"
                    ></ipl-input>
            </ipl-expanding-space>
            <ipl-expanding-space
                key="caster3"
                title="Group 2: Caster 1"
            >
                <ipl-input
                    v-model="caster3Name"
                    label="Name"
                    placeholder="x071"
                    name="caster3Name"
                    ></ipl-input>
                <ipl-input
                    v-model="caster3Socials"
                    label="Socials"
                    placeholder="@x071"
                    name="caster4Socials"
                    ></ipl-input>
                <ipl-input
                    v-model="caster3PFP"
                    label="PFP Url"
                    placeholder="https://cdn.polonbear.com/..."
                    name="caster3PFP"
                    ></ipl-input>
            </ipl-expanding-space>
            <ipl-expanding-space
                key="caster4"
                title="Group 2: Caster 2"
            >
                <ipl-input
                    v-model="caster4Name"
                    label="Name"
                    placeholder="Pibble"
                    name="caster4Name"
                    ></ipl-input>
                <ipl-input
                    v-model="caster4Socials"
                    label="Socials"
                    placeholder="@Pibble"
                    name="caster4Socials"
                    ></ipl-input>
                <ipl-input
                    v-model="caster4PFP"
                    label="PFP Url"
                    placeholder="https://cdn.polonbear.com/..."
                    name="caster4PFP"
                    ></ipl-input>
            </ipl-expanding-space>
        </ipl-expanding-space-group>
    </div>
</template>

<style scoped>
.event-casters {
    display: flex;
    flex-direction: column;
    gap: 8px !important; 
}
</style>

import { createApp } from 'vue';
import '@iplsplatoon/vue-components/style.css';
import '../styles/global.css'
import FunFactButtons from 'funfact/FunFactButtons.vue';
import Settings from '../sharktank-settings/Settings.vue/index.js';
//import '../sharktankdashboard.js';

createApp(FunFactButtons).mount('#fun-fact-buttons');

createApp(Settings).mount('#settings');
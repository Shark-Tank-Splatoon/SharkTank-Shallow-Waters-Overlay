/*
JS for the Shark Tank Dashboard custom Tab, used for integrating non-standard functionality. This is a custom tab that is not part of the standard overlay controls.
If you want a custom feature for this is the place to add it.
*/

const HomelandEnabled = nodecg.Replicant('HomelandEnabled', { defaultValue: false });
const HomelandToggle = document.getElementById('homeland-toggle');

if (HomelandToggle) {
    HomelandToggle.addEventListener('change', event => {
        HomelandEnabled.value = Boolean(event.target.checked);
    });

    HomelandEnabled.on('change', newValue => {
        HomelandToggle.checked = Boolean(newValue);
    });
}
// End of the Homeland Toggle

const FunFactData = nodecg.Replicant('FunFactData', {
    defaultValue: {
        text: '',
        isVisible: false
    }
});
const FunFactText = document.getElementById('fun-fact-text');
const FunFactShow = document.getElementById('fun-fact-show');
const FunFactHide = document.getElementById('fun-fact-hide');

function updateFunFact(data) {
    FunFactData.value = {
        text: FunFactData.value?.text || '',
        isVisible: FunFactData.value?.isVisible === true,
        ...data
    };
}

function updateFunFactControls(data = {}) {
    if (FunFactText && FunFactText.value !== (data.text || '')) {
        FunFactText.value = data.text || '';
    }

    const isVisible = data.isVisible === true;
    if (FunFactShow) FunFactShow.setAttribute('aria-pressed', String(isVisible));
    if (FunFactHide) FunFactHide.setAttribute('aria-pressed', String(!isVisible));
}

if (FunFactData && typeof FunFactData.on === 'function') {
    FunFactData.on('change', updateFunFactControls);
    updateFunFactControls(FunFactData.value);
}

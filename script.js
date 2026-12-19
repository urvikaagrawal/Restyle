console.log("ReStyle is ready!");

const applyButton = document.querySelector(".apply");

applyButton.addEventListener("click", function() {

    const selectedFont = document.querySelector('input[name="font"]:checked').value;

    const selectedFontSize = fontSize.value;

    const selectedLineSpacing = lineSpacing.value;

    const darkMode = document.querySelector("#darkMode").checked;

    const minimalMode = document.querySelector("#minimalMode").checked;

    console.log("Selected Font:", selectedFont);
    console.log("Font Size:", selectedFontSize);
    console.log("Line Spacing:", selectedLineSpacing);
    console.log("Dark Mode:", darkMode);
    console.log("Minimal Mode:", minimalMode);

});

const resetButton = document.querySelector(".reset");

resetButton.addEventListener("click", function() {

    document.querySelector('input[name="font"][value="sans"]').checked = true;

    fontSize.value = 16;
    fontSizeValue.textContent = 16;

    lineSpacing.value = 1.6;
    lineSpacingValue.textContent = 1.6;

    document.querySelector("#darkMode").checked = false;
    document.querySelector("#minimalMode").checked = false;

    console.log("Settings reset to default!");

});

const fontSize = document.querySelector("#fontSize");
const fontSizeValue = document.querySelector("#fontSizeValue");

fontSize.addEventListener("input", function() {
    fontSizeValue.textContent = fontSize.value;
});

const lineSpacing = document.querySelector("#lineSpacing");
const lineSpacingValue = document.querySelector("#lineSpacingValue");

lineSpacing.addEventListener("input", function() {
    lineSpacingValue.textContent = lineSpacing.value;
});


const powerToggle = document.querySelector("#powerToggle");

const customizationControls = document.querySelectorAll(
    ".appearance input, .display input, .apply, .reset"
);

powerToggle.addEventListener("change", function() {

    customizationControls.forEach(function(control) {
        control.disabled = !powerToggle.checked;
    });

    console.log("ReStyle is", powerToggle.checked ? "ON" : "OFF");

});
console.log("Restyle is ready!");
console.log("SCRIPT JS IS RUNNING!");

const applyButton = document.querySelector(".apply");


applyButton.addEventListener("click", function() {

    const selectedFont = document.querySelector(
        'input[name="font"]:checked'
    ).value;

    const selectedFontSize = fontSize.value;
    const selectedLineSpacing = lineSpacing.value;

    const darkMode = document.querySelector("#darkMode").checked;
    const minimalMode = document.querySelector("#minimalMode").checked;

    const settings = {
        font: selectedFont,
        fontSize: selectedFontSize,
        lineSpacing: selectedLineSpacing,
        darkMode: darkMode,
        minimalMode: minimalMode
    };

    chrome.tabs.query(
        { active: true, currentWindow: true },
        function(tabs) {

            chrome.tabs.sendMessage(tabs[0].id, {
                action: "apply",
                settings: settings
            }, function(response) {

                if (chrome.runtime.lastError) {
                    console.error(chrome.runtime.lastError.message);
                    return;
                }

                console.log("Settings applied!");
            });

        }
    );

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

    console.log("Restyle is", powerToggle.checked ? "ON" : "OFF");

});
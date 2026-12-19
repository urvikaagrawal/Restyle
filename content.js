
console.log("Restyle connected to this website!");

chrome.runtime.onMessage.addListener(function(message) {

    if (message.action === "apply") {

        const settings = message.settings;

        let style = document.querySelector("#restyle-custom-styles");

        if (!style) {
            style = document.createElement("style");
            style.id = "restyle-custom-styles";
            document.head.appendChild(style);
        }

        const fontFamily = settings.font === "serif"
            ? "Georgia, serif"
            : "Arial, sans-serif";

        let css = `
            html {
                font-family: ${fontFamily} !important;
                font-size: ${settings.fontSize}px !important;
            }

            body, body * {
                font-family: ${fontFamily} !important;
                line-height: ${settings.lineSpacing} !important;
            }
        `;

        if (settings.darkMode) {
            css += `
                html, body {
                    background-color: #181818 !important;
                    color: #eeeeee !important;
                }

                body * {
                    color: inherit !important;
                    border-color: #444444 !important;
                }

                a {
                    color: #8ab4f8 !important;
                }
            `;
        }

        style.textContent = css;

        console.log("Restyle settings applied!", settings);
    }

    if (message.action === "power" && !message.enabled) {
        const style = document.querySelector("#restyle-custom-styles");

        if (style) {
            style.remove();
        }

        console.log("Restyle turned OFF");
    }

});

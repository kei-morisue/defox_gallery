import { D } from "./data.js"
const MAIN = {

    startup: () => {

        const params = new URLSearchParams(window.location.search);
        const modelId = params.get('model');

        const titleEl = document.getElementById('title');
        const containerEl = document.getElementById('diagram-container');

        if (modelId && D[modelId]) {
            const data = D[modelId];
            titleEl.textContent = data.title;
            for (let i = 0; i < data.pages; i++) {
                const img = document.createElement('img');
                const page = ((i + 1) + "").padStart(3, '0');
                img.src = `./dia/${modelId}/${modelId}_page__${page}.png`;
                containerEl.appendChild(img);
            }
            if (data.dfx) {
                const a = document.createElement("a");
                a.href = data.dfx;
                a.innerHTML = ".defox";
                document.getElementById("defox_container").appendChild(a);
            }

        } else {
            titleEl.textContent = "UH UH UH. INVALID QUERY";
        }
    }
}
window.onload = MAIN.startup;

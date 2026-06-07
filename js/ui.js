const UI = {

    showSection(sectionId) {

        document
            .getElementById(sectionId)
            .classList.remove("hidden");

    },

    hideSection(sectionId) {

        document
            .getElementById(sectionId)
            .classList.add("hidden");

    },

    renderResults(data) {

        const container =
            document.getElementById(
                "results-content"
            );

        container.innerHTML = `

            <div class="card">

                <h3>
                    ${data.icon}
                    ${data.transport}
                </h3>

                <p>
                    Distância:
                    <strong>
                        ${data.distance} km
                    </strong>
                </p>

                <p>
                    Emissão:
                    <strong>
                        ${data.emission} kg CO₂
                    </strong>
                </p>

            </div>

        `;

        this.showSection("results");

    },

    renderComparison(comparison) {

        const container =
            document.getElementById(
                "comparison-content"
            );

        let html = "";

        comparison.forEach(item => {

            const mode =
                CONFIG.TRANSPORT_MODES[
                    item.mode
                ];

            html += `

                <div class="comparison-item">

                    <span>
                        ${mode.icon}
                        ${mode.label}
                    </span>

                    <span>
                        ${item.emission} kg
                    </span>

                </div>

            `;

        });

        container.innerHTML = html;

        this.showSection("comparison");

    },

    renderCarbonCredits(data) {

        const container =
            document.getElementById(
                "carbon-credits-content"
            );

        container.innerHTML = `

            <div class="card">

                <p>

                    Créditos necessários:

                    <strong>
                        ${data.credits}
                    </strong>

                </p>

                <p>

                    Faixa estimada:

                    <strong>

                        R$
                        ${data.min}
                        até
                        R$
                        ${data.max}

                    </strong>

                </p>

                <p>

                    Valor médio:

                    <strong>

                        R$
                        ${data.average}

                    </strong>

                </p>

            </div>

        `;

        this.showSection(
            "carbon-credits"
        );

    }

};
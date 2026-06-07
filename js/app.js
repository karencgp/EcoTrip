document.addEventListener(
    "DOMContentLoaded",
    () => {

        CONFIG.populateDatalist();

        CONFIG.setupDistanceAutofill();

        const form =
            document.getElementById(
                "calculator-form"
            );

        form.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const distance =
                    Number(
                        document
                            .getElementById(
                                "distance"
                            )
                            .value
                    );

                const mode =
                    document.querySelector(
                        'input[name="transport"]:checked'
                    ).value;

                const emission =
                    Calculator.calculateEmission(
                        distance,
                        mode
                    );

                const comparison =
                    Calculator.calculateAllModes(
                        distance
                    );

                const credits =
                    Calculator.calculateCarbonCredits(
                        emission
                    );

                const price =
                    Calculator.estimateCreditPrice(
                        credits
                    );

                UI.renderResults({

                    distance,

                    transport:
                        CONFIG.TRANSPORT_MODES[
                            mode
                        ].label,

                    icon:
                        CONFIG.TRANSPORT_MODES[
                            mode
                        ].icon,

                    emission

                });

                UI.renderComparison(
                    comparison
                );

                UI.renderCarbonCredits({

                    credits,

                    ...price

                });

            }
        );

    }
);
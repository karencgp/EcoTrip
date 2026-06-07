const Calculator = {

    calculateEmission(distanceKm, transportMode) {

        const factor =
            CONFIG.EMISSION_FACTORS[transportMode];

        const emission =
            distanceKm * factor;

        return Number(emission.toFixed(2));

    },

    calculateAllModes(distanceKm) {

        const results = [];

        const carEmission =
            this.calculateEmission(
                distanceKm,
                "car"
            );

        for (const mode in CONFIG.EMISSION_FACTORS) {

            const emission =
                this.calculateEmission(
                    distanceKm,
                    mode
                );

            const percentageVsCar =
                carEmission === 0
                    ? 0
                    : Number(
                        (
                            emission /
                            carEmission
                        ) * 100
                    ).toFixed(2);

            results.push({
                mode,
                emission,
                percentageVsCar:
                    Number(percentageVsCar)
            });

        }

        results.sort(
            (a, b) =>
                a.emission - b.emission
        );

        return results;

    },

    calculateSavings(
        emission,
        baselineEmission
    ) {

        const savedKg =
            baselineEmission - emission;

        const percentage =
            baselineEmission === 0
                ? 0
                : (
                    savedKg /
                    baselineEmission
                ) * 100;

        return {

            savedKg:
                Number(savedKg.toFixed(2)),

            percentage:
                Number(percentage.toFixed(2))

        };

    },

    calculateCarbonCredits(
        emissionKg
    ) {

        const credits =
            emissionKg /
            CONFIG.CARBON_CREDIT.KG_PER_CREDIT;

        return Number(
            credits.toFixed(4)
        );

    },

    estimateCreditPrice(
        credits
    ) {

        const min =
            credits *
            CONFIG.CARBON_CREDIT.PRICE_MIN_BRL;

        const max =
            credits *
            CONFIG.CARBON_CREDIT.PRICE_MAX_BRL;

        const average =
            (min + max) / 2;

        return {

            min:
                Number(min.toFixed(2)),

            max:
                Number(max.toFixed(2)),

            average:
                Number(average.toFixed(2))

        };

    }

};
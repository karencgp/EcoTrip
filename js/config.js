const CONFIG = {

    EMISSION_FACTORS: {
        bicycle: 0,
        car: 0.12,
        bus: 0.089,
        truck: 0.96
    },

    TRANSPORT_MODES: {

        bicycle: {
            label: "Bicicleta",
            icon: "🚲",
            color: "#10b981"
        },

        car: {
            label: "Carro",
            icon: "🚗",
            color: "#3b82f6"
        },

        bus: {
            label: "Ônibus",
            icon: "🚌",
            color: "#f59e0b"
        },

        truck: {
            label: "Caminhão",
            icon: "🚛",
            color: "#ef4444"
        }

    },

    CARBON_CREDIT: {

        KG_PER_CREDIT: 1000,

        PRICE_MIN_BRL: 50,

        PRICE_MAX_BRL: 150

    },

    populateDatalist() {

        const cities = RoutesDB.getAllCities();

        const datalist =
            document.getElementById("cities-list");

        datalist.innerHTML = "";

        cities.forEach(city => {

            const option =
                document.createElement("option");

            option.value = city;

            datalist.appendChild(option);

        });

    },

    setupDistanceAutofill() {

        const originInput =
            document.getElementById("origin");

        const destinationInput =
            document.getElementById("destination");

        const distanceInput =
            document.getElementById("distance");

        const manualCheckbox =
            document.getElementById("manual-distance");

        const helper =
            document.getElementById("distance-helper");

        const tryFindDistance = () => {

            const origin =
                originInput.value.trim();

            const destination =
                destinationInput.value.trim();

            if (!origin || !destination) return;

            const distance =
                RoutesDB.findDistance(
                    origin,
                    destination
                );

            if (distance !== null) {

                distanceInput.value = distance;

                if (!manualCheckbox.checked) {

                    distanceInput.readOnly = true;

                }

                helper.textContent =
                    "✓ Distância encontrada automaticamente";

                helper.style.color =
                    "#10b981";

            }
            else {

                distanceInput.value = "";

                if (!manualCheckbox.checked) {

                    helper.textContent =
                        "Rota não encontrada. Habilite distância manual.";

                    helper.style.color =
                        "#ef4444";

                }

            }

        };

        originInput.addEventListener(
            "change",
            tryFindDistance
        );

        destinationInput.addEventListener(
            "change",
            tryFindDistance
        );

        manualCheckbox.addEventListener(
            "change",
            () => {

                if (manualCheckbox.checked) {

                    distanceInput.readOnly = false;

                    helper.textContent =
                        "Informe a distância manualmente";

                    helper.style.color =
                        "#f59e0b";

                }
                else {

                    distanceInput.readOnly = true;

                    tryFindDistance();

                }

            }
        );

    }

};
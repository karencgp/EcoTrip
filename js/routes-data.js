// Banco de dados local de rotas

const RoutesDB = {

    routes: [

        // Sudeste
        { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 95 },
        { origin: "São Paulo, SP", destination: "Santos, SP", distanceKm: 85 },
        { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKm: 430 },
        { origin: "Rio de Janeiro, RJ", destination: "Niterói, RJ", distanceKm: 13 },
        { origin: "Belo Horizonte, MG", destination: "Ouro Preto, MG", distanceKm: 100 },
        { origin: "Belo Horizonte, MG", destination: "Rio de Janeiro, RJ", distanceKm: 440 },
        { origin: "Vitória, ES", destination: "Belo Horizonte, MG", distanceKm: 525 },

        // Centro-Oeste
        { origin: "Brasília, DF", destination: "Goiânia, GO", distanceKm: 210 },
        { origin: "Brasília, DF", destination: "São Paulo, SP", distanceKm: 1015 },
        { origin: "Brasília, DF", destination: "Rio de Janeiro, RJ", distanceKm: 1148 },
        { origin: "Goiânia, GO", destination: "Cuiabá, MT", distanceKm: 890 },
        { origin: "Campo Grande, MS", destination: "Cuiabá, MT", distanceKm: 700 },

        // Sul
        { origin: "Curitiba, PR", destination: "Florianópolis, SC", distanceKm: 300 },
        { origin: "Curitiba, PR", destination: "Porto Alegre, RS", distanceKm: 710 },
        { origin: "Florianópolis, SC", destination: "Porto Alegre, RS", distanceKm: 470 },
        { origin: "Londrina, PR", destination: "Curitiba, PR", distanceKm: 390 },

        // Nordeste
        { origin: "Salvador, BA", destination: "Aracaju, SE", distanceKm: 356 },
        { origin: "Salvador, BA", destination: "Recife, PE", distanceKm: 800 },
        { origin: "Recife, PE", destination: "João Pessoa, PB", distanceKm: 120 },
        { origin: "João Pessoa, PB", destination: "Natal, RN", distanceKm: 185 },
        { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKm: 537 },
        { origin: "Teresina, PI", destination: "Fortaleza, CE", distanceKm: 634 },
        { origin: "São Luís, MA", destination: "Teresina, PI", distanceKm: 440 },
        { origin: "Maceió, AL", destination: "Aracaju, SE", distanceKm: 294 },

        // Norte
        { origin: "Manaus, AM", destination: "Boa Vista, RR", distanceKm: 785 },
        { origin: "Belém, PA", destination: "Macapá, AP", distanceKm: 330 },
        { origin: "Palmas, TO", destination: "Brasília, DF", distanceKm: 973 },
        { origin: "Porto Velho, RO", destination: "Rio Branco, AC", distanceKm: 544 },

        // Extras
        { origin: "Campinas, SP", destination: "Ribeirão Preto, SP", distanceKm: 220 },
        { origin: "Campinas, SP", destination: "Sorocaba, SP", distanceKm: 90 },
        { origin: "Sorocaba, SP", destination: "Santos, SP", distanceKm: 150 },
        { origin: "Uberlândia, MG", destination: "Brasília, DF", distanceKm: 440 },
        { origin: "Uberlândia, MG", destination: "Belo Horizonte, MG", distanceKm: 540 },
        { origin: "Joinville, SC", destination: "Curitiba, PR", distanceKm: 130 },
        { origin: "Caxias do Sul, RS", destination: "Porto Alegre, RS", distanceKm: 130 },
        { origin: "Feira de Santana, BA", destination: "Salvador, BA", distanceKm: 115 },
        { origin: "Juazeiro do Norte, CE", destination: "Fortaleza, CE", distanceKm: 490 },
        { origin: "Imperatriz, MA", destination: "Palmas, TO", distanceKm: 630 }
    ],

    getAllCities() {

        const cities = [];

        this.routes.forEach(route => {

            cities.push(route.origin);
            cities.push(route.destination);

        });

        return [...new Set(cities)].sort();

    },

    findDistance(origin, destination) {

        const normalizedOrigin =
            origin.trim().toLowerCase();

        const normalizedDestination =
            destination.trim().toLowerCase();

        const route = this.routes.find(item => {

            const routeOrigin =
                item.origin.toLowerCase();

            const routeDestination =
                item.destination.toLowerCase();

            return (
                (routeOrigin === normalizedOrigin &&
                    routeDestination === normalizedDestination)
                ||
                (routeOrigin === normalizedDestination &&
                    routeDestination === normalizedOrigin)
            );

        });

        return route ? route.distanceKm : null;

    }

};
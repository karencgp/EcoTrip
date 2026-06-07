# 🍃 EcoTrip - Simulador de Impacto Ambiental para Viagens

## Sobre o Projeto

O EcoTrip é uma aplicação web desenvolvida durante o Bootcamp IA com GitHub Copilot da DIO.

O objetivo da solução é permitir que usuários simulem a emissão de CO₂ gerada por viagens terrestres, comparem diferentes meios de transporte e visualizem estimativas de compensação por créditos de carbono.

A aplicação foi construída utilizando HTML, CSS e JavaScript puro, seguindo conceitos de modularização, separação de responsabilidades e desenvolvimento orientado a especificações (Spec Driven Development).

---

## Funcionalidades Implementadas

### 🚗 Simulação de Emissão de CO₂

Permite calcular a emissão estimada de carbono com base em:

* Origem
* Destino
* Distância percorrida
* Meio de transporte selecionado

---

### 📍 Busca Automática de Distância

A aplicação possui uma base local de rotas brasileiras e realiza o preenchimento automático da distância quando a rota é encontrada.

Também permite inserção manual da distância quando não existe rota cadastrada.

---

### 🔍 Autocomplete de Cidades

Os campos de origem e destino possuem sugestões automáticas para facilitar o preenchimento.

---

### 🚲 Comparação entre Modais

O sistema compara automaticamente a emissão de CO₂ entre:

* Bicicleta
* Carro
* Ônibus
* Caminhão

---

### 🌱 Créditos de Carbono

A aplicação calcula:

* Quantidade estimada de créditos de carbono necessários para compensação
* Faixa estimada de investimento para compensação ambiental

---

### 📱 Interface Responsiva

A interface foi desenvolvida para funcionar em:

* Desktop
* Tablet
* Mobile

---

## Regras de Negócio Implementadas

### Fatores de Emissão

| Modal     | Fator (kg CO₂/km) |
| --------- | ----------------- |
| Bicicleta | 0                 |
| Carro     | 0.12              |
| Ônibus    | 0.089             |
| Caminhão  | 0.96              |

### Fórmula de Emissão

Emissão = Distância × Fator de Emissão

### Créditos de Carbono

* 1 crédito = 1000 kg de CO₂
* Faixa estimada de preço:

  * Mínimo: R$ 50
  * Máximo: R$ 150

---

## Arquitetura do Projeto

```text
EcoTrip/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── routes-data.js
│   ├── config.js
│   ├── calculator.js
│   ├── ui.js
│   └── app.js
│
└── assets/
```

### Responsabilidades dos Módulos

**routes-data.js**

* Base local de rotas
* Busca de distância
* Lista de cidades

**config.js**

* Configurações globais
* Fatores de emissão
* Créditos de carbono
* Autocomplete
* Distância automática

**calculator.js**

* Cálculo de emissão
* Comparação entre modais
* Economia ambiental
* Créditos de carbono

**ui.js**

* Renderização da interface
* Exibição de resultados

**app.js**

* Inicialização da aplicação
* Eventos
* Integração dos módulos

---

## Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* Git
* GitHub
* GitHub Copilot
* Visual Studio Code

---

## Como Executar o Projeto

### 1. Clonar o Repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Abrir no VS Code

```bash
code .
```

### 3. Executar

Utilize uma extensão como:

* Live Preview
* Live Server

Abra o arquivo:

```text
index.html
```

---

## Estrutura Funcional Entregue

✔ Cadastro de origem e destino

✔ Busca automática de distância

✔ Distância manual

✔ Seleção de modal

✔ Cálculo de emissão

✔ Comparação entre meios de transporte

✔ Estimativa de créditos de carbono

✔ Interface responsiva

✔ Arquitetura modular

---
Roadmap

✅ V1.0 - MVP Funcional
🔄 V1.1 - Dashboard ESG e UX Avançada
📋 V1.2 - Rotas Inteligentes com Mapas

---

## Desenvolvedora

Karen Cristina Geraldo

Bootcamp IA - Projeto GitHub Copilot

2026

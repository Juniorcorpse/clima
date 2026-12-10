# Projeto: Clima

**Versão:** 1.0

## 1. Visão geral

O **Clima** é uma aplicação web que permite ao usuário pesquisar uma cidade e visualizar as principais informações meteorológicas da região em tempo real. Os dados são obtidos via API pública [Open-Meteo](https://open-meteo.com/), sem necessidade de autenticação.

### Objetivo

Oferecer uma experiência simples e direta: o usuário digita o nome de uma cidade e recebe temperatura, umidade, vento, precipitação e condição do tempo atual.

### Público-alvo

Usuários que desejam consultar rapidamente o clima de qualquer cidade do mundo.

### 2.5 Mapeamento Weather Code (WMO → Português)

| Código(s) | Descrição (PT) |
|-----------|----------------|
| 0 | Céu limpo |
| 1, 2, 3 | Predominantemente limpo, parcialmente nublado e nublado |
| 45, 48 | Neblina e neblina com geada |
| 51, 53, 55 | Garoa: leve, moderada e intensa |
| 56, 57 | Garoa congelante: leve e intensa |
| 61, 63, 65 | Chuva: leve, moderada e forte |
| 66, 67 | Chuva congelante: leve e forte |
| 71, 73, 75 | Neve: leve, moderada e forte |
| 77 | Grãos de neve |
| 80, 81, 82 | Pancadas de chuva: leve, moderada e violenta |
| 85, 86 | Pancadas de neve: leve e forte |
| 95 | Tempestade: leve ou moderada |
| 96, 99 | Tempestade com granizo leve e forte |

Códigos não mapeados devem exibir uma descrição genérica (ex: "Condição desconhecida").

### 2.6 Direção cardinal do vento

Converter `wind_direction_10m` (graus) para direção cardinal:

| Graus | Cardinal |
|-------|----------|
| 0°–22.5° e 337.5°–360° | N |
| 22.5°–67.5° | NE |
| 67.5°–112.5° | E |
| 112.5°–157.5° | SE |
| 157.5°–202.5° | S |
| 202.5°–247.5° | SO |
| 247.5°–292.5° | O |
| 292.5°–337.5° | NO |

Exibição: `{graus}° ({cardinal})` — ex: `277° (O)`.

---

## 3. Stack tecnológica

| Camada | Tecnologia |
|--------|------------|
| Build tool | Vite 8.x |
| Linguagem | TypeScript 6.x |
| UI | HTML + CSS vanilla (sem framework) |
| API externa | Open-Meteo (Geocoding + Forecast) |


# Publicado no GitHub Pages

## Aplicação online

[🚀 **Acesse ao Painel de Pesquisa**](https://juniorcorpse.github.io/clima/)
                                      
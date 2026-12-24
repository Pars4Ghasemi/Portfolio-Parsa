---
title: Cerca — Haustier-App für die Nachbarschaft
summary: Eine stadtbasierte Haustier-App als Demo mit Fundtier-Karte, Community-Fragen, täglichen Lektionen, Services und einem Assistenten auf Basis einer Wissensdatenbank.
date: 2026-10-02
stack: [Next.js, Tailwind CSS, shadcn/ui, MongoDB, Leaflet, OpenStreetMap, Vercel]
problem: "Vermisstenmeldungen, Community-Rat und Haustierdienste liegen meist an getrennten Orten."
method: "Eine App mit Next.js und MongoDB, Leaflet-Karte und einem Assistenten auf Basis einer kuratierten Wissensbasis, mit Notfallerkennung und Schutz vor themenfremden Fragen."
result: "Eine Live-Demo, in der jede Person eine private, sich selbst löschende Kopie der Daten erhält."
repo: https://github.com/Pars4Ghasemi/Cerca
demo: https://cerca-parsa-6cfc.vercel.app
---

Cerca ist die Demo eines Haustier-Ökosystems für die Nachbarschaft: ein Ort für Vermisst- und Fundmeldungen, Rat aus der Community, Lernen und Haustier-Services.

## Funktionen

- **Vermisst- und Fundkarte:** Meldungen auf einer Karte mit Leaflet und OpenStreetMap, mit Filtern, einem mehrstufigen Meldeassistenten und der Möglichkeit, die meldende Person zu kontaktieren.
- **Community:** Beiträge mit Likes, Merkliste und Kommentaren sowie Fragen und Antworten mit Abstimmung.
- **Lernen:** kurze Lektionen mit Punkten, täglicher Serie und Abzeichen.
- **Services:** Sitter buchen, Interesse an Vermittlung bekunden und ein Marktplatz mit Warenkorb.
- **Nachrichten:** Chats mit Besitzern, Findern und Sittern. Dringende Nachrichten wie „Ich habe ein Tier gefunden“ werden angeheftet und markiert.
- **Cerca AI:** ein Haustier-Assistent auf Basis einer kuratierten Wissensdatenbank, mit Notfallerkennung und Schutz vor themenfremden Fragen. Er antwortet offline aus der Wissensdatenbank und kann die Anthropic-API nutzen, wenn ein Schlüssel konfiguriert ist.

## Private Sandboxes

Jeder Besucher erhält eine private Kopie der Demodaten, gebunden an ein HttpOnly-Cookie und nach sechs Stunden automatisch gelöscht. So kann nichts, was ein Besucher tut, die Demo eines anderen beeinflussen.

## Technologien

Next.js (App Router), Tailwind und shadcn/ui, MongoDB, Leaflet mit OpenStreetMap, bereitgestellt auf Vercel.

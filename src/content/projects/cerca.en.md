---
title: Cerca — Neighbourhood Pet App
summary: A city-based pet app demo with a lost-and-found map, community Q&A, daily lessons, pet services and a retrieval-grounded AI assistant.
date: 2026-10-02
stack: [Next.js, Tailwind CSS, shadcn/ui, MongoDB, Leaflet, OpenStreetMap, Vercel]
problem: "Lost-pet reports, community advice and pet services usually live in separate places."
method: "A Next.js and MongoDB app with a Leaflet map and an assistant grounded in a curated knowledge base, with emergency detection and an off-topic guard."
result: "A live demo in which every visitor gets a private, self-expiring copy of the data."
repo: https://github.com/Pars4Ghasemi/Cerca
demo: https://cerca-parsa-6cfc.vercel.app
---

Cerca is a demo of a neighbourhood pet ecosystem: one place for lost-and-found reports, community advice, learning and pet services.

## What it does

- **Lost & Found map:** reports on a Leaflet and OpenStreetMap map, with filters, a multi-step report wizard and a way to contact the reporter.
- **Community:** posts with likes, saves and comments, plus Q&A with answers and votes.
- **Learn:** short lessons with points, a daily streak and badges.
- **Services:** sitter booking, rehoming interest and a marketplace with a cart.
- **Messages:** chats with owners, finders and sitters. Urgent "I found a pet" messages are pinned and flagged.
- **Cerca AI:** a pet assistant grounded in a curated knowledge base, with emergency detection and an off-topic guard. It answers offline from the knowledge base and can use the Anthropic API when a key is configured.

## Private sandboxes

Every visitor gets a private copy of the demo data, tied to an HttpOnly cookie and deleted automatically after six hours, so nothing one visitor does can affect another's demo.

## Stack

Next.js (App Router), Tailwind and shadcn/ui, MongoDB, Leaflet with OpenStreetMap, deployed on Vercel.

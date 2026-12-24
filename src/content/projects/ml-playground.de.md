---
title: ML Playground
summary: Kleine, eigenständige ML-Projekte hinter einem Dashboard. Die Modelle werden als JSON exportiert, sodass Vorhersagen live im Browser laufen.
date: 2026-12-10
stack: [Python, scikit-learn, PyTorch, FastAPI, uv, GitHub Pages]
problem: "Kleine Modelle lassen sich allein im Notebook schwer beurteilen."
method: "Vergleich mit Baselines per Kreuzvalidierung, dann Export als JSON, sodass die Inferenz im Browser läuft und gegen scikit-learn getestet wird."
result: "Iris: 93,3 % Testgenauigkeit (Baseline 33,3 %). Titanic: 82,2 % Genauigkeit in der Kreuzvalidierung (Baseline 61,7 %)."
repo: https://github.com/Pars4Ghasemi/Ml-Playground
demo: https://pars4ghasemi.github.io/Ml-Playground/
---

ML Playground ist eine Sammlung kleiner ML/DL-Projekte, die sich eine reproduzierbare `uv`-Umgebung (Python 3.12) teilen. Jedes Projekt hat einen eigenen Ordner mit Code, Notebooks, Artefakten und gespiegelten Tests.

## Ein Dashboard für alle Projekte

Ein einziges Dashboard bietet pro Projekt einen Tab: Kennzahlen im Vergleich zu einer Baseline, Modellvergleich, Konfusionsmatrix, Feature Importance, projektspezifische Diagramme und ein Panel für Live-Vorhersagen. Aktuell enthalten sind ein Klassifikator für Iris-Arten (scikit-learn-Datensatz) und ein Überlebens-Klassifikator für die Titanic (Hugging-Face-Datensatz).

## Modelle, die im Browser laufen

Trainierte Modelle werden als JSON exportiert und im Browser ausgewertet. Dadurch funktioniert dasselbe Frontend sowohl mit einer lokalen FastAPI-App als auch mit statischem Hosting auf GitHub Pages. Die Tests prüfen, dass die Inferenz im Browser mit den Vorhersagen von scikit-learn übereinstimmt.

## Technologien

Python, scikit-learn, PyTorch, pandas und NumPy für die Modelle, FastAPI für den lokalen Hub, pytest und ruff für die Qualität. GitHub Actions veröffentlicht die statische Seite bei jedem Push.

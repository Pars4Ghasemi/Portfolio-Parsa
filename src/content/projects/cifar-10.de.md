---
title: CIFAR-10 — ResNet-9 von Grund auf
summary: "Ein Bildklassifikator in reinem PyTorch, verglichen mit einer linearen Baseline, mit Browser-Demo für eigene Zeichnungen und Bilder."
date: 2026-12-23
stack: [Python, PyTorch, NumPy, pytest, uv, GitHub Pages]
problem: "32×32-Bilder in zehn Klassen einordnen und zeigen, wo das Modell scheitert."
method: "Ein ResNet-9 mit 6,57 Mio. Parametern gegen eine Softmax-Baseline; stratifizierter Split 45k/5k, Normalisierung nur aus den Trainingsdaten, Testdaten einmal pro Modell."
result: "91,92 % Testgenauigkeit gegenüber 38,86 % der linearen Baseline (je ein Lauf, Seed 42)."
repo: https://github.com/Pars4Ghasemi/CIFAR-10
demo: https://pars4ghasemi.github.io/CIFAR-10/
---

Dieses Projekt trainiert ein ResNet-9 auf CIFAR-10 in reinem PyTorch, ohne torchvision, und misst es an einer linearen Softmax-Baseline.

## Datenprotokoll

45.000 Trainings- und 5.000 Validierungsbilder, stratifiziert mit Seed 42. Die Normalisierungsstatistiken stammen nur aus den Trainingsdaten. Der beste Checkpoint wird nach Validierungsgenauigkeit gewählt, die 10.000 Testbilder werden einmal pro Modell verwendet.

## Ergebnisse

- **Lineare Baseline:** 40,22 % Validierung, 38,86 % Test.
- **ResNet-9:** 92,84 % Validierung, 91,92 % Test, etwa 39 s pro Epoche auf einem Apple M5.

Es sind Einzelläufe, daher gibt es keine Schätzung der Streuung über Seeds.

## Pixel Inspector

Die Demo läuft vollständig im Browser. Man kann ein Bild zeichnen oder hochladen, per Verdeckungskarte sehen, welche Bereiche die Wahrscheinlichkeit der Top-Klasse ändern, und Fehler auf den Testdaten sowie die Konfusionsmatrix ansehen.

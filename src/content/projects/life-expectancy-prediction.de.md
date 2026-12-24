---
title: Life Expectancy Prediction
summary: "Sagt die durchschnittliche Lebenserwartung eines Landes aus WHO-Daten vorher, mit einem Dashboard, das das Modell im Browser ausführt."
date: 2026-12-24
stack: [Python, pandas, NumPy, scikit-learn, FastAPI, pytest, uv, GitHub Pages]
problem: "Die Lebenserwartung für Länder schätzen, die das Modell nie gesehen hat."
method: "Gradient Boosting mit 18 Merkmalen gegen Mittelwert- und Ridge-Baseline, 5-fach GroupKFold nach Ländern, 37 Länder zurückgehalten."
result: "2,21 Jahre MAE auf den zurückgehaltenen Ländern (R² 0,91), gegenüber 3,15 mit Ridge und 7,98 mit dem Mittelwert."
repo: https://github.com/Pars4Ghasemi/Life-expectancy-prediction
demo: https://pars4ghasemi.github.io/Life-expectancy-prediction/
---

Das Modell sagt die **durchschnittliche** Lebenserwartung eines Landes aus dem [WHO-Datensatz auf Kaggle](https://www.kaggle.com/datasets/kumarajarshi/life-expectancy-who) vorher: 2938 Zeilen, 193 Länder, 2000 bis 2015.

## Split nach Ländern

Ein zufälliger Split nach Zeilen bringt dasselbe Land in Trainings- und Testdaten und lässt den Fehler viel kleiner erscheinen. Hier dienen 146 Länder mit 5-fachem `GroupKFold` der Modellwahl, 37 werden zurückgehalten.

## Ergebnisse

- **Mittelwert vorhersagen:** 7,98 Jahre MAE, R² -0,06.
- **Ridge-Regression:** 3,15 Jahre, R² 0,81.
- **Gradient Boosting:** 2,21 Jahre, R² 0,91.

## Bevor man den Zahlen vertraut

- Die Lebenserwartung wird aus Sterberaten berechnet, daher sind manche Merkmale Stellvertreter für die Zielgröße. Ohne die Erwachsenensterblichkeit steigt der kreuzvalidierte MAE von 2,09 auf 2,96 (Standard-Hyperparameter).
- Einige Spalten enthalten unplausible Werte. Sie werden im Trainingsprotokoll gemeldet und nicht verändert.
- Die Holdout-Werte eines frühen, nicht optimierten Laufs waren während der Entwicklung bekannt; keine Modell- oder Merkmalswahl hat sie genutzt.
- Korrelation ist keine Kausalität, und nichts davon gilt für Einzelpersonen.

---
title: ML Playground
summary: Small, self-contained ML projects behind one dashboard, with models exported to JSON so predictions run live in the browser.
date: 2026-12-10
stack: [Python, scikit-learn, PyTorch, FastAPI, uv, GitHub Pages]
problem: "Small models are hard to judge from a notebook alone."
method: "Baseline comparison with cross-validation, then export to JSON so inference runs in the browser, tested against scikit-learn."
result: "Iris: 93.3% test accuracy (baseline 33.3%). Titanic: 82.2% cross-validated accuracy (baseline 61.7%)."
repo: https://github.com/Pars4Ghasemi/Ml-Playground
demo: https://pars4ghasemi.github.io/Ml-Playground/
---

ML Playground is a collection of small ML/DL projects that share one reproducible `uv` environment (Python 3.12). Each project lives in its own folder with code, notebooks, artifacts and mirrored tests.

## One dashboard for every project

A single dashboard has a tab per project: KPIs against a baseline, model comparison, confusion matrix, feature importance, project-specific charts and a live prediction panel. Today it covers an Iris species classifier (scikit-learn dataset) and a Titanic survival classifier (Hugging Face dataset).

## Models that run in the browser

Trained models are exported to JSON and evaluated in the browser, so the same front end works from a local FastAPI app and from static hosting on GitHub Pages. The test suite includes a check that browser inference matches scikit-learn's predictions.

## Stack

Python, scikit-learn, PyTorch, pandas and NumPy for the models; FastAPI for the local hub; pytest and ruff for quality; GitHub Actions deploys the static site on every push.

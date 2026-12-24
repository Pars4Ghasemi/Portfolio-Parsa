---
title: Life Expectancy Prediction
summary: "Predicts a country's average life expectancy from WHO data, with a dashboard that runs the model in your browser."
date: 2026-12-24
stack: [Python, pandas, NumPy, scikit-learn, FastAPI, pytest, uv, GitHub Pages]
problem: "Estimate life expectancy for countries the model has never seen."
method: "Gradient boosting on 18 features against mean and ridge baselines, with 5-fold GroupKFold by country and 37 countries held out."
result: "2.21 years holdout MAE (R² 0.91), against 3.15 for ridge and 7.98 for predicting the mean."
repo: https://github.com/Pars4Ghasemi/Life-expectancy-prediction
demo: https://pars4ghasemi.github.io/Life-expectancy-prediction/
---

The model predicts a **country's average** life expectancy from the [WHO dataset on Kaggle](https://www.kaggle.com/datasets/kumarajarshi/life-expectancy-who): 2938 rows, 193 countries, 2000 to 2015.

## Splitting by country

A random row split puts the same country in both training and test data and makes the error look much smaller. Here 146 countries are used for selection with 5-fold `GroupKFold`, and 37 are held out.

## Results

- **Predict the mean:** 7.98 years holdout MAE, R² -0.06.
- **Ridge regression:** 3.15 years, R² 0.81.
- **Gradient boosting:** 2.21 years, R² 0.91.

## Before trusting the numbers

- Life expectancy is derived from death rates, so some features are proxies for the target. Without adult mortality, cross-validated MAE rises from 2.09 to 2.96 (default hyperparameters).
- Some columns contain implausible values. They are reported in the training log and left unchanged.
- Holdout scores of an early, untuned run were seen during development; no model or feature choice used them.
- Correlation is not causation, and nothing here applies to an individual.

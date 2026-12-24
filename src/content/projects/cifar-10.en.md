---
title: CIFAR-10 — ResNet-9 from Scratch
summary: "An image classifier written in plain PyTorch, compared with a linear baseline, with a browser demo for your own drawings and images."
date: 2026-12-23
stack: [Python, PyTorch, NumPy, pytest, uv, GitHub Pages]
problem: "Classify 32×32 images into ten classes and show where the model fails."
method: "A 6.57M-parameter ResNet-9 against a softmax baseline; stratified 45k/5k split, train-only normalisation statistics, test set used once per model."
result: "91.92% test accuracy, against 38.86% for the linear baseline (one run each, seed 42)."
repo: https://github.com/Pars4Ghasemi/CIFAR-10
demo: https://pars4ghasemi.github.io/CIFAR-10/
---

This project trains a ResNet-9 on CIFAR-10 in plain PyTorch, without torchvision, and measures it against a linear softmax baseline.

## Data protocol

45,000 training and 5,000 validation images, stratified with seed 42. Normalisation statistics come from the training split only. The best checkpoint is chosen on validation accuracy, and the 10,000 test images are used once per model.

## Results

- **Linear baseline:** 40.22% validation, 38.86% test accuracy.
- **ResNet-9:** 92.84% validation, 91.92% test accuracy, about 39 s per epoch on an Apple M5.

These are single runs, so they carry no estimate of seed-to-seed variance.

## Pixel Inspector

The demo runs entirely in the browser. You can draw or upload an image, see an occlusion map of which regions change the top class probability, and browse test-set mistakes and the confusion matrix.

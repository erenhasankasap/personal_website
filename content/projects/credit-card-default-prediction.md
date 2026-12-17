---
id: 3
title: "Credit Card Default Prediction"
description: "Tuning a decision tree raised recall by 20.80 percentage points. What did that cost in accuracy?"
techStack: ["Python","pandas","NumPy","scikit-learn"]
link: /projects/credit-card-default-prediction
featured: true
github: https://github.com/erenhasankasap/credit-card-default-prediction
---

## Predicting next month’s defaults

For the Social Office / TNC Group AI Development Program, I studied a binary classification problem using the UCI Default of Credit Card Clients dataset. Each row links a credit limit, demographics, repayment status, bill amounts and prior payments to whether the client defaulted the following month.

## Preparing the data

The notebook checks missing values, removes duplicate rows while ignoring ID, then drops ID. A stratified 80/20 train-test split preserves the class proportions (random seed 42). Education codes 0, 5 and 6 join category 4, and marriage code 0 joins category 3. The pipeline one-hot encodes sex, education and marriage and passes numeric columns through unchanged.

## Choosing a tree

The baseline caps depth at five. GridSearchCV compares 192 combinations of maximum depth, minimum samples per split, minimum samples per leaf and class weighting. Five-fold cross-validation on the training set ranks them by ROC-AUC. The search optimizes ranking across thresholds, while recall and accuracy describe a single classification threshold.

## What changed

Recall counts the share of actual defaults detected. It rose by 20.80 percentage points, while accuracy across all clients fell by 5.15 points. On the same split, catching more defaults alongside more total errors means additional false alarms outnumbered the defaults newly detected. F1 rose, while ROC-AUC changed by only 0.0046.

## Feature importance and limitations

The latest repayment status (PAY_0) accounted for approximately 78% of the tuned tree’s impurity-based feature importance. This measures how much its splits reduced impurity in this tree. It cannot establish causation.

These are reported notebook results from one split. The notebook also compares depths on the test set, so these estimates are exploratory. I have not independently reproduced the figures or validated this model for lending decisions.

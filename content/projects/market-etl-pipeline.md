---
id: 5
title: "Financial Market Data ETL Pipeline"
description: "A Python worker downloads five days of daily AAPL prices and volume with yfinance and loads them into PostgreSQL 15."
techStack: ["Python","pandas","SQLAlchemy","Docker"]
link: /projects/market-etl-pipeline
github: https://github.com/erenhasankasap/market-etl-pipeline
---

## From download to transaction

The worker flattens the pandas column index and converts open, high, low, close and volume values to numeric types for storage. SQLAlchemy commits the inserts into market_data together or rolls back on error.

Docker Compose runs the worker and database. A named volume preserves rows across restarts. Repeating the job can insert duplicate trading dates. Scheduling and upserts remain future work.

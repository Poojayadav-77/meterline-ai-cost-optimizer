# Meterline — AI API Cost Monitor

A full-stack starter dashboard for monitoring estimated LLM API usage and comparing model costs.

## Features
- Dashboard with monthly spend, token usage, estimated savings and annual projection.
- API spending chart and recent usage table.
- Cost calculator for GPT, Claude and Gemini example models.
- Model comparison view.
- Express API with sample model pricing and usage data.

> **Important:** The included values are demo/sample data. This package does not connect to real provider billing accounts and does not currently deploy to or integrate with AWS. Do not describe it as live billing analytics or AWS-deployed. The AWS section below is a deployment plan.

## Run locally
Requirements: Node.js 18+

### 1. Start the backend
```bash
cd server
npm install
npm run dev
```
Backend runs at http://localhost:4000

### 2. Start the frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## AWS deployment plan
A practical AWS deployment would use:
- **Amazon S3 + CloudFront** to host the built React frontend.
- **AWS App Runner** (or ECS Fargate) to run the Express API.
- **Amazon CloudWatch** for application logs and monitoring.
- **AWS Secrets Manager** for provider API credentials if real integrations are added.
- **Amazon RDS or DynamoDB** for persistent usage records in a production version.

These are proposed deployment components; they are not configured by this repository.

## Project structure
```text
meterline-ai-cost-optimizer/
  client/   React + TypeScript + Vite dashboard
  server/   Node.js + Express + TypeScript API
```

## Demo data
All costs, tokens and savings shown are illustrative values intended for demonstrating the interface and calculation flow.

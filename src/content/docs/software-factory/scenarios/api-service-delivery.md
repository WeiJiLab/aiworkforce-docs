---
title: "API and service delivery"
description: "Deliver API and service changes through repository execution, automated checks, runtime verification, and release review."
sidebar:
  label: API and service delivery
last_verified: "2026-12-02"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-02"
---

Use the Software Factory to deliver API and service changes from a confirmed card to a reviewed candidate. The development stage works in the authorized repository and execution environment. Build and test stages run the project checks, exercise the service contract, and collect the runtime evidence needed for release review.

This scenario covers backend services, HTTP APIs, workers, scheduled jobs, and service changes that do not require a browser or mobile simulator as their primary verification surface.

## When to use this scenario

API and service delivery fits work such as:

- adding or changing an HTTP endpoint
- changing request validation, authorization, or response data
- updating a background worker or scheduled job
- checking database or message-consumer integration
- diagnosing a service error with logs and a reproducible request

## How an API or service card moves

1. Confirm the endpoint or service boundary, request and response contract, permissions, test data, and failure cases.
2. Implement the change in the authorized repository and record the candidate revision.
3. Build the candidate and run the repository's unit, integration, contract, and migration checks that apply to the card.
4. Start or deploy the candidate in the selected test environment.
5. Exercise the agreed requests or job input and collect response, log, metric, and persistence evidence.
6. Review the evidence and decide whether to merge, release, or return the card for changes.

## Example acceptance criteria

```text
Given an authenticated caller with access to an order
When the caller requests the order by ID
Then the service returns the order with its current status

Given a caller without access to the order
When the caller requests the order by ID
Then the service returns the documented authorization error

Given an unknown order ID
When the caller requests the order by ID
Then the service returns the documented not-found response
```

Keep one observable result per acceptance case. Include representative data, authorization context, expected status, response shape, and side effects on the card.

## Evidence for review

A service verification record should include the candidate revision, build and test commands, test environment, request or job input, response or output, relevant logs, migration result, persistence or message evidence, and the final verification result. Record skipped checks and the reason they did not run.

Use [Build and test](/software-factory/build-test/) for the test record, [Quality gates](/software-factory/quality-gates/) for advancement rules, and [Evidence and traceability](/software-factory/evidence/) for the handoff record.

## Continue with the delivery path

Start with [Requirements → card](/software-factory/requirements-to-card/), continue with [Card → pull request](/software-factory/card-to-pr/), and use [Pull request → merge](/software-factory/pr-to-merge/) for verification and release review.

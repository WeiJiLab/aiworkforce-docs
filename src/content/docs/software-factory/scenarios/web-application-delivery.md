---
title: "Web application delivery"
description: "Deliver browser-based application changes through implementation, browser verification, evidence review, and release."
sidebar:
  label: Web application delivery
last_verified: "2026-12-02"
translation:
  source: en
  status: complete
  sourceVersion: "2026-12-02"
---

Use the Software Factory to deliver a browser-based application from a confirmed card to a reviewed change. The development stage works in the authorized repository and environment. The verification stage uses the built-in Browser mode to open the target application, exercise the agreed flow, and return the evidence needed for review.

Browser verification belongs to the same delivery loops as mobile, API, and service work. The scenario changes the execution evidence while the card, handoff, review, and release decisions stay in the delivery workbench.

## When to use this scenario

Web application delivery fits work such as:

- implementing a page, component, or user flow
- checking a preview, staging, or internal application
- validating forms, navigation, permissions, and visible state
- reproducing a customer issue in a browser session
- collecting screenshots and browser results before release

## How a web card moves

1. Confirm the target application, environment, user role, test data, and observable acceptance criteria.
2. Implement the change in the authorized repository and record the candidate revision.
3. Deploy or start the candidate in the environment selected for the card.
4. Use Browser mode to run the agreed flow and inspect the result.
5. Attach the candidate revision, target URL, browser results, screenshots, and verification outcome to the delivery record.
6. Review the evidence and decide whether to merge, release, or return the card for changes.

## Evidence for review

A browser verification record should include the candidate revision, target environment, user role, steps performed, screenshots or captured page state, test result, and any console or network evidence required to explain a failure. Link each artifact to the acceptance criterion it covers.

The card remains the source of the agreed scope and test data. Keep credentials in the configured connection or execution environment rather than in the card text.

## Continue with the delivery path

Start with [Requirements → card](/software-factory/requirements-to-card/), continue with [Card → pull request](/software-factory/card-to-pr/), and use [Pull request → merge](/software-factory/pr-to-merge/) for verification and release review.

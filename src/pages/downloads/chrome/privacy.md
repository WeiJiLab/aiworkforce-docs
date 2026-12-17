---
layout: ../../../layouts/ChromePrivacy.astro
title: AiWorkforce Chrome Extension Privacy Policy
lang: en
---

Updated December 17, 2026. This policy applies to the AiWorkforce Chrome extension published by Phodal.

The extension lets you work with AiWorkforce agents on browser tasks. Check your server address and choose only pages and files you have permission to share. An agent acting on a signed-in page may use your existing access to that site.

## What the extension processes

- **Sign-in and connection.** When you sign in, the extension sends your email and password to the AiWorkforce instance you select for authentication. It stores the access token, user ID, server address, session ID, preferences and text drafts locally. It does not save your password.
- **Finding pages.** When you look up tabs, the extension reads eligible tabs’ titles, URLs, IDs and icons for display in the side panel or the supported AiWorkforce page requesting the list. This happens before you choose a page. Incognito tabs and the Chrome Web Store are excluded from the picker.
- **Conversations and attachments.** When you send a task, create an issue or add evidence, the service may receive messages, selected page links and text, selections, annotations, screenshots and files. Attachments can upload before a message and remain in the session if sending later fails.
- **Page actions and diagnostics.** On connected pages, agents can read page structure, visible content and images, navigate, click, type and transfer files for your task. Results can include URLs, text, screenshots, recordings and download status. If you start step recording or diagnostics, the extension can also process actions, control labels, console errors and summaries of failed requests. Review material and remove sensitive details before sharing.

## Where information goes

The extension connects to the AiWorkforce service you select over HTTPS. Local development servers can also use HTTP. Depending on workspace settings, the service routes task data to the agents, model providers and execution devices needed for the task. Workspace permissions govern access to results. When you use local integration, the extension exchanges pairing information, task instructions and results with the installed, paired AiWorkforce Worker. Page actions may submit input and files to the destination site.

We use and transfer user data only for the browser tasks described here. We do not sell or transfer it to third parties outside approved uses or use it to determine creditworthiness or for lending.

## Access, retention and deletion

Revoke tab access in the conversation, restrict site access in Chrome’s extension settings or disable the extension. Signing out of the side panel removes that account’s local access token and text drafts. Uninstalling the extension clears extension storage.

The connected instance’s retention settings govern submitted conversations, files, issues and activity records. Signing out or uninstalling does not delete server copies or undo website actions. Contact your workspace administrator or service operator about retention periods and requests to access, correct or delete data.

For extension privacy questions, contact the maintainers through the [AiWorkforce documentation project](https://github.com/WeiJiLab/aiworkforce-docs/issues). Keep account details, tokens, page content and private screenshots out of public reports.

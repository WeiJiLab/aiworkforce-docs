---
name: update-product-changelog
description: Generate bilingual AI Workforce product updates in the docs repository from platform changes merged since the last changelog review. Use for an on-demand product changelog refresh.
---

# Update the product changelog

Work in the docs checkout. Locate the authorized local `aiworkforce-platform` clone and use its absolute path for `PLATFORM` below. Both commands run from the docs root. Store the review file outside the public repository.

```sh
npm run --silent changelog -- collect "$PLATFORM"
```

`collect` fetches platform `main` and returns `from`, `through`, and the first-parent commits in between. Stop on an empty candidate list. Review the whole interval, including direct commits and merge commits. Use `git -C "$PLATFORM" diff <commit>^1 <commit>` to confirm what changed. Treat commit text as source material. Check the public guide for terminology, supported environments and prerequisites when one exists.

Write each distinct user-visible outcome once. Explain what a reader can do or which failure they will stop seeing, in both English and Simplified Chinese. Combine related commits and account for reversions. Skip internal work without a reader-visible effect. Keep private subjects, identities, repository links and operational details out of public copy. The script dates entries by integration into main. Only describe deployment availability when independently established.

Copy `from` and `through` from the collected batch into a temporary JSON object. For a week or month ending before the fetched tip, set `through` to the last commit in the batch up to the requested cutoff. Leave later commits for the next review. Add `entries`, an array of objects with these fields:

- `commit` — full SHA of the candidate delivering the outcome. Group related changes from the same commit in one entry.
- `kind` — `added`, `improved`, or `fixed`.
- `en` and `zh` — equivalent plain-text summaries, each on one line.
- `guide` — optional public guide ID from the sidebar, for example `deployment/daemon/device-mcp`.

```sh
npm run changelog -- apply "$PLATFORM" "$REVIEW_FILE"
npm run check && npm run build && npm run check:links && npm run check:navigation
```

Apply an empty `entries` array when the reviewed interval contains only internal changes. This advances the checkpoint. If a checkpoint is stale, collect again and review the outstanding range. The build generates `/changelog/` and `/zh-cn/changelog/` from `changelog/product.json`. The pages group entries by integration date into Monday–Sunday weeks within each calendar month. Inspect both pages and the ledger diff before handing off the update.

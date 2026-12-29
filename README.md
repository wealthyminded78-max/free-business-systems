# Wealthy Minded · Free Business Systems

How many sales cover your overhead? Can you publish four posts this week? What should a six-hour project cost?

**[Use the tools online](https://wealthyminded.co/tools)** or download [business-tools.html](business-tools.html) using GitHub’s Download raw file button and open the saved file in a browser. The three calculators run locally without an account, installation, tracking scripts or network requests. Links to the online versions open the website.

## Try these numbers

| Decision | Example | Expected estimate |
| --- | --- | --- |
| [Break-even sales](https://wealthyminded.co/tools/break-even) | $300 overhead, $25 price, $10 unit cost | 20 sales cover overhead. 60 leave $600. |
| [Weekly content](https://wealthyminded.co/tools/content-planner) | 180 minutes, 30 setup, 35 creating and 15 reviewing per post | 3 posts fit. A fourth needs another 50 minutes. |
| [Freelance quote](https://wealthyminded.co/tools/freelance-pricing) | $3,200 monthly pay plus $400 overhead, 80 billable hours | $45/hour. Six hours and $20 direct costs come to $290. |
| [2026 1099 threshold checker](tools/1099-threshold-checker-2026/index.html) | $2,000 1099-NEC, $10 royalties, $600 attorney proceeds, >$20k & >200 1099-K, 10+ combined returns | Flags filing triggers, Feb 1, 2027 NEC deadline, mandatory e-file, and $60–$690 late penalty exposure. |

## What changes the answer?

- **Break-even** divides fixed costs by the amount left after one sale’s variable costs. Round up to a whole sale. If a discount drops the price from $25 to $20, the same business needs 30 sales to break even.
- **Content capacity** subtracts setup once, then divides the remaining time by the full production time per post. Round down. Count captions, accessibility checks and scheduling.
- **Freelance pricing** divides pay plus overhead by billable hours and rounds the rate up to a cent. Multiply by project hours and add project costs once. Adjust for revisions, taxes and fees as appropriate.

Examples assume one currency and steady costs. They illustrate planning decisions and do not predict sales.

## Two workflows to try

### 1. Turn an inquiry into a follow-up

1. Create a Google Form with name, email, requested service and project details. Collect only what you need.
2. In Responses, link a spreadsheet. Enable notifications for new responses. Keep the response sheet private.
3. In the first empty columns, add Status and Next follow-up. Use a dropdown with New, Contacted, Booked and Closed.
4. Send a test inquiry with your own details. Confirm one row and one notification, then mark it Contacted. Delete test data when finished.
5. Each workday, filter for open items due today or earlier. If you need to sort, keep entire rows together.

[Walk through the lead tracker](https://wealthyminded.co/articles/free-lead-tracker) · [Google Forms response settings](https://support.google.com/docs/answer/139706)

**Draft a reply** after removing names, addresses and private details.

> Using only [service], [requested scope] and [confirmed availability], draft a friendly reply under 90 words. Ask one question about the biggest missing detail. Do not promise a price or date. Flag anything I must verify separately.

### 2. Flag an overbooked content calendar

In a spreadsheet put available minutes, setup, creation per post, review per post and desired posts in A2 through E2. Use nonnegative whole numbers.

- Capacity in F2 — `=IF(C2+D2>0,INT(MAX(0,A2-B2)/(C2+D2)),"Check time")`
- Extra minutes needed in G2 — `=MAX(0,B2+E2*(C2+D2)-A2)`
- Highlight G2 when greater than zero. Copy the row for each week. Try 180, 30, 35, 15 and 4. Expect 3 and 50.

**Plan the week**

> I have [F2] post slots for [audience]. Turn [one verified example] into a weekly plan with one distinct question per slot, a visual idea and a useful action. Avoid unsupported claims. If there are zero slots, suggest one way to reduce scope.

Review every draft yourself before publishing. [More on writing precise prompts](https://wealthyminded.co/articles/ai-prompt-architecture).

## Quick checks

Change price to match unit cost and confirm a warning. Set setup above the weekly budget and expect zero posts. Enter zero billable hours and expect validation. Reset each example to restore the table values.

Built by [Wealthy Minded](https://wealthyminded.co) for independent creators and small businesses.


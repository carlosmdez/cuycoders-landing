---
title: 'How secure are apps built with AI?'
description: 'What three recent investigations found, plus five tests you can run on your own app before you welcome users.'
locale: en
translationKey: ai-app-security
published: 2026-12-22
category: 'Artificial intelligence'
readTime: 4
---

An app built with AI can look finished while its database is wide open. The people using it won’t notice, because the screens work. These investigations show how often it happens and what you can check in yours.

## What has been found

**Almost half of the code tested had flaws.** Veracode tested more than 100 AI models in 2025 and reported that [45% of samples failed its security tests](https://www.veracode.com/blog/genai-code-security-report/). It also found that newer models wrote code that worked better but was no more secure.

**Keys and personal data are in plain view.** Escape analyzed about 1,400 public apps made with these tools. It found [more than 400 exposed secrets and 175 cases of personal data](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/).

**It can happen to a popular project.** In February 2026, Wiz published the case of Moltbook, a social network whose founder said he hadn’t written a single line of code. Its database [exposed 35,000 email addresses and 1.5 million keys](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys). The team secured it within hours of being told.

Veracode and Escape sell security products, so read their figures as a signal rather than a measure of your app. What you can do is test it.

## Five tests for your app

Run these only on your own app, with test accounts.

1. **Create two users.** Save something with the first and look for it with the second. It shouldn’t appear.
2. **Change the number in the address.** If you see something like `/orders/15`, try `/orders/14`. You should be denied access if it isn’t yours.
3. **Sign out and open an internal link.** It should take you to the sign-in page.
4. **Look for keys in the browser.** Open the developer tools and search the page’s files for words like `secret` or `service_role`. Some keys are public by design, but secret ones should never be there.
5. **Ask about backups.** Find out where they’re stored and when one was last restored.

## If something fails

First, replace any secret key that was visible. Deleting it from the code isn’t enough, because someone may have copied it. Then fix the permissions in the database as well as those on the screen.

You can ask the same AI tool to fix it. Run the five tests again afterwards, because one fix can open another problem.

If your app takes payments or stores other people’s data, have someone else review it. At Cuy Coders we offer [a review with a report and a quote](/en/launch-ai-app/) before launch. You can also read [how to launch your app step by step](/en/blog/en-launch-ai-app/).

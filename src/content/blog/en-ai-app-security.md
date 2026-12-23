---
title: 'How secure are apps built with AI?'
description: 'What three recent investigations found, plus five tests you can run on your own app before you welcome users.'
locale: en
translationKey: ai-app-security
published: 2026-12-22
category: 'Artificial intelligence'
readTime: 4
takeaways:
  - 'An app can work well and still leave data exposed.'
  - 'Two test accounts can reveal one of the most serious flaws.'
  - 'If a secret key is visible, replace it. Deleting it isn’t enough.'
---

An app built with AI can look finished while its database is wide open. The people using it won’t notice, because the screens work. These investigations show how often it happens and what you can check in yours.

## What has been found

<div class="stats">
<p><b>45%</b> of code samples failed Veracode’s security tests</p>
<p><b>400+</b> exposed secrets in the Escape study</p>
<p><b>175</b> cases of visible personal data in that same study</p>
</div>

**Almost half of the code tested had flaws.** Veracode tested more than 100 AI models in 2025 and reported that [45% of samples failed its security tests](https://www.veracode.com/blog/genai-code-security-report/). It also found that newer models wrote code that worked better but was no more secure.

**Keys and personal data are in plain view.** Escape analyzed about 1,400 public apps made with these tools. It found [more than 400 exposed secrets and 175 cases of personal data](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/).

**It can happen to a popular project.** In February 2026, Wiz published the case of Moltbook, a social network whose founder said he hadn’t written a single line of code. Its database [exposed 35,000 email addresses and 1.5 million keys](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys). The team secured it within hours of being told.

Veracode and Escape sell security products, so read their figures as a signal rather than a measure of your app. What you can do is test it.

## Five tests for your app

Run these only on your own app, with test accounts.

| Test       | What to do                                             | Correct result                  |
| ---------- | ------------------------------------------------------ | ------------------------------- |
| Two users  | Save something with one and look for it with the other | It doesn’t appear               |
| Address    | Change `/orders/15` to `/orders/14`                    | Access denied if it isn’t yours |
| Signed out | Sign out and open an internal link                     | You reach the sign-in page      |
| Keys       | Search the page’s files for `secret` or `service_role` | No secret keys                  |
| Backups    | Ask when one was last restored                         | There’s a recent date           |

> Found a key on your page? Check the provider’s documentation to identify its type. For example, [Supabase distinguishes between publishable and secret keys](https://supabase.com/docs/guides/getting-started/api-keys). Secret keys belong on the server.

## If something fails

<ol class="flow">
<li><b>1. Replace</b> Change every secret key that was visible</li>
<li><b>2. Fix</b> Correct permissions in the database and on the screen</li>
<li><b>3. Repeat</b> Run the five tests again</li>
</ol>

You can ask the same AI tool to fix it. Run the tests again either way, because one fix can open another problem.

If your app takes payments or stores other people’s data, have someone else review it. At Cuy Coders we offer [a review with a report and a quote](/en/launch-ai-app/) before launch. You can also read [how to launch your app step by step](/en/blog/en-launch-ai-app/).

---
title: 'How to launch an AI-built app without surprises'
description: 'What to check before putting an app made with Lovable, Cursor, Bolt or Claude Code online, and how to choose where to host it.'
locale: en
translationKey: launch-ai-app
published: 2026-12-22
category: 'Launching apps'
readTime: 5
takeaways:
  - 'Before sharing the link, check keys, permissions, database, local addresses and payments.'
  - 'You can host it where you built it, in the cloud or with a managed service.'
  - 'You often don’t need to build it again.'
---

You described your idea to an AI tool and had a working app by the end of the afternoon. Now you want customers to use it, and the questions begin: where does it live, how do you connect your domain and what happens to the data?

You can launch it, often without rebuilding. A few areas are worth checking before you share the link.

## Preview and production are different places

|             | Preview        | Production             |
| ----------- | -------------- | ---------------------- |
| Who uses it | Only you       | Several people at once |
| Data        | Test data      | Your customers’ data   |
| If it stops | Nobody notices | Your service stops     |
| Errors      | You see them   | A customer finds them  |

That’s why an app can look finished and still fail on day one. Look for these problems first.

## What to check before you share the link

**Keys.** Apps connect to other services with private keys. If one ends up in the code sent to the browser, anyone can copy it and use it in your name. Keys belong on the server as environment variables. If you have already exposed one, replace it. Deleting it from the code isn’t enough.

**Permissions.** Create two test accounts and try to see one account’s data from the other. Try changing the number in the page address too. Hiding a button doesn’t protect data. The rule has to live on the server or in the database.

**The database.** Some prototypes store information in a file on the server, and several hosting services erase that file with every deploy. For real data, use a database such as PostgreSQL with automated backups. Have someone restore a test copy, because a backup nobody has tried may not work.

**Local addresses.** Search your code for `localhost`. It refers to your own computer and doesn’t exist anywhere else. It often shows up in API connections and email links.

**Payments and email.** Complete a purchase in test mode. Check what happens when a card is declined and whether your emails reach the inbox.

> Request a password reset for a test account and open the email on your phone. Check that the link takes you to your app’s domain and that you can finish resetting the password.

## Keep it or build it again?

| Keep the app if                | Build it again if                     |
| ------------------------------ | ------------------------------------- |
| The main feature already works | You can’t export the code             |
| The data is well organized     | The data no longer fits what you need |
| Problems are in specific parts | Every fix breaks something else       |

## Where to host your app

| Option             | Advantage         | What you handle                     | Good for        |
| ------------------ | ----------------- | ----------------------------------- | --------------- |
| Where you built it | Fastest route     | Limits and data export              | Trials          |
| Your own cloud     | More control      | Server, backups and a variable bill | Technical teams |
| Managed            | Fixed monthly fee | Choosing the right provider         | Business apps   |

For a trial with friends, the first is usually enough. If you’ll take payments or store customer data, think about who will respond when something breaks.

## After launch

You can keep improving your app with AI. Store the code on GitHub, make changes in a copy and test them before they reach the version your customers use. If something goes wrong, you can return to the previous one.

Decide who reviews errors, who updates libraries and how often backups are tested.

If you’d rather leave that part to someone else, [we review and launch your app](/en/launch-ai-app/), and you can keep it on one of our [hosting plans with maintenance](/en/managed-hosting/).

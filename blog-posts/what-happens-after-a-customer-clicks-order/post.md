---
title: "What happens after a customer clicks order?"
description: "How an online order moves from pending to dispatched in the shop and dashboard I built for Bifesta Sri Lanka, and why the stock count stays right."
date: 2026-12-18
tags: ["Project showcase","E-commerce","Inventory","Sri Lanka"]
cover: "cover.jpg"
coverAlt: "A phone showing the Bifesta shop next to a phone showing an order in the dashboard"
seoTitle: "What happens after a customer clicks order"
metaDescription: "See how an online order moves from pending to approved to dispatched, and how a simple dashboard keeps the stock count right."
category: "Project showcase"
keyword: "online order and stock management"
---

A customer clicks "order" and sees a thank you page. For the shop, the work has only just started.

Someone has to check the order, keep the right items aside, send them and update the count. When that happens in a notebook or a group chat, things slip. I built an online shop and order dashboard for [Bifesta Sri Lanka](https://bifestasrilanka.com), a Japanese micellar cleansing brand, and this is how an order moves through it.

![The Bifesta shop on a phone, shown while adding a product to the bag](shop.webp "The shop on a phone, using practice data")

## The brief

The old website could not sell, and there was no single place for products, stock and orders. The brief was a storefront that feels as clean as the packaging, takes orders in English, Sinhala and Tamil, and comes with a dashboard the team can run without a developer.

I built it as 2 parts: the shop that customers see and a separate dashboard for the team. When a product is added in the dashboard, it shows up on the website in about a minute.

## 1. A new order changes nothing yet

A new order arrives as "pending". Stock does not move.

That sounds odd, but it matters. Anyone can place an order, including by mistake. The team looks first, then decides.

## 2. Approval keeps the items aside

The system tracks 2 numbers for each product:

- **On hand:** what is physically on the shelf.
- **Reserved:** what is already promised to an approved order.

The difference is what you can still sell. If you have 10 on the shelf and 4 reserved, only 6 are available.

Approval reserves every item in the order or none of them. You never end up with half an order held. The database also refuses impossible numbers, such as reserving more than you have.

![The order page in the dashboard with an order waiting for approval](order.webp "The team checks the order before approving it. Practice data.")

## 3. Dispatch takes it off the shelf

The count drops when the order is dispatched, not before. If an order is cancelled or put on hold before that, the reserved items become available again.

If it is cancelled after dispatch, nothing comes back automatically. The goods are not on your shelf yet. When they return, someone records it.

![Diagram: an order moves from pending to approved to dispatched, and what happens to stock at each step](flow.webp)

## The small rules that save arguments

These are not exciting features. They are the ones that stop the daily "who changed this?" conversation:

- Every stock change is recorded as a movement.
- If 2 team members open the same order, the second is told who already handled it.
- Damaged items that arrive from a supplier are noted, but never counted as stock.
- A product is not counted until someone enters an opening count. A system should not guess.

## What this means for your business

You may not need a full online shop. But ask yourself 3 questions:

1. When an order comes in, where is it written down?
2. How do you know an item is not already promised to someone else?
3. If a count is wrong, can you find out why?

If the answers depend on one person's memory, that is the problem to solve first. Sometimes a well organised spreadsheet is enough. When several people take orders at once, a system that [reserves stock for you](/services) starts to pay for itself in saved mistakes.

If you want to talk through how orders work in your business, [get in touch](/contact). If your website is the weak point, start with [these 5 checks](/blog/is-your-business-website-losing-enquiries).

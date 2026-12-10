# Project Overview — Budget Buddy

## Purpose

Budget Buddy helps university students control their monthly spending. The student sets a monthly budget, records each expense (name, amount, category, date), and immediately sees how much is spent, how much is left, and whether they are getting close to the limit.

It is an HCI course project built with HTML, CSS and basic JavaScript, saving data in LocalStorage. It works without a server or internet connection.

## Features

| Feature | Details |
|---|---|
| Dashboard | Total budget, total expenses, remaining balance (red when negative), number of transactions |
| Set budget | Monthly amount in EGP; the button becomes "Update Budget" once set |
| Add expense | Name, amount, date (today by default), category chosen from 6 icon buttons |
| Categories | 🍔 Food, 🚌 Transportation, 🎓 University, 🛍️ Shopping, 🎮 Entertainment, 📦 Other — each with its own color label |
| Expense list | Newest first; each row shows icon, name, colored category label, date and amount; Delete with confirmation |
| Filtering | By category, with a summary line "Showing 2 of 6 expenses · Total: 85.00 EGP" |
| Budget warning | Message and bar color change at 70 %, 90 % and 100 % of the budget |
| Progress indicator | A bar showing the percentage of the budget used, with marks at 70 % and 90 % |
| Spending by category | A simple bar chart made with HTML/CSS only (no chart library) |

## HCI goals and how they are met

| Goal | Implementation |
|---|---|
| Simple data entry | Four fields; today's date pre-filled; category by one tap; after adding, the date is kept and the cursor returns to the name for the next expense |
| Clear financial information | Large amounts with thousands separators (1,234.50 EGP); remaining balance in red when negative; percentages next to amounts |
| Preventing mistakes | Amounts must be > 0, at most 2 decimals and at most 1,000,000 (catches an extra zero); dates cannot be in the future; confirmation before going over budget, before saving a budget lower than what was already spent, and before deleting |
| Easy navigation | One page with three anchor links (Dashboard, Add Expense, Expenses) |
| Clear warnings | Four warning levels with icon, words, color and the exact amount left or over |
| Consistent design | Each category keeps the same icon and color in the form, list, labels and chart |

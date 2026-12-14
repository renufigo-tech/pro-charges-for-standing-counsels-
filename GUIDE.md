# Standing Counsel professional-charges calculator (CBDT Instruction No. 7/2016)

You get one file, `counsel-fees.html`. Save it on the office computer and double-click it to open it in Chrome or Edge. Nothing is installed, nothing is built, no server is used and no internet is needed. It has four tabs:

1. **Fee rules & office**: every Annexure II rate and limit, each with its para number, and all of them editable. It also holds the court holidays, the bilingual letterhead (taken from your office's letter of 02.02.2026), the approval chain and the person who signs letters.
2. **Case bill / Retainer bill**: you type the bill in the same row order as Proforma 'X'. The tool works out each line, cites the para, applies the deductions, and shows Claimed, Admissible, Passed and Disallowed for the Senior and the Junior separately, with the total in words.
3. **Approval papers** (one click): this gives the **computation sheet**, the **order sheet** in noting style that ends with the approval chain ITO/Inspector → Addl. CIT → CIT (J) → Pr. CIT, and, when anything was deducted, the **letter to the counsel** giving the deduction row by row, on the Hindi/English letterhead. You can click into the papers to change the wording before you print.
4. **Register**: every saved bill, which you can view for all counsels or one counsel. It records received, scrutinised, deduction-letter, passed and paid dates, the payment reference, and the claimed and passed totals. A bill is flagged in red once it passes the **30-day scrutiny limit of Para 12.4**, and a deduction letter is flagged when it is not sent **within a week of scrutiny (also Para 12.4)**.

## Using it

- **First day:** open *Fee rules & office* and check each value against the Instruction (the defaults are the 07.09.2016 rates). Add the Madras High Court holidays and fill in the signing officer's name. Then press **Save**.
- **A bill arrives:** go to *Case bill*. Enter the counsels' names, the Junior's role (none / assisted / argued independently), the case particulars, the nature of the case (main / connected / covered), and the receipt date. Under *Where is the appearance fee claimed?* keep **High Court (rows 1-3)**, or choose **Other Court / ITAT (row 16)** when the counsel appeared before the ITAT or another Court or body and claims that fee in Proforma row 16 (Para 7). Either way, the hearings themselves are entered in rows 1-3, and the tool prices them at the Para 1 rates. Then go down the Proforma 'X' rows, entering the **number** of items in the *No.* column and the **amounts the counsel claimed** in the *Claimed Sr / Jr* columns. If the counsel has entered rows 8 and 12 (his own "(-)" deductions for late copies), type those figures as plain numbers. Fill in the certified-copy dates (rows 6–12) and any expenses, travel or special work.
- **Second or later bill in the same case:** press **Fill from register**. This picks up what earlier bills in the case actually **passed** against the per-case limits: the first-hearing fees of Paras 1.1 and 1.3, non-effective hearings, the conference fee, the CMP fee, the Rs. 1,000 Para 9 fee, and clerkage for the case or batch. A fee that was admissible but not claimed, and so not paid, does not use up a limit. A bill ticked *Returned* in the Register is not counted. For bills paid before you started using the tool, enter those figures yourself. If the case has gone to a Division or Full Bench, raise *Benches heard* so that a new first-hearing fee is allowed (Para 11.6).
- **Save to register**, then **Approval papers** → **Print**. Choose A4 in the print dialog.
- **Afterwards:** in *Register*, enter the date the deduction letter was sent (the order sheet states the last date, a week after scrutiny), the *Passed on* date when the bill is approved and the *Paid on* date and payment reference when it is paid. **Print register** gives the running record for all counsels or for one.
- **Backup:** bills are kept inside this browser on this computer. Tick *Returned* for a bill sent back without being passed. Use **Download backup** in *Register* every week and keep the file on a pen drive or a shared folder. **Restore backup** brings everything back, for example after you clear the browser or move to a new computer. Keep opening the file from the same place, in the same browser.

## How each line is computed (Annexure II)

| Proforma 'X' row | Rule applied | Para |
|---|---|---|
| A1–A3 Appeal memo / writ / counter | Rs. 6,600 each, in connected cases too (Para 2.1 has no reduction). An office that reads Para 2.2's 1/6th rule as covering 2.1 can switch it on | 2.1 |
| A4 Rejoinder / written submission | Rs. 3,600 each; in a connected case, 1/6th (Rs. 600) | 2.2 |
| A5 Written opinion | Rs. 3,600 | 2.3 |
| B1 Admission stage | Rs. 3,000 for the first effective hearing (once per case, or once per Bench) + Rs. 1,500 each later one | 1.1, 1.2, 11.6 |
| B2 First hearing after admission | Rs. 6,600, once per case (or once per Bench) | 1.3, 11.6 |
| B3 Later hearings | Rs. 2,400 each effective hearing; Rs. 500 each non-effective, at most 3 per case | 1.4, 1.4.1 |
| B1–B3 connected / covered | All hearing fees in the case replaced by Rs. 1,000, paid once per case | 9.1, 9.2 |
| B1–B3 uncontested | 1/3rd of the hearing fee (after Para 9). If the case is restored and decided in contest, the remaining 2/3rd is paid | 10 |
| B4 Certificate of fitness | Rs. 3,000 per application | 1.5 |
| B5 CMP | Rs. 2,400, once per case | 1.6 |
| B8 Late application for certified copy | Minus 20% of the appearance fee, rows (1)+(2)+(3) if applied more than 2 working days after the judgment, not counting the judgment date | 11.7.1 |
| B12 Late delivery of certified copy | Minus 20% of the appearance fee, rows (1)+(2)+(3) if handed to the CIT more than 3 working days after the ready date (5 if the CIT sits in another city). Not deducted when the proviso is met | 11.7.2 |
| B13 Conference | Rs. 1,200 each, at most Rs. 3,600 per case | 3 |
| B14 Clerkage | 10% of drafting and appearance fees, at most Rs. 8,000 per case or batch (Senior and Junior together) | 5 |
| B15 Out of pocket | Expenses per the counsel's account, minus the advance already paid | 6 |
| B16 Other Court / ITAT / statutory body | Appearance fee at the Para 1 rates (with Paras 9 and 10), when that option is chosen. Out of headquarters: Rs. 5,100 a day in addition; fare and road mileage at actuals; Rs. 900 conveyance per visit; hotel at actuals up to Rs. 5,000 (Sr) or Rs. 3,000 (Jr) a day | 7(a), 7(b), 7(c) |
| B17 Special work | Rate fixed by the CCIT, at most Rs. 2,000 a day | 8 |
| Junior assisting | 1/3rd of every item in Paras 1–3; full amount if the Junior argued independently | Note below Para 3 |
| Retainer | Senior Rs. 15,000, Junior Rs. 7,500 a month (Chennai is an "other station"); Rs. 20,000 / 10,000 for Delhi and Mumbai | 4 |
| Office deduction "Others (specify)" | Any amount you disallow on your own reading, e.g. no legal work (11.2) or an adjournment fee (11.3), with the reason printed | Proforma 'X' |

**Claimed vs passed.** For each Proforma row, the amount passed is the claim or the admissible amount, whichever is lower. Rows 1–3 are compared together, because Paras 9, 10 and 11.7 all work on "(1)+(2)+(3)". When the appearance was before the ITAT or another Court and is claimed in row 16, the hearing fee is compared with the row 16 claim together with any Para 7(b)/(c) items, because Para 7(b) pays the daily fee "in addition to the normal appearance fee" in that same row. If a row 16 claim is entered while High Court is selected, the tool warns you to switch. Disallowed = claimed − passed. Every disallowed rupee therefore traces to one row and one reason, and the deduction letter adds up exactly. If something is admissible but was not claimed, it is not paid and the tool notes it. If you leave every claim box blank, the tool shows only the admissible amount.

## Readings of unclear points (the calculation depends on these)

Wherever a value below is a rule setting, you can change it in *Fee rules*. Any real doubt goes to the Pr.CCIT, whose decision is final under para 13 (CBDT modification dated 18.10.2016).

1. **Junior's 1/3rd** applies to the items in Paras 1–3, because the note sits below Para 3 and refers to the items "specified above". Out-of-headquarters fees, special work and out-of-pocket costs are paid in full to whichever counsel did that work. Clerkage is 10% of each counsel's own fees.
2. **Clerkage cap** of Rs. 8,000 is for the *case or batch*, Senior and Junior together, and applies across bills. Earlier bills are counted through the "main case No." (batch) field. Clerkage is worked on the fees after Paras 9 and 10 and before the Para 11.7 deductions, which are penalties and not a reduction of the fee.
3. **Para 9 Rs. 1,000** replaces all hearing fees (rows 1–3) of a connected or covered case, once per case. It is not paid per hearing or per bill. The text says "Rs. 1,000 per case as the appearance fee".
4. **Connected-case 1/6th for drafting** is applied only to Para 2.2 items (rejoinder / written submission / pleading in answer), because that is where the sentence stands. Para 2.1 memos, writs and counters are paid at Rs. 6,600 each even in a connected case. If your office or the Pr.CCIT reads "the drafting fee" in Para 2.2 as covering Para 2.1 too, set "Apply the 1/6th connected-case rule to Para 2.1" to 1.
5. **"Appearance fees" for Para 10 and 11.7** means rows (1)+(2)+(3) of Proforma 'X' (Paras 1.1–1.4.1), as the Proforma itself says. It does not include the certificate of fitness or the CMP.
6. **Per-case limits** count every bill in the case, not each bill separately: the first-hearing fees of Paras 1.1 and 1.3 (each is for the *first* effective hearing, so it is paid once per case, and once more for each further Bench under Para 11.6), 3 non-effective hearings, the Rs. 3,600 conference fee and the CMP fee "per case". A bill uses up a limit only to the extent it was actually passed. If a counsel enters 2 "first" hearings, the second is not paid at the first-hearing rate, and the tool says so. Enter it as a later hearing if it was one.
6a. **Para 7(a)**: appearance before the ITAT, another Court or a statutory body is paid "same as payable for appearance before the High Court", so the tool uses the Para 1 rates and the Para 9 and 10 rules, and the Junior's 1/3rd. Proforma 'X' row 16 is where such a claim goes. Para 11.7 (certified copies) is applied only if you enter the copy dates.
6b. **Para 12.4** has two time limits: scrutiny within 30 days of receipt, and any deficiency or excess claim communicated to the counsel within a week of scrutiny. The order sheet states the last date for the letter, and the Register flags a late or missing letter.
7. **Working days** for Para 11.7 leave out Sundays, Saturdays and the holidays you list; Saturday can be switched on as a working day. The 30-day scrutiny limit of Para 12.4 is counted in calendar days.
8. **Proviso to 11.7.2** applies only when all of these hold: conclusion of hearing intimated (tick box), ordinary copy given *before* the ready date, and the certified copy applied for within the 11.7.1 time.
9. **Rs. 900 conveyance** under Para 7(c) is paid per outstation visit, not per day. Road mileage is entered as worked out at the officer rates the para names.
10. **Retainer for part of a month** is paid in proportion to the days on the panel. The Instruction is silent on this, so leave the box blank for a full month.
11. **Rates over time.** Each saved bill keeps the rates it was computed with, so a later revision by the Board does not change old bills. Work done before 07.09.2016 (Instruction para 5.2, old rates) is not handled.
12. **Rounding**: each item is rounded to the nearest rupee.

## Worked checks (results the tool gives)

- Senior alone, 1 appeal memo + 1 first admission hearing: 6,600 + 3,000 + clerkage 960 = **Rs. 10,560**.
- Same work, Junior assisting: Senior Rs. 10,560, Junior 2,200 + 1,000 + 320 = **Rs. 3,520**.
- Connected case, 1 appeal memo, 1 first hearing + 2 later hearings: 6,600 + 1,000 + clerkage 760 = **Rs. 8,360** (Rs. 2,310 if the Para 2.1 connected-case switch is set to 1).
- ITAT Chennai, 1 first hearing after admission, "Other Court / ITAT (row 16)" chosen, counsel claims Rs. 6,600 in row 16 + Rs. 660 clerkage: **Rs. 7,260** passed, nothing disallowed.
- Out-of-headquarters hearing, 1 later hearing, 2 days away, row 16 claim Rs. 12,600 + clerkage Rs. 240: 2,400 + 10,200 + 240 = **Rs. 12,840** passed.
- Second bill for the same case again claiming the Para 1.3 first hearing (Rs. 6,600 + 660) after **Fill from register**: **Rs. 0** passed for it, and the letter gives the reason (fee already paid, Para 1.3, 11.6).
- Counsel claims Rs. 6,600 for the first hearing but no clerkage: Rs. 6,600 passed, and the Rs. 660 not claimed does **not** use up the Rs. 8,000 Para 5 limit for later bills.
- First hearing after admission Rs. 6,600, copy applied 4 working days after judgment: 11.7.1 deduction **Rs. 1,320**.
- Covered case where the counsel claimed Rs. 6,600 + clerkage 660: **Rs. 1,100** is passed, and Rs. 5,600 (Para 9.2) + Rs. 560 (Para 5) are disallowed and listed in the letter.
- Retainer, Junior, Chennai, 15 of 30 days in November: **Rs. 3,750**.

## Complete source: save as `counsel-fees.html`

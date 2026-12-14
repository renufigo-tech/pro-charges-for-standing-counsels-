# Standing Counsel Fee Calculator

**Current app: `counsel-fees.html`** (open it in Chrome or Edge). It covers the fee rules, case and retainer bills, the approval papers (computation sheet, order sheet, deduction letter on the bilingual letterhead) and the register. See `GUIDE.md` for how to use it and how each rule is read. It was chosen through an arena run: 4 independently built versions attacked each other, defended and were judged against Instruction 7/2016.

The earlier, simpler version is kept below in `src/` and `dist/`.

A single-page tool for the CIT (Judicial) office to check Standing Counsels' professional fee bills
against **CBDT Instruction No. 7/2016 dated 07.09.2016, Annexure II** (schedule of fees) and the
Proforma 'X' bill format.

## Use

Open `dist/counsel-fee-calculator.html` in Chrome or Edge. Nothing is installed and no server is needed.
Bills and changed rates are saved in that browser on that computer; use **Saved bills → Download backup**
regularly.

- **Case bill**: enter the drafting and hearings from the counsel's Proforma 'X' bill. The admissible
  amount is worked out line by line, with the senior and junior columns, and compared with the amount claimed.
- **Retainer bill**: monthly retainer (Para 4), proportionate for part of a month.
- **Saved bills**: register of bills with status (received, under scrutiny, sent for approval, approved, returned, paid).
- **Fee rates**: every rate is editable, in case the Board revises the schedule. Court holidays listed
  here are left out when counting working days for Para 11.7.

## How the rules are applied

| Rule | Treatment |
|---|---|
| Jr assisting Sr (Para 3 note) | Jr gets 1/3rd of every item; Sr gets the full amount. Jr arguing independently gets the full amount. |
| Non-effective hearings (1.4.1) | Rs. 500 each, at most 3. |
| Connected drafting (2.2) | 1/6th of the drafting fee for each connected case. |
| Conference (3) | Rs. 1,200 each, at most Rs. 3,600 per case. |
| Connected / covered case (9) | Hearing fees replaced by Rs. 1,000. |
| Uncontested (10) | 1/3rd of the appearance fee. |
| Clerkage (5) | 10% of drafting and appearance fees (Para 1.1 to 1.6, after Para 9 and 10, before Para 11.7 deductions), at most Rs. 8,000, worked separately for Sr and Jr. |
| Late certified copy (11.7.1, 11.7.2) | 20% of appearance fee for each lapse. Working days leave out the start date, Saturdays, Sundays and listed holidays. The 11.7.2 proviso is applied when the conclusion was intimated, the ordinary copy reached the CIT before the ready date and the copy was applied for in time. |
| Out of headquarters (7) | Daily fee Rs. 5,100, travel at actuals, Rs. 900 conveyance per visit, hotel capped at Rs. 5,000 (Sr) / Rs. 3,000 (Jr) a day. Paid to the counsel who argued. |
| Special circumstances (8) | Rate fixed by the CCIT, at most Rs. 2,000 a day. |
| Claimed vs admissible | Amount passed is the lower of the two. Once any claim is entered, a blank claim counts as nil. |

## Development

```
node --test test/calc.test.js   # calculation tests
node build.js                   # writes dist/counsel-fee-calculator.html
```

`src/calc.js` holds all the fee rules; `src/index.html` is the screen.

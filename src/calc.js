/*
 * Fee calculation for Standing Counsels of the Income Tax Department,
 * as per CBDT Instruction No. 7/2016 dated 07.09.2016, Annexure II
 * (Schedule of fees and allowances and terms of payment) and Proforma 'X'.
 *
 * All amounts are in rupees. Every rate lives in DEFAULT_RATES so the office
 * can change it from the Fee rates screen if the Board revises the schedule.
 */
(function (root) {
  'use strict';

  var DEFAULT_RATES = {
    // Para 1 - appearance in the High Court
    admissionFirst: 3000,          // 1.1 first substantial and effective hearing at admission stage
    admissionSubsequent: 1500,     // 1.2 each subsequent effective hearing up to admission
    regularFirst: 6600,            // 1.3 first effective hearing after completion of pleadings
    regularSubsequent: 2400,       // 1.4 each subsequent effective hearing
    nonEffective: 500,             // 1.4.1 non-effective hearing
    nonEffectiveMaxCount: 3,       //       subject to maximum of 3 hearings
    certificateOfFitness: 3000,    // 1.5 certificate of fitness u/s 261 (each application)
    cmp: 2400,                     // 1.6 civil miscellaneous application (per case)
    // Para 2 - drafting
    draftOriginal: 6600,           // 2.1 appeal memo / writ petition / counter affidavit
    draftAnswer: 3600,             // 2.2 rejoinder / written submission
    connectedDraftFraction: 1 / 6, // 2.2 connected cases: 1/6th of drafting fee
    writtenOpinion: 3600,          // 2.3
    // Para 3 - conference
    conference: 1200,
    conferenceMaxPerCase: 3600,
    // Para 3 (note) - junior assisting senior
    juniorAssistFraction: 1 / 3,
    // Para 4 - retainership (per month)
    retainerSeniorMetro: 20000,
    retainerSeniorOther: 15000,
    retainerJuniorMetro: 10000,
    retainerJuniorOther: 7500,
    // Para 5 - clerkage
    clerkagePercent: 10,
    clerkageMaxPerCase: 8000,
    // Para 7 - out of headquarters
    outstationDailyFee: 5100,
    outstationConveyance: 900,
    hotelMaxSenior: 5000,
    hotelMaxJunior: 3000,
    // Para 8 - special circumstances
    specialMaxPerDay: 2000,
    // Para 9 - connected / covered cases
    connectedOrCoveredAppearance: 1000,
    // Para 10 - uncontested
    uncontestedFraction: 1 / 3,
    // Para 11.7 - late certified copies
    lateCopyDeductionPercent: 20,
    ccApplyWorkingDays: 2,
    ccDeliverWorkingDays: 3,
    ccDeliverWorkingDaysOutstation: 5
  };

  function n(v) {
    var x = Number(v);
    return isFinite(x) && x > 0 ? x : 0;
  }

  function round(v) {
    return Math.round(v);
  }

  function parseDate(s) {
    if (!s) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return null;
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  }

  function iso(d) {
    return d.toISOString().slice(0, 10);
  }

  /*
   * Working days after `from` up to and including `to`, leaving out the `from`
   * date itself, Saturdays, Sundays and the listed holidays.
   */
  function workingDaysBetween(from, to, holidays) {
    var a = parseDate(from), b = parseDate(to);
    if (!a || !b) return null;
    if (b <= a) return 0;
    var hol = {};
    (holidays || []).forEach(function (h) { hol[h] = true; });
    var count = 0;
    var d = new Date(a.getTime());
    while (true) {
      d.setUTCDate(d.getUTCDate() + 1);
      if (d > b) break;
      var wd = d.getUTCDay();
      if (wd === 0 || wd === 6 || hol[iso(d)]) continue;
      count++;
    }
    return count;
  }

  /*
   * Calculates the admissible fee for one case bill (Proforma 'X').
   *
   * bill = {
   *   counsel: { hasJunior, juniorRole: 'assist'|'independent'|'none' }
   *   caseType: 'normal'|'connected'|'covered'
   *   uncontested: bool
   *   drafting: { appealMemo, writPetition, counter, rejoinder, opinion,
   *               connectedOriginal, connectedAnswer }   (counts)
   *   hearings: { admissionFirst, admissionSubsequent, regularFirst,
   *               regularSubsequent, nonEffective, certificateOfFitness, cmp,
   *               benches }                                (counts)
   *   conferences: count
   *   outOfPocket: amount
   *   outstation: { days, travel, conveyanceTrips, hotelNights, hotelActual }
   *   special: { days, perDay }
   *   copies: { judgmentDate, ccAppliedDate, ccReadyDate, ordinaryCopyDate,
   *             intimatedConclusion, ccFurnishedDate, outstationCit }
   *   claimed: { senior, junior }
   * }
   */
  function calculateCaseBill(bill, rates, holidays) {
    var R = Object.assign({}, DEFAULT_RATES, rates || {});
    var notes = [];
    var lines = [];

    var role = (bill.counsel && bill.counsel.juniorRole) || 'none';
    // Senior column share and junior column share for each item of work.
    var srShare = role === 'independent' ? 0 : 1;
    var jrShare = role === 'assist' ? R.juniorAssistFraction : role === 'independent' ? 1 : 0;
    var lead = role === 'independent' ? 'junior' : 'senior';

    function add(section, label, base, ref) {
      if (!base) return;
      lines.push({
        section: section,
        label: label,
        ref: ref,
        base: base,
        senior: round(base * srShare),
        junior: round(base * jrShare)
      });
    }

    // ---- Part A: drafting -------------------------------------------------
    var d = bill.drafting || {};
    add('A', 'Appeal memo u/s 260A', n(d.appealMemo) * R.draftOriginal, 'Para 2.1');
    add('A', 'Writ petition', n(d.writPetition) * R.draftOriginal, 'Para 2.1');
    add('A', 'Counter affidavit / other original pleading', n(d.counter) * R.draftOriginal, 'Para 2.1');
    add('A', 'Rejoinder / written submission', n(d.rejoinder) * R.draftAnswer, 'Para 2.2');
    add('A', 'Written opinion', n(d.opinion) * R.writtenOpinion, 'Para 2.3');
    add('A', 'Connected cases: original pleading (1/6th)', n(d.connectedOriginal) * R.draftOriginal * R.connectedDraftFraction, 'Para 2.2');
    add('A', 'Connected cases: answer pleading (1/6th)', n(d.connectedAnswer) * R.draftAnswer * R.connectedDraftFraction, 'Para 2.2');

    // ---- Part B: appearance -----------------------------------------------
    var h = bill.hearings || {};
    var benches = Math.max(1, n(h.benches) || 1);
    var nonEff = n(h.nonEffective);
    if (nonEff > R.nonEffectiveMaxCount) {
      notes.push('Non-effective hearings limited to ' + R.nonEffectiveMaxCount + ' (claimed ' + nonEff + ').');
      nonEff = R.nonEffectiveMaxCount;
    }
    var appearanceItems = [
      ['Admission stage: first effective hearing', n(h.admissionFirst) * R.admissionFirst, 'Para 1.1'],
      ['Admission stage: subsequent effective hearings', n(h.admissionSubsequent) * R.admissionSubsequent, 'Para 1.2'],
      ['After admission: first effective hearing', n(h.regularFirst) * R.regularFirst, 'Para 1.3'],
      ['After admission: subsequent effective hearings', n(h.regularSubsequent) * R.regularSubsequent, 'Para 1.4'],
      ['Non-effective hearings', nonEff * R.nonEffective, 'Para 1.4.1']
    ];
    var appearanceGross = appearanceItems.reduce(function (s, it) { return s + it[1]; }, 0);
    if (benches > 1) notes.push('Hearings entered cover ' + benches + ' benches (Para 11.6): enter the hearings before every bench in the counts above.');

    var caseType = bill.caseType || 'normal';
    var appearance; // amount for (1)+(2)+(3) of Part B after Para 9 / 10
    if ((caseType === 'connected' || caseType === 'covered') && appearanceGross > 0) {
      appearance = R.connectedOrCoveredAppearance;
      add('B', (caseType === 'connected' ? 'Connected case' : 'Covered case') + ': appearance fee in lieu of hearing fees', appearance, 'Para 9');
      notes.push('Hearing fees of Rs. ' + appearanceGross + ' replaced by Rs. ' + appearance + ' as a ' + caseType + ' case (Para 9).');
    } else {
      appearanceItems.forEach(function (it) { add('B', it[0], it[1], it[2]); });
      appearance = appearanceGross;
    }
    if (bill.uncontested && appearance > 0) {
      var cut = appearance - appearance * R.uncontestedFraction;
      add('B', 'Uncontested case: only 1/3rd of appearance fee payable', -cut, 'Para 10');
      appearance = appearance - cut;
    }

    add('B', 'Certificate of fitness u/s 261', n(h.certificateOfFitness) * R.certificateOfFitness, 'Para 1.5');
    add('B', 'Civil miscellaneous application', n(h.cmp) * R.cmp, 'Para 1.6');

    // ---- Para 11.7: late certified copies --------------------------------
    var c = bill.copies || {};
    var pct = R.lateCopyDeductionPercent / 100;
    var applyLate = false, deliverLate = false;
    var wdApply = workingDaysBetween(c.judgmentDate, c.ccAppliedDate, holidays);
    if (wdApply !== null) {
      applyLate = wdApply > R.ccApplyWorkingDays;
      if (applyLate) {
        add('B', 'Deduction: certified copy applied after ' + R.ccApplyWorkingDays + ' working days (' + wdApply + ' days)', -appearance * pct, 'Para 11.7.1');
      }
    }
    var limit = c.outstationCit ? R.ccDeliverWorkingDaysOutstation : R.ccDeliverWorkingDays;
    var wdDeliver = workingDaysBetween(c.ccReadyDate, c.ccFurnishedDate, holidays);
    if (wdDeliver !== null && wdDeliver > limit) {
      var ordinaryInTime = c.ordinaryCopyDate && c.ccReadyDate && c.ordinaryCopyDate < c.ccReadyDate;
      var exempt = c.intimatedConclusion && ordinaryInTime && wdApply !== null && !applyLate;
      if (exempt) {
        notes.push('Certified copy furnished late (' + wdDeliver + ' working days) but Para 11.7.2 proviso applies: hearing conclusion intimated, ordinary copy given before ready date and certified copy applied in time.');
      } else {
        deliverLate = true;
        add('B', 'Deduction: certified copy furnished after ' + limit + ' working days (' + wdDeliver + ' days)', -appearance * pct, 'Para 11.7.2');
      }
    }

    // ---- Conference --------------------------------------------------------
    var conf = n(bill.conferences) * R.conference;
    if (conf > R.conferenceMaxPerCase) {
      notes.push('Conference fee limited to Rs. ' + R.conferenceMaxPerCase + ' per case (claimed for ' + n(bill.conferences) + ' conferences).');
      conf = R.conferenceMaxPerCase;
    }
    add('B', 'Conference fees', conf, 'Para 3');

    // ---- Clerkage: 10% of appearance and drafting fee, max per case -------
    // Worked on drafting + appearance fees (Para 1.1 to 1.6) after Para 9/10 and before the
    // Para 11.7 deductions, separately for the senior and junior columns.
    var feeLines = lines.filter(function (l) {
      return l.section === 'A' || (l.section === 'B' && /^Para (1\.[1-6]|9|10)/.test(l.ref));
    });
    var clerkLine = { section: 'B', label: 'Clerkage @ ' + R.clerkagePercent + '%', ref: 'Para 5', base: 0, senior: 0, junior: 0 };
    ['senior', 'junior'].forEach(function (col) {
      var basis = feeLines.reduce(function (s, l) { return s + l[col]; }, 0);
      var clerk = basis * R.clerkagePercent / 100;
      if (clerk > R.clerkageMaxPerCase) {
        notes.push('Clerkage (' + col + ') limited to Rs. ' + R.clerkageMaxPerCase + '.');
        clerk = R.clerkageMaxPerCase;
      }
      clerkLine[col] = round(Math.max(0, clerk));
    });
    if (clerkLine.senior || clerkLine.junior) lines.push(clerkLine);

    // ---- Items that go only to the counsel who did the work ---------------
    function addLead(label, amount, ref) {
      if (!amount) return;
      var l = { section: 'B', label: label, ref: ref, base: amount, senior: 0, junior: 0 };
      l[lead] = round(amount);
      lines.push(l);
    }
    addLead('Out of pocket expenses (actuals)', n(bill.outOfPocket), 'Para 6');

    var o = bill.outstation || {};
    addLead('Out of headquarters: daily fee (' + n(o.days) + ' days)', n(o.days) * R.outstationDailyFee, 'Para 7(b)');
    addLead('Out of headquarters: travel (actuals)', n(o.travel), 'Para 7(c)');
    addLead('Out of headquarters: conveyance (' + n(o.conveyanceTrips) + ' trips)', n(o.conveyanceTrips) * R.outstationConveyance, 'Para 7(c)');
    var hotelCap = n(o.hotelNights) * (lead === 'senior' ? R.hotelMaxSenior : R.hotelMaxJunior);
    var hotel = n(o.hotelActual);
    if (hotel > hotelCap) {
      notes.push('Hotel expenses limited to Rs. ' + hotelCap + ' for ' + n(o.hotelNights) + ' days.');
      hotel = hotelCap;
    }
    addLead('Out of headquarters: hotel', hotel, 'Para 7(c)');

    var s = bill.special || {};
    var perDay = n(s.perDay);
    if (perDay > R.specialMaxPerDay) {
      notes.push('Special-circumstance fee limited to Rs. ' + R.specialMaxPerDay + ' per day.');
      perDay = R.specialMaxPerDay;
    }
    addLead('Special circumstances (' + n(s.days) + ' days)', n(s.days) * perDay, 'Para 8');

    // ---- Totals ------------------------------------------------------------
    lines.forEach(function (l) { l.senior = round(l.senior); l.junior = round(l.junior); });
    function total(col, section) {
      return lines.filter(function (l) { return !section || l.section === section; })
        .reduce(function (s, l) { return s + l[col]; }, 0);
    }
    var admissible = { senior: total('senior'), junior: total('junior') };
    var claimed = bill.claimed || {};
    var result = {
      lines: lines,
      notes: notes,
      partA: { senior: total('senior', 'A'), junior: total('junior', 'A') },
      partB: { senior: total('senior', 'B'), junior: total('junior', 'B') },
      admissible: admissible,
      claimed: { senior: n(claimed.senior), junior: n(claimed.junior) },
      lateCopy: { applyLate: applyLate, deliverLate: deliverLate, wdApply: wdApply, wdDeliver: wdDeliver }
    };
    // Amount passed is the lower of claimed and admissible. Once any claim is
    // entered, a blank claim for the other counsel counts as nil.
    var anyClaim = result.claimed.senior > 0 || result.claimed.junior > 0;
    result.disallowed = { senior: 0, junior: 0 };
    result.passed = { senior: admissible.senior, junior: admissible.junior };
    if (anyClaim) {
      ['senior', 'junior'].forEach(function (col) {
        result.disallowed[col] = Math.max(0, result.claimed[col] - admissible[col]);
        result.passed[col] = Math.min(result.claimed[col], admissible[col]);
      });
    }
    return result;
  }

  /*
   * Retainer bill for a month (Para 4). Part of a month is paid in proportion
   * to the days of engagement when daysEngaged is given.
   */
  function calculateRetainer(r, rates) {
    var R = Object.assign({}, DEFAULT_RATES, rates || {});
    var metro = r.station === 'metro';
    var rate = r.category === 'junior'
      ? (metro ? R.retainerJuniorMetro : R.retainerJuniorOther)
      : (metro ? R.retainerSeniorMetro : R.retainerSeniorOther);
    var amount = rate;
    var notes = [];
    var daysInMonth = r.month ? new Date(Date.UTC(+r.month.slice(0, 4), +r.month.slice(5, 7), 0)).getUTCDate() : 0;
    if (n(r.daysEngaged) && daysInMonth && n(r.daysEngaged) < daysInMonth) {
      amount = rate * n(r.daysEngaged) / daysInMonth;
      notes.push('Proportionate retainer for ' + n(r.daysEngaged) + ' of ' + daysInMonth + ' days.');
    }
    amount = round(amount);
    var claimed = n(r.claimed);
    return {
      rate: rate,
      admissible: amount,
      claimed: claimed,
      disallowed: claimed ? Math.max(0, claimed - amount) : 0,
      passed: claimed ? Math.min(claimed, amount) : amount,
      notes: notes
    };
  }

  var api = {
    DEFAULT_RATES: DEFAULT_RATES,
    calculateCaseBill: calculateCaseBill,
    calculateRetainer: calculateRetainer,
    workingDaysBetween: workingDaysBetween
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FeeCalc = api;
})(this);

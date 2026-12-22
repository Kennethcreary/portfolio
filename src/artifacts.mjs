// Illustrative artifacts, separate from historical outcomes and sample data.
export const artifacts = {
  schedule: {
    story: 'As a moderator, I want to know my assignment before a session so I can prepare for my role.',
    need: 'Publish a weekly plan, distribute practice across the team and handle short-term coverage without losing the original schedule.',
    decision: 'I prioritized a usable weekly rotation first. Balancing came next. I kept absence coverage and overtime separate so that neither would distort the role counts.',
    checks: [
      ['A four-week cycle is generated', 'Each of three moderators has 20 assignments and six or seven in each role. Each day has one Guide, one Pilot and one Tech.'],
      ['Tech is absent', 'Guide and Pilot keep their assignments and share Tech responsibilities.'],
      ['Guide or Pilot is absent', 'The scheduled Tech covers the missing role. The remaining moderator keeps their role. Both share Tech duties.'],
      ['Fewer than two people are available', 'Cancel operations for that day.'],
      ['Temporary coverage ends', 'The original balanced cycle still matches the schedule before the override.'],
      ['An employee requests two open dates', 'Record two requests, one per date, from a single submission.'],
      ['Overtime is recommended', 'Prioritize fewer previously approved assignments. Wait for administrator approval before finalizing.']
    ]
  },
  fulfillment: {
    story: 'As a customer, I want my order ready promptly so I spend less time waiting after I order.',
    need: 'Reduce the time from order to completion by addressing the delay in food assembly.',
    decision: 'I changed how we assembled food. The measure I could compare was the estimated time for the whole order.',
    checks: [
      ['Define the time window', 'Use the same start and finish points for every order being compared.'],
      ['Compare like orders', 'Group comparable orders and shifts before drawing conclusions about the change.'],
      ['Report the change', 'Show the baseline, the new estimate and the relative difference. Keep estimated and timed results separate.']
    ]
  },
  nonprofit: {
    story: 'As a program lead, I want to see ratings and reported actions together so I can decide what to ask participants in follow-up conversations.',
    need: 'Make program files easy to locate and summarize responses without purchasing a new database.',
    decision: 'I chose a shared folder and a Forms-to-Sheets reporting flow. That kept the prototype within budget and gave leadership a report to review.',
    checks: [
      ['Two sample submissions and a header', 'Show two responses. Only valid response dates appear in date groupings.'],
      ['A person selects two actions', 'Count one response and one selection for each chosen action.'],
      ['Attendance data is missing', 'Show response count only. Leave attendance out of the report.'],
      ['A rating is displayed', 'Name the measure and show its 1–5 scale.']
    ]
  },
  market: {
    story: 'As a coordinator, I want to compare all the replies for one event so I can give the client a clear next step.',
    need: 'Match guest count, cuisine and timing with capacity, notice and travel constraints. Track outreach by request and vendor.',
    decision: 'A request can have several vendor replies. I kept the conversation history separate from the next action so earlier replies stay visible.',
    checks: [
      ['Two trucks respond to R-01', 'Keep V-01 and V-04 attached to R-01, with separate methods and responses.'],
      ['One vendor declines', 'Keep the decline in the history and exclude that truck from available options.'],
      ['The service window is unknown', 'Ask the client for the timing before promising that all 80 guests can be served.']
    ]
  },
  store: {
    story: 'As a pickup customer, I want to check where and when my food will be ready before I place an order.',
    need: 'Connect the food truck’s menu, pickup information and brand in a storefront customers can use on a phone.',
    decision: 'I focused my design work on the menu, navigation and content, and configured Square’s ordering and pickup features.',
    checks: [
      ['A customer opens the site', 'The customer can select a pickup location and get to the menu.'],
      ['A customer adds an item', 'The Square cart shows the selection before checkout.'],
      ['A customer reviews pickup', 'The selected location and pickup time are available for review.']
    ]
  },
  events: {
    story: 'As an event coordinator, I want to see the next outstanding task for each booking so I know what to follow up on.',
    need: 'Keep the booking, payer, setup needs and remaining preparation connected to the same event.',
    decision: 'I’m prioritizing the event record and next action first. The preparation checklist gives the team more detail when it needs it.',
    checks: [
      ['A host will pay', 'Show the host as payer separately from any guest instructions.'],
      ['Setup requires power', 'Make the requirement visible in the event details and carry the check into preparation.'],
      ['A task is completed', 'Retain completed work and keep the next unfinished task visible.']
    ]
  }
};

export function behind(p) {
 const a=artifacts[p.id];
 return `<details class="behind" id="behind">
   <summary>Behind the Project</summary>
   <div class="inside">
     <p class="notice">Reconstructed examples for this portfolio. The checks describe expected behavior, with no claim of completed user acceptance testing or stakeholder sign-off.</p>
     <h3>Business requirement</h3><p>${a.need}</p>
     <h3>User story</h3><p>${a.story}</p>
     <h3>Decision and priorities</h3><p>${a.decision}</p>
     <h3>${p.id==='fulfillment'?'Proposed validation plan':'Acceptance criteria and example user tests'}</h3>
     <div class="scroll" tabindex="0" role="region" aria-label="${p.short} review criteria">
     <table class="criteria"><thead><tr><th scope="col">${p.id==='fulfillment'?'Check':'Scenario'}</th><th scope="col">${p.id==='fulfillment'?'What to verify':'Expected behavior'}</th></tr></thead>
     <tbody>${a.checks.map(([given,then])=>`<tr><th scope="row">${given}</th><td>${then}</td></tr>`).join('')}</tbody></table></div>
   </div>
 </details>`;
}

export const profile = {
  "name": "Kenneth Creary",
  "email": "kennethcreary@gmail.com",
  "linkedin": "https://www.linkedin.com/in/kennethcreary",
  "resume": "Kenneth-Creary-Resume.pdf",
  "headshot": "kenneth.webp"
};

export const projects = [
  {
    "id": "schedule",
    "visible": true,
    "featured": true,
    "title": "Internal Scheduling Tool",
    "groups": [
      2,
      3,
      5
    ],
    "url": "/scheduling/",
    "summary": "My first rotation solved a daily scramble but left us with uneven practice. I used feedback from two moderators to refine the rules and checked all 60 assignments.",
    "tags": "Google Sheets|Google Apps Script|Workforce Management|Workflow Automation|Product Development|Business Process Improvement|Systems Thinking",
    "sections": [
      [
        "Preparing before the session",
        "We had no written schedule. We picked roles just before each session, often sticking to familiar tasks and sometimes switching halfway through. The discussion might take a minute, but switching into Guide mode on the spot meant mentally running through the role while the session was starting."
      ],
      [
        "How I checked the rotation",
        "I wanted everyone to practice all three roles. In one four-week schedule, I reviewed 60 assignments across 20 workdays. Each moderator was scheduled six or seven times in each role, a difference of at most one assignment."
      ],
      [
        "What changed for me",
        "With the weekly schedule in hand, I could prepare for my role ahead of time. I felt more confident and less stressed at the start of sessions. I also noticed that teammates were more comfortable covering different roles when someone was out."
      ],
      [
        "From rotation to coordination",
        "I gathered input from two moderators, wrote the requirements and decided how coverage should work. I used ChatGPT to help write and debug Google Apps Script. I tested exceptions with the team, put the tool into use and automated weekly emails. I entered known absences manually. The tool adjusted coverage while preserving the underlying rotation."
      ],
      [
        "Coordinating overtime",
        "I separated open shifts, employee requests and approved assignments. A form lets people select several dates at once. Each date becomes its own request. The tool prioritizes employees with fewer approved overtime assignments and leaves the final call to an administrator. A log tracks which dates we emailed to the team."
      ]
    ],
    "short": "Internal scheduling",
    "status": "Used by my team at TELUS Digital"
  },
  {
    "id": "fulfillment",
    "visible": true,
    "featured": true,
    "groups": [
      3,
      5
    ],
    "title": "How I Reduced Order Fulfillment Time From Seven Minutes to Three",
    "short": "Restaurant order fulfillment",
    "status": "Restaurant operations",
    "org": "Everything Iz Good",
    "summary": "At our family restaurant, I traced the delay to food assembly. I reorganized the work into an assembly line and cut the estimated time per order by 57%.",
    "tags": "Process mapping|Root cause analysis|Workflow redesign|Operations management",
    "sections": [
      [
        "Where the time went",
        "At Everything Iz Good, I was both a co-owner and the operations manager. An order took about seven minutes to complete. From a customer’s side of the counter, that was one long wait. On my side, I needed to figure out which part of the work was slowing us down."
      ],
      [
        "Finding the bottleneck",
        "I narrowed the problem down to food assembly. Seven minutes described the whole order, but the delay I could address was in how we put the food together."
      ],
      [
        "The change I made",
        "I put an assembly line in place at the restaurant so orders could move through food assembly in a consistent sequence."
      ],
      [
        "What changed for customers",
        "After the change, we estimated about three minutes to complete an order. That’s roughly four minutes less waiting per order. These are operating estimates, so I wouldn’t use them to predict how many more orders we could serve in an hour."
      ],
      [
        "What I’d measure next",
        "I learned to separate the time a customer experiences from the part of the process I can change. Today I’d record both assembly time and total order time across comparable shifts to see how much each one varies."
      ]
    ]
  },
  {
    "id": "nonprofit",
    "status": "Presented prototype",
    "visible": true,
    "title": "Nonprofit Program Feedback & Reporting",
    "groups": [
      1,
      2,
      5
    ],
    "summary": "A nonprofit needed a clearer view of participant feedback and had no budget for a new database. I built and presented a survey and reporting prototype using tools the team could access.",
    "tags": "Stakeholder discovery|Google Forms|Google Sheets|Looker Studio|Google Drive",
    "sections": [
      [
        "Where information got stuck",
        "In conversations with the nonprofit, I learned that staff kept documents locally and organized data in separate Excel files and Google Sheets. Teams used different communication tools, so there was no consistent handoff. Leadership had no single view of participant feedback across programs."
      ],
      [
        "A shared home for program files",
        "If someone took over a program tomorrow, where would they find its files? With no budget for a new database, I proposed a shared Google Drive folder for each program. Staff could keep the materials, response sheet and report together."
      ],
      [
        "What I built and presented",
        "I built a post-program survey in Google Forms, collected responses in Google Sheets and connected the sheet to Looker Studio. I presented the prototype so leadership could see how to review satisfaction, relevance and reported actions without reopening every form."
      ],
      [
        "What this report can tell us",
        "The original test report mixed column headings with response values. I rebuilt this example from two sample submissions and kept the headings out of the totals. To report attendance I’d need a separate attendance record. To judge program impact I’d want follow-up evidence."
      ]
    ],
    "short": "Nonprofit reporting"
  },
  {
    "id": "market",
    "visible": true,
    "status": "Prototype",
    "title": "Food Truck Marketplace",
    "groups": [
      3,
      2
    ],
    "summary": "I designed a way to compare an event brief with truck capacity, track vendor replies and tell the customer what happens next.",
    "tags": "Google Sheets|Vendor Coordination|CRM|Process Design",
    "sections": [
      [
        "Turning a request into a shortlist",
        "I organized customer requests around guest count, cuisine, budget and event timing. The vendor directory adds service capacity, booking notice and travel limits to the comparison."
      ],
      [
        "Keeping conversations connected",
        "One customer request can involve several vendors. I used request and vendor IDs to keep each response tied to the right event, with a separate history of customer conversations."
      ],
      [
        "Planning the next step",
        "I designed the operations view to bring the selected vendor, lead status and follow-up date together so the team can decide whom to contact next."
      ]
    ],
    "short": "Food truck marketplace"
  },
  {
    "id": "store",
    "visible": true,
    "title": "Food Truck Website & Online Ordering",
    "org": "Everything Iz Good Food Truck",
    "groups": [
      4,
      3
    ],
    "url": "https://everythingizgoodfoodtruck.square.site/",
    "summary": "I designed and configured our family food truck’s Square storefront so customers could see the menu, pick a location and place a pickup order.",
    "tags": "Square Online|Website Design|E-Commerce|Customer Experience|Digital Marketing|Email Marketing|Business Operations|User Experience|Digital Business Development",
    "sections": [
      [
        "From the counter to the website",
        "I moved to Rochester to help my dad run Everything Iz Good and worked my way up to co-owner. Working on both sides of the counter shaped how I designed the food truck site. I wanted customers to know what they could order and where to pick it up before they headed out."
      ],
      [
        "My work and Square’s tools",
        "I designed the storefront, arranged the brand content and configured the ordering experience. Square provides the cart, customer accounts, location selection and pickup scheduling."
      ],
      [
        "Staying in touch",
        "I connected the storefront to the truck’s social channels and set up an email subscription option around a secret menu promotion."
      ]
    ],
    "short": "Online ordering",
    "status": "Live storefront"
  },
  {
    "id": "events",
    "visible": true,
    "title": "ETIG Event Management System",
    "org": "Everything Iz Good Food Truck",
    "groups": [
      3,
      2,
      5
    ],
    "status": "In Development",
    "summary": "I’m building a tool for the food truck team to track bookings, check who pays and coordinate setup tasks before each event.",
    "tags": "Google Sheets|Google Apps Script|Event Management|Business Operations|Workflow Automation|Process Development|Operational Planning",
    "sections": [
      [
        "One record per opportunity",
        "I’m organizing event information in a central spreadsheet. Each opportunity has a status and a next action so the team can see where a conversation stands."
      ],
      [
        "From records to daily priorities",
        "The database keeps the event details together. I’m designing the Operations View around the next decision, such as which opportunity needs a follow-up."
      ],
      [
        "Preparing for the event",
        "I’m connecting the booking to details the team needs before arrival. Who pays? Do we need power? Who still needs the setup information? The checklist is designed to keep unfinished preparation visible."
      ],
      [
        "What I’m testing",
        "I’m checking how updates to status and next actions appear in the Operations View. The workbook here illustrates the workflow while I develop it."
      ]
    ],
    "short": "Event management"
  }
];

export const views = {
  "schedule": [
    [
      "Weekly Schedule",
      "See who covers each role for the week. The absence column shows when a rotation needs attention.",
      "Day|Guide|Pilot|Tech|Absence",
      "Mon|Mod 1|Mod 2|Mod 3|—",
      "Tue|Mod 3|Mod 1|Mod 2|—",
      "Wed|Mod 2|Mod 3|Mod 1|—",
      "Thu|Mod 1|Mod 2|Mod 3|—",
      "Fri|Mod 3|Mod 1|Mod 2|—"
    ],
    [
      "Balance History",
      "Compare assignments by role across a four-week cycle. The example shows how the extra assignment shifts between people.",
      "Moderator|Guide|Pilot|Tech",
      "Mod 1|7|7|6",
      "Mod 2|6|7|7",
      "Mod 3|7|6|7"
    ],
    [
      "Absences",
      "Check who is away before assigning coverage for the next cycle.",
      "Employee|Start date|End date",
      "Mod 2|Week 2 · Tue|Week 2 · Wed",
      "Mod 1|Week 3 · Fri|Week 3 · Fri"
    ],
    [
      "OT Opportunities",
      "Compare open Saturday shifts with available spots.",
      "OT date|Available spots|Status",
      "Sat · Week 1|0|Filled",
      "Sat · Week 2|2|Open"
    ],
    [
      "OT Requests",
      "Review availability and approval status before assigning roles.",
      "Employee|OT date|Available|Status",
      "Mod 1|Sat · Week 1|Yes|Approved",
      "Mod 2|Sat · Week 1|Yes|Approved",
      "Mod 3|Sat · Week 1|Yes|Approved",
      "Mod 1|Sat · Week 2|Yes|Pending"
    ],
    [
      "OT Schedule",
      "Check the final role assignments for a Saturday shift.",
      "Saturday|Guide|Pilot|Tech",
      "Week 1|Mod 2|Mod 3|Mod 1"
    ]
  ],
  "market": [
    [
      "Customer Requests",
      "Follow request R-01 from a customer’s initial brief through vendor outreach and follow-up.",
      "Request ID|Event type|Guests|Cuisine",
      "R-01|Office lunch|80|Tacos",
      "R-02|Block party|150|BBQ",
      "R-03|Graduation|60|Pizza"
    ],
    [
      "Vendors",
      "Compare cuisine, service capacity and booking notice against the event brief.",
      "Vendor ID|Cuisine|Guests / hour|Notice",
      "V-01|Tacos|90|7 days",
      "V-02|BBQ|100|14 days",
      "V-03|Pizza|75|7 days",
      "V-04|Tacos|85|10 days"
    ],
    [
      "Vendor Outreach",
      "Use the request ID to compare responses from multiple vendors for the same event.",
      "Request ID|Vendor ID|Method|Response",
      "R-01|V-01|Email|Available",
      "R-01|V-04|Phone|Declined",
      "R-02|V-02|Email|Pending"
    ],
    [
      "Operations View",
      "Check the selected vendor and decide what to communicate next. This example illustrates the planned view.",
      "Request ID|Vendor|Next action|Follow-up",
      "R-01|V-01|Send quote|Mon",
      "R-02|—|Check availability|Tue",
      "R-03|—|Contact vendor|Wed"
    ]
  ],
  "nonprofit": [
    [
      "Shared documents",
      "I proposed organizing each program’s files in a shared Google Drive folder. For example, a program folder can hold materials, participant feedback and reports together."
    ],
    [
      "Google Forms",
      "The post-program survey asks how satisfied participants were, how relevant the content felt and what actions they took."
    ],
    [
      "Google Sheets",
      "Each response enters a shared sheet. The response tab preserves submissions and a separate tab organizes data for reporting."
    ],
    [
      "Looker Studio",
      "Leadership can review survey submissions and ratings without opening each form. The figures below are a reconstruction of the report using only the two demo rows."
    ]
  ],
  "store": [
    [
      "Browse the menu",
      "I grouped items by category and used our branding to help customers recognize the truck online. Square may ask for a pickup location before it displays the menu."
    ],
    [
      "Choose a location",
      "Customers choose Pickup and confirm the truck’s location in Square. This matters when the place you found the truck last time may have changed."
    ],
    [
      "Place an order",
      "Customers choose items and review their cart. I configured the ordering experience. Square handles the cart, accounts and checkout."
    ],
    [
      "Pickup",
      "Customers check their pickup location and time as part of the Square order. Current availability is on the live storefront."
    ],
    [
      "Stay in the loop",
      "I connected our social channels and set up an email signup offering a link to our secret menu."
    ]
  ],
  "events": [
    [
      "Operations View",
      "Scan each event for its next action, then open Events for the underlying details.",
      "Event name|Next action|Status",
      "Spring market|Confirm setup|Booked",
      "Office lunch|Send menu|Pending",
      "Community day|Check power|Booked"
    ],
    [
      "Events",
      "Check who pays and what the team needs to know before arriving.",
      "Event name|Payer|Participant notes",
      "Spring market|Guests|Outdoor service",
      "Office lunch|Host|Vegetarian option",
      "Community day|Guests|Power needed"
    ],
    [
      "Checklist",
      "See how tasks for the spring market can be ordered and tracked using the checklist fields.",
      "Task order|Task|Status",
      "1|Review event brief|Complete",
      "2|Confirm setup|Pending",
      "3|Share arrival time|Pending"
    ]
  ]
};

export const sampleResponses = [
  {
    "response": "Demo A",
    "date": "2026-01-02",
    "satisfaction": 5,
    "relevance": 5,
    "actions": [
      "Built a business plan"
    ]
  },
  {
    "response": "Demo B",
    "date": "2026-01-02",
    "satisfaction": 5,
    "relevance": 5,
    "actions": [
      "Improved operations"
    ]
  }
];

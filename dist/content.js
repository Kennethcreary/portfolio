// Add links or relative file paths here. Blank fields stay hidden.
const profile={name:"Kenneth Creary",email:"kennethcreary@gmail.com",linkedin:"https://www.linkedin.com/in/kennethcreary",resume:"Kenneth-Creary-Resume.pdf",headshot:"kenneth.webp"}
const categories=["All Projects","Data & Analytics","Automation & Internal Tools","Business Operations","Website & E-Commerce","Process Improvement"]
// Reorder entries to change gallery order. Fill gallery pairs with [caption, image path].
const projects=[
{id:"schedule",visible:true,featured:true,title:"Internal Scheduling Tool",groups:[2,3,5],cta:"View Case Study",url:"https://internal-scheduling-journal.doublesalamander.chatgpt.site",
summary:"I built a four-week rotation so our team could prepare for Guide, Pilot and Tech assignments before each session.",
tags:"Google Sheets|Google Apps Script|Workforce Management|Workflow Automation|Product Development|Business Process Improvement|Systems Thinking",
gallery:[["Four-week schedule",""]],sections:[
["Preparing before the session","We had no written schedule. We picked roles just before each session, often sticking to familiar tasks and sometimes switching halfway through. The discussion might take a minute, but switching into Guide mode on the spot meant mentally running through the role while the session was starting."],["How I checked the rotation","I wanted everyone to practice all three roles. In one four-week schedule, I reviewed 60 assignments across 20 workdays. Each moderator was scheduled six or seven times in each role, a difference of at most one assignment."],["What changed for me","With the weekly schedule in hand, I could prepare for my role ahead of time. I felt more confident and less stressed at the start of sessions. I also noticed that teammates were more comfortable covering different roles when someone was out."],["From rotation to coordination","As requirements changed, I used employee feedback to refine how roles were assigned. I used ChatGPT to translate scheduling rules into Google Apps Script and tested exceptions with the team. I enter known absences manually. The tool then adjusts the schedule automatically, and I can check past role assignments when planning the next rotation."],
["Coordinating overtime","I separated open shifts, employee requests and approved assignments. The admin view brings availability and staffing needs together, while a distribution log records which overtime dates were sent to the team."],["A consistent handoff","I standardized role assignments and automated email distribution so the team receives the schedule directly."]]},
{id:"nonprofit",label:"Business analysis",status:"Presented prototype",visible:true,title:"Nonprofit Document Hub & Program Reporting",groups:[1,2,5],cta:"Explore Project",
summary:"I created a shared home for a nonprofit’s program files and connected participant surveys to a dashboard for leadership.",
tags:"Google Drive|Google Forms|Looker Studio|Google Sheets",
sections:[["Where information got stuck","In conversations with the nonprofit, I learned that staff kept documents locally and organized data in separate Excel files and Google Sheets. Teams used different communication tools, so there was no consistent handoff. Leadership had no single view of participant feedback across programs."],
["A shared home for program files","The nonprofit had no budget for a new database. I built a prototype in Google Drive around a simple question. If someone took over a program tomorrow, where would they find its documents, participant feedback and reports? I grouped those resources by program so the team could start in one place."],
["What I built and presented","I built a post-program survey in Google Forms, collected responses in Google Sheets and connected the sheet to Looker Studio. I presented the prototype to show how leadership could review participation, satisfaction and relevance without opening each response."],
["Reading the dashboard","The example below uses two test responses. It demonstrates how the report displays feedback. Evaluating program impact would require follow-up data about what participants did after the program."]],
gallery:[["Executive overview · Demo data","overview.png"]]},
{id:"market",visible:true,status:"Prototype · Not in production",title:"Food Truck Marketplace",groups:[3,2],gallery:[],cta:"Explore Project",
summary:"I built a prototype to compare event requirements with food truck capacity, track vendor responses and plan customer follow-ups.",
tags:"Google Sheets|Vendor Coordination|CRM|Process Design",
sections:[["Turning a request into a shortlist","I organized customer requests around guest count, cuisine, budget and event timing. The vendor directory adds service capacity, booking notice and travel limits to the comparison."],["Keeping conversations connected","One customer request can involve several vendors. I used request and vendor IDs to keep each response tied to the right event, with a separate history of customer conversations."],["Planning the next step","I designed the operations view to bring the selected vendor, lead status and follow-up date together so the team can decide whom to contact next."]]},
{id:"store",visible:true,title:"Food Truck Branding & Online Ordering",org:"Everything Iz Good Food Truck",groups:[4,3],cta:"View Live Website",url:"https://everythingizgoodfoodtruck.square.site/",
summary:"I brought our family food truck’s updated branding and menu to Square Online so customers could order ahead and choose a pickup time.",
tags:"Square Online|Website Design|E-Commerce|Customer Experience|Digital Marketing|Email Marketing|Business Operations|User Experience|Digital Business Development",
sections:[["From the counter to the website","I moved to Rochester to help my dad run Everything Iz Good and worked my way up to co-owner. Working on both sides of the counter shaped how I designed the food truck site. I wanted customers to know what they could order and where to pick it up before they headed out."],["My work and Square’s tools","I designed the storefront, arranged the brand content and configured the ordering experience. Square provides the cart, customer accounts, location selection and pickup scheduling."],["Staying in touch","I connected the storefront to the truck’s social channels and set up an email subscription option around a secret menu promotion."]],
gallery:[]}
]
const skills={
"Business Analysis":"Process discovery|Requirements gathering|Workflow mapping|Root cause analysis",
"Product Development":"User stories|Acceptance criteria|Prototyping|Feature prioritization",
"Workflow Automation":"Google Apps Script|AI-assisted development|Functional testing|Exception handling",
"Data & Reporting":"Google Sheets & Excel|Google Forms|Looker Studio|Data validation"
}

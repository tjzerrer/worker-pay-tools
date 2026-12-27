export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  example?: string;
  toolSlugs?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: string;
  relatedToolSlugs?: string[];
  calculatorPrompt?: string;
  sections?: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-calculate-work-hours",
    title: "How to Calculate Work Hours",
    description: "Learn how to total work hours, subtract unpaid breaks, and double-check shift totals.",
    category: "worker-pay",
    relatedToolSlugs: ["time-card-calculator", "hours-worked-calculator"],
    calculatorPrompt:
      "Want to check a shift while you read? Use the hours worked calculator for one shift, or the time card calculator for a full week.",
    sections: [
      {
        heading: "Start with your shift length",
        paragraphs: [
          "To calculate work hours, first find the total time between your start time and end time.",
          "If your shift crosses midnight, treat the end time as happening on the next day."
        ]
      },
      {
        heading: "Subtract unpaid breaks",
        paragraphs: [
          "Once you know the full shift length, subtract any unpaid break time.",
          "For example, if you worked 8.5 hours and had a 30-minute unpaid lunch, your paid time would be 8.0 hours.",
          "Breaks are usually easiest to subtract in minutes. A 15-minute break is 0.25 hours, a 30-minute break is 0.5 hours, and a 45-minute break is 0.75 hours."
        ]
      },
      {
        heading: "Double-check your total",
        paragraphs: [
          "If you work multiple days, repeat the same process for each shift and add the totals together.",
          "This helps you confirm your weekly hours before looking at overtime or paycheck estimates.",
          "When your total is close to 40 hours, check the exact minutes instead of rounding too early. Small rounding differences can change whether part of a shift counts as overtime."
        ]
      },
      {
        heading: "Common time card mistakes",
        paragraphs: [
          "The most common mistakes are forgetting to subtract unpaid lunch, treating an overnight shift as a negative number, or mixing hours and minutes in the same total.",
          "If you write down 7 hours and 30 minutes, convert it to 7.5 hours before adding it to other shifts."
        ]
      }
    ]
  },
  {
    slug: "how-overtime-pay-works",
    title: "How Overtime Works",
    description: "Understand overtime pay rules, time-and-a-half, and how to estimate overtime earnings.",
    category: "worker-pay",
    relatedToolSlugs: ["overtime-calculator", "time-card-calculator"],
    calculatorPrompt:
      "Have your hourly rate and weekly hours handy? Plug them into the overtime calculator to see regular pay, overtime pay, and total gross pay.",
    sections: [
      {
        heading: "What overtime means",
        paragraphs: [
          "Overtime is extra pay for hours worked beyond a certain threshold. In many cases, that threshold is 40 hours in a workweek.",
          "A common overtime rule is time-and-a-half, which means each overtime hour is paid at 1.5 times your normal hourly rate."
        ]
      },
      {
        heading: "How overtime pay is calculated",
        paragraphs: [
          "First, separate your total hours into regular hours and overtime hours.",
          "Regular hours are paid at your normal hourly rate. Overtime hours are paid using the overtime multiplier.",
          "For a standard 40-hour weekly threshold, 46 total hours means 40 regular hours and 6 overtime hours."
        ]
      },
      {
        heading: "Example",
        paragraphs: [
          "If you make $20 per hour and work 45 hours in a week, then 40 hours are regular and 5 hours are overtime.",
          "Your regular pay would be 40 x $20 = $800. Your overtime pay would be 5 x $20 x 1.5 = $150. Your total pay would be $950."
        ]
      },
      {
        heading: "Why this matters",
        paragraphs: [
          "Understanding overtime helps you estimate your paycheck, double-check your hours, and catch mistakes before payday.",
          "It is especially useful if your schedule changes from week to week or if you regularly work extra shifts.",
          "Some jobs, states, or agreements use different overtime rules, so use your actual threshold and multiplier when you calculate."
        ]
      },
      {
        heading: "Gross pay before deductions",
        paragraphs: [
          "Overtime calculations usually estimate gross pay, which is pay before taxes, insurance, retirement contributions, or other deductions.",
          "If you want a rough take-home estimate, use the paycheck calculator after you estimate your regular and overtime pay."
        ]
      }
    ]
  },
  {
    slug: "salary-vs-hourly-pay",
    title: "Salary vs Hourly Pay",
    description: "Compare salary and hourly pay using work hours, paid weeks, and effective hourly rate.",
    category: "worker-pay",
    relatedToolSlugs: ["salary-to-hourly-calculator", "hourly-to-salary-calculator"],
    calculatorPrompt:
      "Comparing an offer? Use the salary to hourly calculator or hourly to salary calculator with the schedule you expect to work.",
    sections: [
      {
        heading: "Two common pay structures",
        paragraphs: [
          "Hourly pay means you are paid based on the number of hours you work.",
          "Salary usually means you are paid a fixed amount over the course of the year, regardless of small changes in weekly hours.",
          "The important comparison is not only annual pay. It is also the number of hours you expect to work for that pay."
        ]
      },
      {
        heading: "How to compare salary and hourly pay",
        paragraphs: [
          "A common full-time estimate uses 40 hours per week and 52 paid weeks per year, or 2,080 hours per year.",
          "Under that assumption, a $52,000 salary is roughly $25 per hour because $52,000 divided by 2,080 hours equals $25."
        ]
      },
      {
        heading: "When the estimate changes",
        paragraphs: [
          "The estimate changes if you work more or fewer hours, take unpaid time off, or have a schedule that changes throughout the year.",
          "For salaried jobs with long weeks, the effective hourly rate can be lower than the simple 40-hour calculation suggests."
        ]
      }
    ]
  },
  {
    slug: "gross-pay-vs-net-pay",
    title: "Gross Pay vs Net Pay",
    description:
      "Understand gross pay vs net pay so you can compare earnings, deductions, and take-home pay more clearly.",
    category: "worker-pay",
    relatedToolSlugs: [
      "net-pay-estimator",
      "paycheck-calculator",
      "overtime-calculator",
      "time-card-calculator"
    ],
    calculatorPrompt:
      "Use the net pay estimator to compare gross pay with a simple take-home estimate after taxes and deductions.",
    sections: [
      {
        heading: "What Is Gross Pay?",
        paragraphs: [
          "Gross pay is the total amount you earn before any deductions are taken out.",
          "For hourly workers, gross pay usually starts with hours worked multiplied by your hourly rate. It can also include extra earnings."
        ],
        bullets: ["hourly wages or salary", "overtime pay", "bonuses or commissions"],
        example: "Example: 40 hours x $20 per hour = $800 gross pay."
      },
      {
        heading: "What Is Net Pay?",
        paragraphs: [
          "Net pay is your take-home pay after deductions.",
          "This is the amount that usually reaches your bank account or appears on your paycheck as take-home pay."
        ],
        bullets: [
          "taxes, including federal and state taxes",
          "Social Security and Medicare",
          "health insurance",
          "retirement contributions"
        ],
        example: "Example: $800 gross pay - $160 deductions = $640 net pay.",
        toolSlugs: ["net-pay-estimator"]
      },
      {
        heading: "Key Difference",
        paragraphs: [
          "Gross pay is what you earn. Net pay is what you actually receive.",
          "Gross pay is often used in job offers, salary comparisons, and hourly wage calculations. Net pay is the number you use for budgeting, rent, groceries, savings, and other real expenses."
        ]
      },
      {
        heading: "Why It Matters",
        paragraphs: [
          "Understanding gross pay and net pay helps you read your paycheck more clearly and plan around the money you actually take home.",
          "It also helps you compare job offers more accurately. A higher gross wage does not always mean the same increase in take-home pay after deductions."
        ],
        bullets: [
          "budget realistically",
          "compare job offers more accurately",
          "understand your paycheck",
          "plan for taxes and deductions"
        ]
      },
      {
        heading: "Quick Tip",
        paragraphs: [
          "A rough estimate is that 20% to 30% of gross pay may be deducted, depending on your tax situation, benefits, and retirement contributions.",
          "For a more accurate estimate, use the paycheck calculator. If you need to estimate weekly hours first, start with the time card calculator. If your weekly hours are over 40, the overtime calculator can help estimate gross pay before deductions."
        ],
        toolSlugs: [
          "net-pay-estimator",
          "paycheck-calculator",
          "time-card-calculator",
          "overtime-calculator"
        ]
      }
    ]
  },
  {
    slug:"25-dollars-an-hour-is-how-much-a-year", title:"$25 an Hour Is How Much a Year?",
    description:"At $25 an hour, 40 paid hours a week for 52 weeks gives $52,000 before taxes. Compare part-time hours, unpaid leave and biweekly pay.",
    category:"Work planning", relatedToolSlugs:["hourly-to-salary-calculator","paycheck-calculator"],
    sections:[
      {heading:"How much is each paycheck?",paragraphs:["Multiply your hourly rate by paid hours in the pay period. With two identical 40-hour weeks, that’s $2,000 every two weeks. If the same annual amount is split into 24 equal payments, it’s $2,166.67 twice a month, subject to rounding."],bullets:["8 paid hours → $200","40 paid hours → $1,000","Average month at $52,000 a year → $4,333.33"]},
      {heading:"What if your schedule changes?",paragraphs:["At 32 hours a week for 52 weeks, pay falls to $41,600. At 40 hours with two unpaid weeks, it’s $50,000. Count paid vacation once. A paid holiday that replaces a normal shift doesn’t add another eight hours."],example:"For a rotating schedule of 36 hours one week and 40 the next, multiply 76 hours by 26 cycles and $25. The result is $49,400."},
      {heading:"Compare the offer with a salary",paragraphs:["Divide the proposed salary by the hours you expect to work. A $55,000 offer spread over 45 hours for 52 weeks works out to roughly $23.50 per hour before benefits or additional pay. Compare leave, overtime treatment and insurance separately."]}
    ]
  },{
    slug:"five-percent-pay-raise", title:"How Much Is a 5% Pay Raise?",
    description:"A 5% raise adds $1.25 an hour to a $25 rate or $3,000 a year to a $60,000 salary. See the difference per check and in a partial year.",
    category:"Work planning", relatedToolSlugs:["pay-raise-calculator","salary-to-hourly-calculator"],
    sections:[
      {heading:"Find the increase and the new rate",paragraphs:["Multiply current pay by 0.05 for the increase. Multiply it by 1.05 for the new rate. At $25 per hour, the new rate is $26.25. With 80 paid hours, the extra gross pay is $100."],bullets:["$18 per hour → $18.90, up $36 per 40 hours","$40,000 per year → $42,000, up $166.67 per average month","$60,000 per year → $63,000, up about $115.38 per check over 26 checks"]},
      {heading:"Why the first check can be smaller",paragraphs:["A raise can start halfway through a pay period. Split your hours at the effective date and apply the new rate only to the later hours. Compare gross amounts before deductions."],example:"40 hours at $25 plus 40 at $26.25 gives $2,050. The next full 80-hour check at the new rate would be $2,100."},
      {heading:"Two raises in a row",paragraphs:["Two consecutive 5% raises multiply pay by 1.05 twice. A $60,000 salary becomes $66,150, a total increase of 10.25%. Use the latest rate as the starting point each time."]}
    ]
  },{
    slug:"working-hours-in-2027", title:"How Many Working Hours Are in 2027?",
    description:"2027 has 261 Monday–Friday weekdays, or 2,088 hours at eight hours a day before holidays. See the monthly totals and adjust for leave.",
    category:"Work planning", relatedToolSlugs:["annual-work-hours-calculator","fte-calculator","pto-accrual-calculator"],
    sections:[
      {heading:"Why the calendar gives eight extra hours",paragraphs:["The 365 days of 2027 include 52 complete weeks and one extra Friday. A Monday–Friday schedule therefore has 260 weekdays plus one. A Monday–Thursday schedule has just 208 scheduled days."]},
      {heading:"Monthly weekday counts and hours",paragraphs:["Count eight hours per weekday. These totals include holidays that fall on scheduled workdays."],bullets:["January 21 (168 h) · February 20 (160 h) · March 23 (184 h)","April 22 (176 h) · May 21 (168 h) · June 22 (176 h)","July 22 (176 h) · August 22 (176 h) · September 22 (176 h)","October 21 (168 h) · November 22 (176 h) · December 23 (184 h)"]},
      {heading:"Plan available hours separately from pay",paragraphs:["Mark the days your workplace actually closes. Use the observed date and remove overlaps with weekends or vacation. Paid leave reduces available project time but can still count toward paid hours."],example:"With 10 weekday closures and 15 separate vacation days, 236 working days remain. At eight hours each, that gives 1,888 hours for staffing."}
    ]
  },{
    slug:"true-cost-of-an-employee",title:"How Much Does a $25-an-Hour Employee Cost?",
    description:"Build an employee cost estimate from wages, employer expenses and usable hours. See how $25 an hour can translate to a $35 project cost.",
    category:"Work planning", relatedToolSlugs:["employee-cost-calculator","crew-labor-cost-calculator"],
    sections:[
      {heading:"Start with actual annual wages",paragraphs:["A 40-hour schedule at $25 for 52 paid weeks costs $52,000 before employer expenses. Add any expected premiums or bonuses once. If vacation is already paid in those weeks, leave it in the wage figure."]},
      {heading:"Add employer expenses",paragraphs:["Use employer statements for payroll costs, insurance, retirement contributions and benefits. Separate fixed expenses from costs that scale with wages. The figures below are illustrative budget inputs."],example:"$52,000 in wages plus $5,000 in employer payroll costs and $6,000 in benefits equals $63,000 annually, or $30.29 per paid hour over 2,080 hours."},
      {heading:"Which hourly cost belongs in a quote?",paragraphs:["If only 1,800 hours are available for customer work after leave, training and administration, divide $63,000 by 1,800. That gives $35 per project hour. A 24-hour job absorbs $840 in labor before overhead or profit.","For a crew, enter each role at its own cost. If the rate already includes benefits, avoid adding a second benefits percentage."]}
    ]
  },{
    slug:"clockify-vs-timecamp",title:"Clockify vs. TimeCamp for a Small Team",
    description:"Test a shared clock, project billing and approvals with one sample shift before choosing a time tracker for a small crew or client team.",
    category:"Work planning",relatedToolSlugs:["time-card-calculator","crew-labor-cost-calculator"],
    sections:[
      {heading:"For a shared clock, start with Clockify",paragraphs:["If everyone enters through the same shop, start with Clockify’s kiosk. Have two people clock in separately on one device. Ask a supervisor to fix a missed punch and check whether each worker can see only what they need."]},
      {heading:"For client billing, start with TimeCamp",paragraphs:["Try TimeCamp’s project tracking, budget reports and timesheet approvals. Assign billable work and internal time to separate tasks. If using automatic tracking, check exactly what activity is recorded and who can view it.","Both products list reporting and invoicing. Check the current plan requirements for approvals, exports and your number of users before paying."]},
      {heading:"Run the same trial in both tools",paragraphs:["Use fictional names. Record a 9 AM to 5 PM shift with a 30-minute unpaid lunch. Assign 5 hours to a client and 2.5 hours to administration. Approve the shift and export the report."],bullets:["Does the payroll export show 7.5 hours?","At $80 per billable hour, does the draft invoice show $400?","Can you correct an approved entry and see who changed it?"],example:"If your team spends 20 minutes a week reconciling errors at $30 an hour, the potential time saving is about $43 a month. Compare that with the full team subscription."}
    ]
  },{
    slug:"small-team-payroll-checklist",title:"How to Prepare Timesheets for Small Business Payroll",
    description:"Use a weekly checklist to catch missing shifts, check decimal hours and reconcile gross pay before sending a small team’s hours to payroll.",
    category:"Work planning",relatedToolSlugs:["biweekly-timesheet-calculator","decimal-hours-calculator","overtime-calculator"],
    sections:[
      {heading:"Choose a record for the week",paragraphs:["For one shift per day, give each employee a weekly sheet. For two-week pay periods, keep one workweek per block. For split shifts, calculate each segment separately and keep both original records."]},
      {heading:"Review exceptions before adding wages",paragraphs:["Flag missing punches, overnight end dates, duplicate entries and breaks already deducted by a time clock. Resolve discrepancies with the worker and record the correction."],bullets:["Convert 7 hours 45 minutes to 7.75 hours. Entering 7.45 loses 18 minutes.","Separate hours worked from leave and classify premium hours using the rules for your team.","Match each rate to the correct worker and effective date."]},
      {heading:"Reconcile the export",paragraphs:["Compare the sum of approved hours with the imported hours before finalizing payroll. Keep the approved version in restricted storage. Use your payroll system for withholding and filing."],example:"Three regular-time entries of 32, 36 and 40 hours total 108 hours. At $20 per hour, the gross check figure for the group is $2,160. An export of $2,120 is short by two hours at that rate."}
    ]
  }
];

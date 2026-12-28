export type Tool = {
  slug: string;
  title: string;
  description: string;
  searchTitle: string;
  category: string;
  keywords: string[];
  relatedToolSlugs: string[];
  relatedGuideSlugs?: string[];
};

export const tools: Tool[] = [
  {
    slug: "time-card-calculator",
    title: "Time Card Calculator",
    searchTitle: "Free Time Card Calculator with Lunch Break & Overtime",
    description: "Build a free weekly time card with unpaid lunch breaks, daily or weekly overtime and optional gross pay. Copy shifts, print or download a CSV of hours by day.",
    category: "worker-pay",
    keywords: ["time card calculator", "hours worked calculator", "work hours"],
    relatedToolSlugs: ["fte-calculator","biweekly-timesheet-calculator","time-and-a-half-calculator","pto-accrual-calculator", "decimal-hours-calculator",
      "hours-worked-calculator",
      "overtime-calculator",
      "paycheck-calculator",
      "net-pay-estimator"
    ],
    relatedGuideSlugs: ["how-to-calculate-work-hours"]
  },
  {
    slug: "hours-worked-calculator",
    title: "Hours Worked Calculator",
    searchTitle: "Hours Worked Calculator with Breaks & Overnight Shifts",
    description: "Enter clock-in and clock-out times and unpaid break minutes. Get decimal hours for a daytime or overnight shift.",
    category: "worker-pay",
    keywords: ["hours worked calculator", "hours between times"],
    relatedToolSlugs: ["biweekly-timesheet-calculator","decimal-hours-calculator", "time-card-calculator", "overtime-calculator", "net-pay-estimator"],
    relatedGuideSlugs: ["how-to-calculate-work-hours"]
  },
  {
    slug: "overtime-calculator",
    title: "Overtime Calculator",
    searchTitle: "Overtime Pay Calculator | Time and a Half & Double Time",
    description: "Enter your rate and weekly hours to see regular pay, overtime pay and the extra premium. Choose 1.5×, 2× or a custom multiplier.",
    category: "worker-pay",
    keywords: ["overtime calculator", "overtime pay calculator"],
    relatedToolSlugs: ["time-and-a-half-calculator",
      "time-card-calculator",
      "hours-worked-calculator",
      "paycheck-calculator",
      "net-pay-estimator"
    ],
    relatedGuideSlugs: ["how-overtime-pay-works"]
  },
  {
    slug: "salary-to-hourly-calculator",
    title: "Salary to Hourly Calculator",
    searchTitle: "Salary to Hourly Calculator | Weekly, Monthly or Annual Pay",
    description: "Convert weekly, biweekly, monthly or annual gross pay to an hourly rate. Adjust hours and paid weeks to compare schedules.",
    category: "worker-pay",
    keywords: ["salary to hourly calculator", "annual salary to hourly"],
    relatedToolSlugs: ["employee-cost-calculator","annual-work-hours-calculator","pay-raise-calculator",
      "hourly-to-salary-calculator",
      "paycheck-calculator",
      "net-pay-estimator"
    ],
    relatedGuideSlugs: ["salary-vs-hourly-pay"]
  },
  {
    slug: "hourly-to-salary-calculator",
    title: "Hourly to Salary Calculator",
    searchTitle: "Hourly to Salary Calculator | Weekly, Monthly & Annual Pay",
    description: "Convert an hourly wage to yearly earnings. Compare two-week, twice-monthly and monthly pay, including part-time hours and unpaid weeks.",
    category: "worker-pay",
    keywords: ["hourly to salary calculator", "hourly wage to annual salary"],
    relatedToolSlugs: ["employee-cost-calculator","annual-work-hours-calculator","pto-accrual-calculator", "pay-raise-calculator",
      "salary-to-hourly-calculator",
      "paycheck-calculator",
      "net-pay-estimator"
    ],
    relatedGuideSlugs: ["salary-vs-hourly-pay"]
  },
  {
    slug: "paycheck-calculator",
    title: "Paycheck Calculator",
    searchTitle: "Weekly Paycheck Calculator with Overtime & Deductions",
    description: "Estimate a weekly paycheck from your hourly rate, overtime and a deduction percentage you supply. See gross and take-home pay.",
    category: "worker-pay",
    keywords: ["paycheck calculator", "gross pay calculator"],
    relatedToolSlugs: ["time-and-a-half-calculator","pay-raise-calculator",
      "time-card-calculator",
      "overtime-calculator",
      "salary-to-hourly-calculator",
      "net-pay-estimator"
    ],
    relatedGuideSlugs: ["gross-pay-vs-net-pay"]
  },
  {
    slug: "net-pay-estimator",
    title: "Net Pay Estimator",
    searchTitle: "Net Pay Calculator | Estimate Take-Home Pay from Gross Pay",
    description: "Subtract a percentage and fixed deductions from one gross paycheck. Use your own withholding estimate or a recent pay stub.",
    category: "worker-pay",
    keywords: ["net pay calculator", "take home pay calculator", "deduction calculator"],
    relatedToolSlugs: [
      "paycheck-calculator",
      "overtime-calculator",
      "time-card-calculator"
    ],
    relatedGuideSlugs: ["gross-pay-vs-net-pay"]
  },
  {
    slug: "crew-labor-cost-calculator",
    title: "Crew Labor Cost Calculator",
    searchTitle: "Crew Labor Cost Calculator | Multiple Workers & Overtime",
    description: "Add weekly hours and hourly rates for up to 50 workers. Estimate gross wages with overtime per person and download a CSV.",
    category: "worker-pay",
    keywords: ["crew labor cost calculator", "multiple employee timesheet"],
    relatedToolSlugs: ["fte-calculator","employee-cost-calculator","decimal-hours-calculator", "time-card-calculator", "overtime-calculator", "hours-worked-calculator"],
    relatedGuideSlugs: ["how-overtime-pay-works"]
  },
  {
    "slug": "pay-raise-calculator",
    "title": "Pay Raise Calculator",
    "searchTitle": "Pay Raise Calculator | Percentage, Hourly & Salary Increase",
    "description": "Find your new hourly rate or salary after a raise. Enter two pay amounts to calculate the percentage change and the difference per paycheck.",
    "category": "worker-pay",
    "keywords": [
      "pay raise calculator"
    ],
    "relatedToolSlugs": [
      "salary-to-hourly-calculator",
      "hourly-to-salary-calculator",
      "paycheck-calculator"
    ],
    "relatedGuideSlugs": [
      "salary-vs-hourly-pay"
    ]
  },
  {
    "slug": "decimal-hours-calculator",
    "title": "Decimal Hours Calculator",
    "searchTitle": "Decimal Hours Calculator | Convert Time to Decimal & Back",
    "description": "Convert hours and minutes to decimal hours for payroll or reverse the conversion. Add shifts, estimate straight-time pay and download a CSV.",
    "category": "worker-pay",
    "keywords": [
      "decimal hours calculator"
    ],
    "relatedToolSlugs": ["biweekly-timesheet-calculator",
      "time-card-calculator",
      "hours-worked-calculator",
      "crew-labor-cost-calculator"
    ],
    "relatedGuideSlugs": [
      "how-to-calculate-work-hours"
    ]
  },
  {
    "slug": "pto-accrual-calculator",
    "title": "PTO Accrual Calculator",
    "searchTitle": "PTO Accrual Calculator | Hours per Pay Period & Balance",
    "description": "Estimate paid time off earned each pay period and project your balance in hours and days after planned leave.",
    "category": "worker-pay",
    "keywords": [
      "pto accrual calculator"
    ],
    "relatedToolSlugs": ["fte-calculator","annual-work-hours-calculator",
      "time-card-calculator",
      "hourly-to-salary-calculator"
    ],
    "relatedGuideSlugs": [
      "salary-vs-hourly-pay"
    ]
  },
  {
    "slug": "annual-work-hours-calculator",
    "title": "Annual Work Hours Calculator",
    "searchTitle": "How Many Work Hours in a Year? Calendar & PTO Calculator",
    "description": "Count workdays in any year for your schedule. Subtract holidays, vacation and unpaid days to compare hours worked with hours paid.",
    "category": "worker-pay",
    "keywords": [
      "annual work hours calculator"
    ],
    "relatedToolSlugs": [
      "hourly-to-salary-calculator",
      "pto-accrual-calculator",
      "salary-to-hourly-calculator",
      "employee-cost-calculator"
    ],
    "relatedGuideSlugs": [
      "salary-vs-hourly-pay"
    ]
  },
  {
    "slug": "time-and-a-half-calculator",
    "title": "Time and a Half Calculator",
    "searchTitle": "Time and a Half Calculator | 1.5\u00d7 Hourly Rate & Shift Pay",
    "description": "Find your time and a half rate, pay for a premium shift and extra earnings above regular pay. Add regular hours for total gross wages.",
    "category": "worker-pay",
    "keywords": [
      "time and a half calculator"
    ],
    "relatedToolSlugs": [
      "overtime-calculator",
      "paycheck-calculator",
      "time-card-calculator",
      "biweekly-timesheet-calculator"
    ],
    "relatedGuideSlugs": [
      "how-overtime-pay-works"
    ]
  },
  {
    "slug": "biweekly-timesheet-calculator",
    "title": "Biweekly Timesheet Calculator",
    "searchTitle": "Biweekly Timesheet Calculator with Breaks, Overtime & CSV",
    "description": "Enter 14 days of shifts and unpaid breaks. Check each week\u2019s overtime separately and print or download a two-week time card with optional pay.",
    "category": "worker-pay",
    "keywords": [
      "biweekly timesheet calculator"
    ],
    "relatedToolSlugs": [
      "time-card-calculator",
      "hours-worked-calculator",
      "decimal-hours-calculator",
      "time-and-a-half-calculator"
    ],
    "relatedGuideSlugs": [
      "how-to-calculate-work-hours"
    ]
  },
  {
    "slug": "employee-cost-calculator",
    "title": "Employee Cost Calculator",
    "searchTitle": "Employee Cost Calculator | Annual & Hourly Employer Costs",
    "description": "Estimate the cost of hiring an employee from wages, benefits, employer taxes and overhead. See annual cost and cost per hour worked.",
    "category": "worker-pay",
    "keywords": [
      "employee cost calculator"
    ],
    "relatedToolSlugs": [
      "crew-labor-cost-calculator",
      "hourly-to-salary-calculator",
      "salary-to-hourly-calculator",
      "fte-calculator"
    ],
    "relatedGuideSlugs": [
      "gross-pay-vs-net-pay"
    ]
  },
  {
    "slug": "fte-calculator",
    "title": "FTE Calculator",
    "searchTitle": "FTE Calculator | Full-Time Equivalent Hours & Headcount",
    "description": "Convert weekly staff hours to full-time equivalents. Combine groups, choose your full-time schedule and export the staffing breakdown.",
    "category": "worker-pay",
    "keywords": [
      "fte calculator"
    ],
    "relatedToolSlugs": [
      "crew-labor-cost-calculator",
      "time-card-calculator",
      "pto-accrual-calculator",
      "employee-cost-calculator"
    ],
    "relatedGuideSlugs": [
      "how-to-calculate-work-hours"
    ]
  },
{
  "slug": "payroll-calendar-generator",
  "title": "Payroll Calendar Generator",
  "searchTitle": "2027 Payroll Calendar Generator | Weekly & Biweekly Paydays",
  "description": "Build a weekly, biweekly, semimonthly or monthly payroll schedule with timesheet deadlines, weekend and US federal holiday flags, and CSV export.",
  "category": "business",
  "keywords": [
    "payroll calendar generator"
  ],
  "relatedToolSlugs": [
    "biweekly-timesheet-calculator",
    "time-card-calculator",
    "freelance-hourly-rate-calculator",
    "labor-cost-percentage-calculator",
    "billable-utilization-calculator"
  ]
},
{
  "slug": "freelance-hourly-rate-calculator",
  "title": "Freelance Hourly Rate Calculator",
  "searchTitle": "Freelance Hourly Rate Calculator | Billable Hours & Expenses",
  "description": "Find the hourly billing rate needed to cover annual business expenses and your desired pre-tax income, adjusting for nonbillable work.",
  "category": "business",
  "keywords": [
    "freelance hourly rate calculator"
  ],
  "relatedToolSlugs": [
    "annual-work-hours-calculator",
    "hourly-to-salary-calculator",
    "payroll-calendar-generator",
    "labor-cost-percentage-calculator",
    "billable-utilization-calculator"
  ]
},
{
  "slug": "labor-cost-percentage-calculator",
  "title": "Labor Cost Percentage Calculator",
  "searchTitle": "Labor Cost Percentage Calculator | Wages, Benefits & Revenue",
  "description": "Compare wages and employer costs with revenue for the same period. Calculate labor cost percentage and the difference from your own budget target.",
  "category": "business",
  "keywords": [
    "labor cost percentage calculator"
  ],
  "relatedToolSlugs": [
    "employee-cost-calculator",
    "crew-labor-cost-calculator",
    "payroll-calendar-generator",
    "freelance-hourly-rate-calculator",
    "billable-utilization-calculator"
  ]
},
{
  "slug": "billable-utilization-calculator",
  "title": "Billable Utilization Calculator",
  "searchTitle": "Billable Utilization Calculator | Billable Hours & Revenue",
  "description": "Compare billable hours to available hours and estimate the additional billable time and gross revenue needed to reach your target.",
  "category": "business",
  "keywords": [
    "billable utilization calculator"
  ],
  "relatedToolSlugs": [
    "freelance-hourly-rate-calculator",
    "fte-calculator",
    "payroll-calendar-generator",
    "freelance-hourly-rate-calculator",
    "labor-cost-percentage-calculator"
  ]
}
];

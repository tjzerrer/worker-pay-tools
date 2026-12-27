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
    searchTitle: "Free Time Card Calculator with Overtime, Breaks & CSV",
    description: "Build a weekly timesheet with daily or weekly overtime. Copy shifts, subtract breaks, then print or download a CSV with regular and overtime hours by day.",
    category: "worker-pay",
    keywords: ["time card calculator", "hours worked calculator", "work hours"],
    relatedToolSlugs: ["pto-accrual-calculator", "decimal-hours-calculator",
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
    relatedToolSlugs: ["decimal-hours-calculator", "time-card-calculator", "overtime-calculator", "net-pay-estimator"],
    relatedGuideSlugs: ["how-to-calculate-work-hours"]
  },
  {
    slug: "overtime-calculator",
    title: "Overtime Calculator",
    searchTitle: "Overtime Pay Calculator | Time and a Half & Double Time",
    description: "Enter your rate and weekly hours to see regular pay, overtime pay and the extra premium. Choose 1.5×, 2× or a custom multiplier.",
    category: "worker-pay",
    keywords: ["overtime calculator", "overtime pay calculator"],
    relatedToolSlugs: [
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
    relatedToolSlugs: ["pay-raise-calculator",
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
    relatedToolSlugs: ["pto-accrual-calculator", "pay-raise-calculator",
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
    relatedToolSlugs: ["pay-raise-calculator",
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
    relatedToolSlugs: ["decimal-hours-calculator", "time-card-calculator", "overtime-calculator", "hours-worked-calculator"],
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
    "relatedToolSlugs": [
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
    "relatedToolSlugs": [
      "time-card-calculator",
      "hourly-to-salary-calculator"
    ],
    "relatedGuideSlugs": [
      "salary-vs-hourly-pay"
    ]
  }
];

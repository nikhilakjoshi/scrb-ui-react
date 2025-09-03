import { CallReport } from "@/types/callReport";

export const mockCallReports: CallReport[] = [
  {
    meetingId: "1",
    processedAs: "Client Meeting",
    scribeGeneration: "Jun 20, 2024 4:57pm",
    summary: `# Client Meeting Summary

## Meeting Overview
**Richard Prince** from **Citibank Wealth Management** initiated a call with **Mr. Huntington** to discuss potential investment opportunities based on his earlier inquiry. 

## Discussion Points
They reviewed his financial situation, investment goals, and risk tolerance using a suitability questionnaire. Mr. Huntington expressed interest in:

- Long-term growth strategies
- Robust retirement planning
- Managed account solutions

## Investment Recommendations
Richard outlined investment options, focusing on **Managed Account A**, which involves:

> Passive index investing in ETFs designed for investors with moderately aggressive risk tolerance

### Alternative Investment Options Discussed:
- **Private Equity** - Long-term capital appreciation
- **Hedge Funds** - Alternative risk management strategies  
- **Real Estate** - Inflation protection and diversification

### Important Considerations:
Richard emphasized the importance of considering **inflation's impact on cash holdings** and recommended strategies to maintain purchasing power over time.

## Final Recommendation
Ultimately, Richard recommended **Managed Account A**, designed for investors with a moderately aggressive risk tolerance and long-term investment horizon, aligning with Mr. Huntington's stated objectives.`,
    keyInsights: [
      "Mr. Huntington has a substantial annual income and net worth, indicating a capacity for investment.",
      "He is primarily interested in long-term growth and a reliable, steady income for retirement.",
      "Mr. Huntington prefers managed accounts and has a moderately aggressive risk tolerance.",
      "Richard recommended managed account A, aligning with his investment goals and risk tolerance, and provided comprehensive information on alternative investment options.",
    ],
    actionItems: [
      "Richard to send important documents (Form CRS and disclosure outlining obligations under Reg BI) to Mr. Huntington's email.",
      "Mr. Huntington to review the materials sent by Richard.",
      "Richard to send the next steps for confirmation to proceed with the managed account A.",
    ],
    auditLog: [
      {
        event: "Meeting Received",
        description: "Jun 20, 2024, 4:46pm by system",
        timestamp: "Jun 20, 2024, 4:46pm",
      },
      {
        event: "Meeting Processed",
        description: "Jun 20, 2024, 4:46pm by Scribe",
        timestamp: "Jun 20, 2024, 4:46pm",
      },
    ],
  },
  {
    meetingId: "2",
    processedAs: "Portfolio Review",
    scribeGeneration: "Jan 15, 2024 4:30pm",
    summary: `# Annual Portfolio Review

## Meeting Purpose
This was a **follow-up meeting** to discuss the annual portfolio review and investment strategy adjustments.

## Client Feedback
The client expressed **satisfaction with the current performance** but wanted to explore additional diversification opportunities.

### Current Portfolio Performance
- *Year-to-date returns*: **Above benchmark**
- *Risk metrics*: Within acceptable parameters
- *Allocation*: Well-balanced across asset classes

### Areas of Interest
1. **International Market Exposure**
   - Emerging markets opportunities
   - Currency hedging strategies
   - Regional diversification benefits

2. **ESG Investment Options**
   - Environmental impact considerations
   - Social responsibility alignment
   - Governance factor integration

## Next Steps
We will conduct a comprehensive analysis of:
- International fund options
- ESG-compliant investment vehicles
- Portfolio rebalancing opportunities`,
    keyInsights: [
      "Client is satisfied with current portfolio performance.",
      "Interest in exploring international market exposure.",
      "Considering ESG investment options for personal values alignment.",
    ],
    actionItems: [
      "Send updated portfolio allocation recommendations.",
      "Research ESG fund options that match risk profile.",
      "Schedule follow-up meeting in 30 days.",
    ],
    auditLog: [
      {
        event: "Meeting Received",
        description: "Jan 15, 2024, 4:15pm by system",
        timestamp: "Jan 15, 2024, 4:15pm",
      },
      {
        event: "Meeting Processed",
        description: "Jan 15, 2024, 4:30pm by Scribe",
        timestamp: "Jan 15, 2024, 4:30pm",
      },
    ],
  },
  {
    meetingId: "3",
    processedAs: "Onboarding Session",
    scribeGeneration: "Mar 22, 2024 2:15pm",
    summary: `# New Client Onboarding Session

## Welcome Meeting
**Welcome** to our comprehensive wealth management services! This onboarding session covered essential account setup and initial planning.

## Documentation Completed
### Required Forms:
- [x] Account opening paperwork
- [x] Risk tolerance assessment
- [x] Investment policy statement
- [x] Regulatory disclosures

### Client Profile Summary:
| Attribute | Details |
|-----------|---------|
| **Age** | 45 years |
| **Risk Tolerance** | Moderate-Conservative |
| **Investment Horizon** | 20+ years |
| **Primary Goals** | Retirement & Education |

## Investment Strategy Discussion

### Asset Allocation Framework:
The recommended initial allocation follows a **strategic approach**:

\`\`\`
Equities: 60%
- Domestic: 40%
- International: 20%

Fixed Income: 35%
- Government: 20%
- Corporate: 15%

Alternatives: 5%
- REITs and commodities
\`\`\`

### Key Benefits:
> *"This allocation provides growth potential while maintaining downside protection consistent with your risk profile."*

## Education & Resources
We provided educational materials covering:
- **Market fundamentals**
- **Investment principles** 
- **Portfolio management basics**
- **Fee structure transparency**

---

*Thank you for choosing our services. We look forward to helping you achieve your financial goals.*`,
    keyInsights: [
      "New client with moderate-conservative risk tolerance and 20+ year investment horizon.",
      "Primary goals focus on retirement planning and education funding.",
      "Client demonstrated strong understanding of investment principles during discussion.",
      "Initial asset allocation aligns well with stated objectives and risk tolerance.",
    ],
    actionItems: [
      "Process account opening documentation within 2 business days.",
      "Send welcome package with educational materials and fee schedule.",
      "Schedule initial portfolio review meeting in 90 days.",
      "Set up automatic contribution plan as discussed.",
    ],
    auditLog: [
      {
        event: "Meeting Scheduled",
        description: "Mar 22, 2024, 1:00pm by system",
        timestamp: "Mar 22, 2024, 1:00pm",
      },
      {
        event: "Meeting Received",
        description: "Mar 22, 2024, 2:00pm by system",
        timestamp: "Mar 22, 2024, 2:00pm",
      },
      {
        event: "Meeting Processed",
        description: "Mar 22, 2024, 2:15pm by Scribe",
        timestamp: "Mar 22, 2024, 2:15pm",
      },
    ],
  },
];

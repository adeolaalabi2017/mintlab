import type { AgeTrack } from '../lib/state';

export type TopicId =
  | 'earning'
  | 'budgeting'
  | 'saving'
  | 'compounding'
  | 'investing';

export interface LessonModule {
  id: string;
  topic: TopicId;
  title: string;
  summary: string;
  keyIdea: string;
  example: string;
  actionTip: string;
  readMinutes: number;
}

export const TOPIC_LABELS: Record<TopicId, string> = {
  earning: 'Earning & Value',
  budgeting: 'Smart Budgeting',
  saving: 'Saving & Safety Nets',
  compounding: 'Compound Growth',
  investing: 'Investing Basics',
};

export const CURRICULUM: Record<AgeTrack, LessonModule[]> = {
  kids: [
    {
      id: 'kids-earning',
      topic: 'earning',
      title: 'How Money Is Earned',
      summary:
        'Money comes from helping people solve problems, doing chores, or creating things others want to buy.',
      keyIdea:
        'Your time and skills are valuable. When you trade effort for money, you get to decide what happens next.',
      example:
        'Walking a neighbor’s dog for $10 or selling homemade lemonade on a hot afternoon turns your effort into cash.',
      actionTip:
        'List two small ways you could help around your home or neighborhood this week.',
      readMinutes: 2,
    },
    {
      id: 'kids-budgeting',
      topic: 'budgeting',
      title: 'Needs vs. Wants',
      summary:
        'A budget is simply a plan for your money before you spend it. Needs keep you healthy and safe; wants are fun extras.',
      keyIdea:
        'Covering needs and savings first makes sure you never run out of money for what matters most.',
      example:
        'Warm winter shoes are a need. A limited-edition video game skin is a want.',
      actionTip:
        'Next time you see something cool in a store, wait 24 hours to see if you still want it.',
      readMinutes: 2,
    },
    {
      id: 'kids-saving',
      topic: 'saving',
      title: 'The Piggy Bank & Goal Jars',
      summary:
        'Saving means keeping part of your money today so you can afford something bigger or handle surprises later.',
      keyIdea:
        'Splitting your allowance into Spend, Save, and Grow jars makes big goals feel easy.',
      example:
        'If a $60 skateboard feels far away, saving $10 a week gets you there in 6 weeks.',
      actionTip:
        'Pick one clear savings goal and write its price on a sticky note.',
      readMinutes: 2,
    },
    {
      id: 'kids-compounding',
      topic: 'compounding',
      title: 'The Money Snowball',
      summary:
        'When your saved money earns extra reward money, and that reward earns its own reward, your money grows like a rolling snowball.',
      keyIdea:
        'Time is the secret ingredient. Starting small and early beats starting big and late.',
      example:
        'A tiny snowball at the top of a long hill picks up more snow every single turn.',
      actionTip:
        'Try the Compound Growth Playground to see how $5 a week grows over 10 years.',
      readMinutes: 3,
    },
    {
      id: 'kids-investing',
      topic: 'investing',
      title: 'Owning a Piece of a Company',
      summary:
        'Investing means buying tiny pieces of real businesses (called stocks) so your money grows when those companies do well.',
      keyIdea:
        'Don’t put all your eggs in one basket. Owning many companies at once keeps you safer.',
      example:
        'Instead of betting everything on one toy maker, an index fund lets you own a tiny slice of hundreds of companies.',
      actionTip:
        'Look around your room and name three companies that made things you use every day.',
      readMinutes: 3,
    },
  ],
  teens: [
    {
      id: 'teens-earning',
      topic: 'earning',
      title: 'Income, Skills & Take-Home Pay',
      summary:
        'Whether from a part-time job, tutoring, or freelance work, understanding gross pay vs. net pay is the foundation of wealth.',
      keyIdea:
        'Your earning power grows fastest when you build scarce skills—and keep more of what you earn.',
      example:
        'Earning $16/hour for 12 hours equals $192 gross, minus payroll taxes, leaving your real take-home pay.',
      actionTip:
        'Calculate your true hourly rate after commute time and expenses for any gig or job.',
      readMinutes: 3,
    },
    {
      id: 'teens-budgeting',
      topic: 'budgeting',
      title: 'The 50 / 30 / 20 Framework',
      summary:
        'A flexible rule of thumb: 50% for essentials, 30% for lifestyle wants, and at least 20% for saving and investing.',
      keyIdea:
        'Automating your 20% transfer on payday removes willpower from the equation.',
      example:
        'From a $300 paycheck, $150 covers essentials/gas, $90 is guilt-free fun money, and $60 goes straight to savings/investing.',
      actionTip:
        'Test different splits in the Budget Allocator to see how fast your investable cash adds up.',
      readMinutes: 3,
    },
    {
      id: 'teens-saving',
      topic: 'saving',
      title: 'High-Yield Savings & Emergency Funds',
      summary:
        'Cash you need within 1–3 years belongs in a safe, liquid high-yield savings account—not in volatile stocks.',
      keyIdea:
        'An emergency fund turns a flat tire or broken laptop from a crisis into a minor inconvenience.',
      example:
        'Keeping $500–$1,000 in a 4.5% APY savings account earns steady interest while staying ready anytime.',
      actionTip:
        'Separate short-term goals (car, prom, laptop) from long-term investing money.',
      readMinutes: 3,
    },
    {
      id: 'teens-compounding',
      topic: 'compounding',
      title: 'Compound Interest & Inflation',
      summary:
        'Compound returns grow exponentially, while inflation silently shrinks idle cash purchasing power every year.',
      keyIdea:
        'At 8% annual growth, money roughly doubles every 9 years (Rule of 72: 72 ÷ 8 = 9).',
      example:
        'Investing $100/month from age 16 to 26 and stopping can beat someone who invests $100/month from age 26 to 60.',
      actionTip:
        'Use the Compound Playground to compare 0% cash vs. 8% market returns over 30 years.',
      readMinutes: 4,
    },
    {
      id: 'teens-investing',
      topic: 'investing',
      title: 'Index Funds, Risk & Diversification',
      summary:
        'Individual stocks can soar or crash; broad low-cost index funds (ETFs) track hundreds of companies with minimal fees.',
      keyIdea:
        'Time in the market beats timing the market. Stay consistent through ups and downs.',
      example:
        'An S&P 500 or Total Market ETF spreads your money across tech, healthcare, finance, and consumer brands in one click.',
      actionTip:
        'Check expense ratios before picking any fund—under 0.10% keeps almost all your returns.',
      readMinutes: 4,
    },
  ],
};

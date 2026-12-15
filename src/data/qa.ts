import type { AgeTrack } from '../lib/state';
import type { TopicId } from './curriculum';

export interface QuizQuestion {
  id: string;
  topic: TopicId;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QAExplorerItem {
  id: string;
  topic: TopicId;
  question: string;
  answer: string;
}

export const QUIZ_QUESTIONS: Record<AgeTrack, QuizQuestion[]> = {
  kids: [
    {
      id: 'k-q-1',
      topic: 'budgeting',
      prompt:
        'You get $20 for your birthday. You want a $15 toy today, AND you are saving for a $40 scooter. What is the smartest move?',
      options: [
        'Spend all $20 on candy and small toys right now',
        'Put $15 into your Scooter Save jar and keep $5 for fun',
        'Throw away the $20 because it is not $40 yet',
      ],
      correctIndex: 1,
      explanation:
        'Splitting your money lets you enjoy a little today while getting much closer to your big scooter goal!',
    },
    {
      id: 'k-q-2',
      topic: 'budgeting',
      prompt: 'Which of these is a NEED rather than a WANT?',
      options: [
        'A shiny holographic sticker pack',
        'Warm winter boots when yours have holes',
        'A giant slushie after school',
      ],
      correctIndex: 1,
      explanation:
        'Warm boots protect your feet from cold and rain—that makes them a need.',
    },
    {
      id: 'k-q-3',
      topic: 'compounding',
      prompt: 'Why is the "Money Snowball" (compounding) stronger when you start young?',
      options: [
        'Because your money has more years to roll and grow on itself',
        'Because banks give kids free bicycles',
        'Because money disappears if you wait',
      ],
      correctIndex: 0,
      explanation:
        'More years means more rounds of growth on top of previous growth—just like a longer snowy hill!',
    },
    {
      id: 'k-q-4',
      topic: 'investing',
      prompt:
        'If you want to invest $50 safely for the long run, why is an Index Fund better than buying just 1 company?',
      options: [
        'It guarantees you can never lose a penny in a single day',
        'It spreads your money across hundreds of companies at once',
        'It prints paper money at home',
      ],
      correctIndex: 1,
      explanation:
        'If one company has a bad year, the other companies in the index fund help balance it out.',
    },
    {
      id: 'k-q-5',
      topic: 'saving',
      prompt: 'What is the best job for an Emergency Fund?',
      options: [
        'Buying snacks every Friday',
        'Sitting ready for unexpected surprises like a broken bike chain',
        'Lending it to strangers',
      ],
      correctIndex: 1,
      explanation:
        'An emergency fund is your safety net for real surprises—not everyday wants.',
    },
  ],
  teens: [
    {
      id: 't-q-1',
      topic: 'compounding',
      prompt:
        'Using the Rule of 72, about how many years will it take an investment earning 9% per year to double?',
      options: ['6 years', '8 years', '12 years'],
      correctIndex: 1,
      explanation:
        '72 ÷ 9 = 8 years. Every 8 years at 9% annual growth, your balance roughly doubles.',
    },
    {
      id: 't-q-2',
      topic: 'saving',
      prompt:
        'You are saving $2,000 for a car you plan to buy in 8 months. Where should that money live?',
      options: [
        'A High-Yield Savings Account (HYSA)',
        'A single volatile tech stock',
        'Locked in a 10-year bond',
      ],
      correctIndex: 0,
      explanation:
        'Short-term goals under 3 years need stability and liquidity—an HYSA earns interest without risking a market dip right before you buy.',
    },
    {
      id: 't-q-3',
      topic: 'investing',
      prompt:
        'Two S&P 500 index funds track the exact same 500 companies. Fund A charges a 0.03% expense ratio; Fund B charges 0.85%. Which keeps more of your return?',
      options: [
        'Fund B, because higher fees mean better stocks',
        'Fund A, because fees directly subtract from your growth every year',
        'They perform identically',
      ],
      correctIndex: 1,
      explanation:
        'When two funds hold the same index, lower fees mean more of your money stays invested and compounding.',
    },
    {
      id: 't-q-4',
      topic: 'earning',
      prompt:
        'You earn $1,200 from a summer lifeguarding job. Which account lets a parent help you invest it for tax-free growth?',
      options: [
        'A Custodial Roth IRA',
        'A standard checking account',
        'A store gift card',
      ],
      correctIndex: 0,
      explanation:
        'Earned income qualifies you for a Custodial Roth IRA, where investments can grow tax-free for decades.',
    },
    {
      id: 't-q-5',
      topic: 'investing',
      prompt:
        'The stock market drops 15% in a rough month while you are investing $100/month for the next 20 years. What happens if you keep your automatic $100/month contribution running?',
      options: [
        'You buy more shares at lower prices (Dollar-Cost Averaging)',
        'Your shares are deleted by the exchange',
        'You should panic-sell everything at the bottom',
      ],
      correctIndex: 0,
      explanation:
        'Regular contributions during a dip buy more shares per dollar, lowering your average cost when the market recovers.',
    },
  ],
};

export const QA_EXPLORER: Record<AgeTrack, QAExplorerItem[]> = {
  kids: [
    {
      id: 'k-qa-1',
      topic: 'investing',
      question: 'Can kids actually own stocks?',
      answer:
        'Yes! Kids cannot open a brokerage account alone, but a parent or guardian can open a custodial account in your name and help you pick companies or index funds together.',
    },
    {
      id: 'k-qa-2',
      topic: 'investing',
      question: 'What happens if a stock I own goes down?',
      answer:
        'Prices wiggle up and down every day. You only lock in a loss if you sell while the price is down. If you own strong companies or an index fund for many years, prices usually recover and grow.',
    },
    {
      id: 'k-qa-3',
      topic: 'saving',
      question: 'Why not keep all my money under my mattress?',
      answer:
        'Money under a mattress never grows, and over time things get more expensive (inflation). A bank savings account or investment helps your money grow too.',
    },
    {
      id: 'k-qa-4',
      topic: 'budgeting',
      question: 'How much of my allowance should I save?',
      answer:
        'A great starter habit is saving at least 20% to 30% of any money you receive, and putting another 10% toward long-term investing.',
    },
  ],
  teens: [
    {
      id: 't-qa-1',
      topic: 'investing',
      question: 'How do I start investing as a teenager?',
      answer:
        'Ask a parent or guardian to open a Custodial Brokerage Account (UTMA/UGMA) or a Custodial Roth IRA (if you have earned job income). Start with a broad, low-cost index ETF.',
    },
    {
      id: 't-qa-2',
      topic: 'investing',
      question: 'Is investing the same as gambling?',
      answer:
        'No. Gambling has negative expected odds over time and relies on luck. Long-term diversified investing buys ownership in productive businesses that create goods, profits, and value over decades.',
    },
    {
      id: 't-qa-3',
      topic: 'compounding',
      question: 'Why does starting at 16 matter so much compared to 26?',
      answer:
        'Compounding is exponential—the biggest dollar gains happen in the final years. Starting 10 years earlier adds an entire extra doubling cycle onto the end of your timeline.',
    },
    {
      id: 't-qa-4',
      topic: 'budgeting',
      question: 'Should I pay off high-interest debt before investing?',
      answer:
        'Yes. Credit card debt often charges 20%+ interest, which is much higher than average stock market returns (~8–10%). Clearing high-interest debt gives you a guaranteed return.',
    },
    {
      id: 't-qa-5',
      topic: 'saving',
      question: 'How much do I need to start investing?',
      answer:
        'With fractional shares at major brokerages, you can start with as little as $1 or $5—no need to wait until you have thousands saved.',
    },
  ],
};

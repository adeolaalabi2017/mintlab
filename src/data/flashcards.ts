import type { AgeTrack } from '../lib/state';
import type { TopicId } from './curriculum';

export interface FlashcardItem {
  id: string;
  topic: TopicId;
  front: string;
  back: string;
  example: string;
}

export const FLASHCARDS: Record<AgeTrack, FlashcardItem[]> = {
  kids: [
    {
      id: 'k-fc-1',
      topic: 'budgeting',
      front: 'What is a Need?',
      back: 'Something you must have to stay healthy, safe, and ready to learn.',
      example: 'Nutritious food, clean water, and a warm jacket.',
    },
    {
      id: 'k-fc-2',
      topic: 'budgeting',
      front: 'What is a Want?',
      back: 'Something fun or nice to have, but you can live fine without it.',
      example: 'Ice cream, extra toys, or a new video game skin.',
    },
    {
      id: 'k-fc-3',
      topic: 'budgeting',
      front: 'What is a Budget?',
      back: 'A simple plan that tells every dollar where to go before you spend it.',
      example: 'Deciding to save $5, spend $3, and invest $2 out of a $10 allowance.',
    },
    {
      id: 'k-fc-4',
      topic: 'saving',
      front: 'What does it mean to Save?',
      back: 'Keeping money in a safe place today so you can use it for a bigger goal later.',
      example: 'Putting birthday money in a jar to buy a $60 bike.',
    },
    {
      id: 'k-fc-5',
      topic: 'saving',
      front: 'What is an Emergency Fund?',
      back: 'Extra saved money kept only for unexpected surprises or repairs.',
      example: 'Having $25 saved when your bike tire pops.',
    },
    {
      id: 'k-fc-6',
      topic: 'earning',
      front: 'How do people earn Income?',
      back: 'By trading their time, skills, or helpful work for money.',
      example: 'Mowing a lawn, dog-walking, or selling crafts.',
    },
    {
      id: 'k-fc-7',
      topic: 'compounding',
      front: 'What is Interest?',
      back: 'Extra reward money a bank pays you for keeping your savings with them.',
      example: 'Putting $100 in a savings account and getting $4 extra at the end of the year.',
    },
    {
      id: 'k-fc-8',
      topic: 'compounding',
      front: 'What is Compound Growth?',
      back: 'When your money earns reward money, and then that reward money earns even more!',
      example: 'A snowball picking up more snow every time it rolls.',
    },
    {
      id: 'k-fc-9',
      topic: 'investing',
      front: 'What is a Stock?',
      back: 'A tiny ownership slice of a real company.',
      example: 'Owning 1 share of a sneaker company means you own a tiny piece of it.',
    },
    {
      id: 'k-fc-10',
      topic: 'investing',
      front: 'What does Diversification mean?',
      back: 'Spreading your money across many different companies instead of just one.',
      example: 'Not putting all your eggs in one basket.',
    },
    {
      id: 'k-fc-11',
      topic: 'investing',
      front: 'What is an Index Fund?',
      back: 'A single basket that holds tiny pieces of hundreds of companies at once.',
      example: 'Buying one fund that owns Apple, Disney, Nike, and 497 other companies.',
    },
    {
      id: 'k-fc-12',
      topic: 'budgeting',
      front: 'What is Opportunity Cost?',
      back: 'The next-best thing you give up whenever you choose to spend money on something else.',
      example: 'Spending $15 on movie snacks means giving up $15 toward your new headphones.',
    },
  ],
  teens: [
    {
      id: 't-fc-1',
      topic: 'earning',
      front: 'Gross Pay vs. Net Pay',
      back: 'Gross pay is your total wages before deductions; net pay is what actually hits your bank account after taxes.',
      example: '$200 gross minus $24 in payroll taxes = $176 net pay.',
    },
    {
      id: 't-fc-2',
      topic: 'budgeting',
      front: '50 / 30 / 20 Rule',
      back: 'A budgeting guideline allocating 50% to needs, 30% to wants, and 20% to saving and investing.',
      example: 'On $500/month: $250 needs, $150 wants, $100 future-you.',
    },
    {
      id: 't-fc-3',
      topic: 'saving',
      front: 'High-Yield Savings Account (HYSA)',
      back: 'An FDIC-insured savings account paying much higher interest than a traditional bank account.',
      example: '4.5% APY earns $45/year on $1,000 vs. $1/year at a 0.1% big bank.',
    },
    {
      id: 't-fc-4',
      topic: 'saving',
      front: 'Liquidity',
      back: 'How quickly and easily an asset can be turned into cash without losing value.',
      example: 'Cash in a savings account is highly liquid; a house is illiquid.',
    },
    {
      id: 't-fc-5',
      topic: 'compounding',
      front: 'Rule of 72',
      back: 'Divide 72 by your annual return percentage to estimate how many years it takes to double your money.',
      example: 'At 8% annual return, 72 ÷ 8 = 9 years to double.',
    },
    {
      id: 't-fc-6',
      topic: 'compounding',
      front: 'Inflation',
      back: 'The steady rise in prices over time, which reduces what a single dollar can buy.',
      example: 'At 3% inflation, $100 today only buys about $74 worth of goods in 10 years.',
    },
    {
      id: 't-fc-7',
      topic: 'investing',
      front: 'ETF (Exchange-Traded Fund)',
      back: 'A basket of stocks or bonds that trades on the stock market like a single share, usually with low fees.',
      example: 'Buying one share of a Total Stock Market ETF gives instant diversification.',
    },
    {
      id: 't-fc-8',
      topic: 'investing',
      front: 'Expense Ratio',
      back: 'The annual percentage fee a fund charges to manage your money.',
      example: 'A 0.03% fee costs $0.30 per $1,000 invested each year; 1.00% costs $10.',
    },
    {
      id: 't-fc-9',
      topic: 'investing',
      front: 'Dollar-Cost Averaging (DCA)',
      back: 'Investing a fixed dollar amount on a regular schedule regardless of whether the market is up or down.',
      example: 'Investing $50 every 1st of the month automatically buys more shares when prices dip.',
    },
    {
      id: 't-fc-10',
      topic: 'investing',
      front: 'Dividend',
      back: 'A cash payout some profitable companies share with stockholders, usually every quarter.',
      example: 'Reinvesting dividends automatically buys extra shares and accelerates compounding.',
    },
    {
      id: 't-fc-11',
      topic: 'investing',
      front: 'Risk Tolerance & Time Horizon',
      back: 'How much market ups-and-downs you can handle, largely determined by when you need the cash.',
      example: 'Money for college next year needs safety; money for 20 years from now can handle stocks.',
    },
    {
      id: 't-fc-12',
      topic: 'earning',
      front: 'Roth IRA (Custodial)',
      back: 'A retirement account for anyone with earned income where investments grow and can be withdrawn tax-free later.',
      example: 'If you earn $1,500 at a summer job, a parent can help you invest up to $1,500 in a custodial Roth IRA.',
    },
  ],
};

export type Account = {
  id: string;
  name: string;
  type: "checking" | "savings" | "credit";
  last4: string;
  balance: number;
  available?: number;
  icon: string;
  iconBg: string;
  iconColor: string;
};

export type Card = {
  id: string;
  brand: string;
  type: "Debit" | "Credit";
  last4: string;
  holder: string;
  expires: string;
  network: "Visa" | "Mastercard";
  themeClass: string;
  frozen: boolean;
};

export type Transaction = {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  date: string;
  dateGroup: "Today" | "Yesterday" | "This Week" | "Earlier";
  icon: string;
  iconBg: string;
  iconColor: string;
};

export type Payee = {
  id: string;
  name: string;
  shortName: string;
  initials: string;
  avatar?: string;
  account: string;
  bank: string;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  type: "transaction" | "security" | "promo";
  read: boolean;
  icon: string;
};

export const profile = {
  name: "Alex Johnson",
  firstName: "Alex",
  email: "alex.designer@example.com",
  phone: "+1 (555) 123-4567",
  address: "123 Creative Studio Way, Suite 400\nDesign District, CA 90210",
  avatar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDQKNbvwGHsTykJ1FiBPNeIZtkWuxN5Qocr9QxV5-I0O0fQKUQUlVd9ZhZeaOit3T3KY6p4KLuguTF0OhYMVW9Dr6YAO6H1rM-kNY_eNeMpdzYjrzi9b6xjyjhE9Z3E_rWDcqMqNjWXgVaWuPqtseqoyC0_oUB9IN2mYJX8C_Omv1eTWySSojcn6mq4EqKDcNN2uvAVJWvnUQkXipgqTGC9TNJIRPSK9r7pl-cRFREIl_CupaQ7bM41lge0Q1_P_qPEBLAlt9Fl8One",
};

export const accounts: Account[] = [
  {
    id: "checking-8842",
    name: "Everyday Checking",
    type: "checking",
    last4: "8842",
    balance: 12450.0,
    available: 12450.0,
    icon: "account_balance",
    iconBg: "bg-soft-cream",
    iconColor: "text-primary-container",
  },
  {
    id: "savings-3319",
    name: "High-Yield Savings",
    type: "savings",
    last4: "3319",
    balance: 32830.5,
    available: 32830.5,
    icon: "savings",
    iconBg: "bg-tertiary-fixed",
    iconColor: "text-on-tertiary-fixed",
  },
];

export const cards: Card[] = [
  {
    id: "card-debit-4281",
    brand: "TestBank Debit",
    type: "Debit",
    last4: "4281",
    holder: "ALEX JOHNSON",
    expires: "12/26",
    network: "Visa",
    themeClass: "bg-on-secondary-fixed text-white",
    frozen: false,
  },
  {
    id: "card-credit-9012",
    brand: "Rewards Credit",
    type: "Credit",
    last4: "9012",
    holder: "ALEX JOHNSON",
    expires: "08/27",
    network: "Mastercard",
    themeClass: "bg-primary-container text-on-primary-container",
    frozen: false,
  },
];

export const transactions: Transaction[] = [
  {
    id: "tx-1",
    merchant: "Whole Foods Market",
    category: "Groceries",
    amount: -84.5,
    date: "Today, 2:45 PM",
    dateGroup: "Today",
    icon: "shopping_cart",
    iconBg: "bg-soft-cream",
    iconColor: "text-primary-container",
  },
  {
    id: "tx-2",
    merchant: "Uber Rides",
    category: "Transport",
    amount: -14.2,
    date: "Today, 9:12 AM",
    dateGroup: "Today",
    icon: "directions_car",
    iconBg: "bg-surface-container",
    iconColor: "text-text-secondary",
  },
  {
    id: "tx-3",
    merchant: "Tech Corp Inc.",
    category: "Salary",
    amount: 3250.0,
    date: "Yesterday",
    dateGroup: "Yesterday",
    icon: "payments",
    iconBg: "bg-soft-cream",
    iconColor: "text-primary-container",
  },
  {
    id: "tx-4",
    merchant: "Starbucks",
    category: "Food & Drink",
    amount: -5.4,
    date: "Yesterday",
    dateGroup: "Yesterday",
    icon: "local_cafe",
    iconBg: "bg-surface-container",
    iconColor: "text-text-secondary",
  },
  {
    id: "tx-5",
    merchant: "Netflix",
    category: "Entertainment",
    amount: -15.99,
    date: "Oct 12",
    dateGroup: "This Week",
    icon: "subscriptions",
    iconBg: "bg-surface-container",
    iconColor: "text-text-secondary",
  },
  {
    id: "tx-6",
    merchant: "Apple Store",
    category: "Shopping",
    amount: -129.0,
    date: "Oct 10",
    dateGroup: "This Week",
    icon: "shopping_bag",
    iconBg: "bg-surface-container",
    iconColor: "text-text-secondary",
  },
  {
    id: "tx-7",
    merchant: "Shell Gas Station",
    category: "Transport",
    amount: -42.18,
    date: "Oct 9",
    dateGroup: "This Week",
    icon: "local_gas_station",
    iconBg: "bg-surface-container",
    iconColor: "text-text-secondary",
  },
  {
    id: "tx-8",
    merchant: "Sarah J.",
    category: "Transfer",
    amount: -120.0,
    date: "Oct 6",
    dateGroup: "Earlier",
    icon: "send",
    iconBg: "bg-surface-container",
    iconColor: "text-text-secondary",
  },
];

export const payees: Payee[] = [
  {
    id: "p-1",
    name: "Sarah Johnson",
    shortName: "Sarah J.",
    initials: "SJ",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmndIH5rt5PyHdPcB-XyBH6nJDNWHaoeipWBLqOMo0kNIA1pc25SZ_x3DlPsXZTMt-_nYLzkUqmHUi3loIGgyQ4WVMxwcMwFtp66BH8VfZeWJmQ_FuhbAYgpflS_P01rfn49xZTFG4bf6uKPksnaWz56gA0mdf7SYdLWs_kzhwQs5g7kmU0w40q-pFxPfb9Eyj898071y8Ny96CpO530CEwYHueJ2_rQkwo70Pvq3mYmrtaGhU0J5hDlV3YszlDTgzlPS0j3CQlORk",
    account: "**** 4291",
    bank: "Chase",
  },
  {
    id: "p-2",
    name: "Mike Reynolds",
    shortName: "Mike R.",
    initials: "MR",
    account: "**** 7728",
    bank: "Wells Fargo",
  },
  {
    id: "p-3",
    name: "David Liu",
    shortName: "David L.",
    initials: "DL",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7ZC54YHuGXAS9arxnM8EI86TD0TygGXwk4LBBIkF4bmOaRxTyUpy8KRWfsKRQmKyTPQSu4OpTXK6qQzRDhcY6WjTm0RgeeWaCwGfelSYTU93DHt9fQhCMhlqGyWux5dX3czVlhE0LUF4MtB_uVfcMfuL6yhK-G5EVxNX0luZDHPugNQiuDjsSblKopx-KCTrCVCfhfg94d7jIvbnFPlxjK_PNw7I15PU-2epBrumR6-JX-uH4dgg10jRo4BSPml-ceFkGGq2lzGMC",
    account: "**** 1102",
    bank: "TestBank",
  },
  {
    id: "p-4",
    name: "Priya Patel",
    shortName: "Priya P.",
    initials: "PP",
    account: "**** 3344",
    bank: "Bank of America",
  },
];

export const notifications: Notification[] = [
  {
    id: "n-1",
    title: "Card payment approved",
    body: "Whole Foods Market — $84.50 on your TestBank Debit card.",
    time: "2:45 PM",
    type: "transaction",
    read: false,
    icon: "shopping_cart",
  },
  {
    id: "n-2",
    title: "New device signed in",
    body: "iPhone 15 Pro signed in to your account from San Francisco, CA.",
    time: "9:02 AM",
    type: "security",
    read: false,
    icon: "phone_iphone",
  },
  {
    id: "n-3",
    title: "Salary deposit received",
    body: "Tech Corp Inc. deposited $3,250.00 to your Everyday Checking.",
    time: "Yesterday",
    type: "transaction",
    read: true,
    icon: "payments",
  },
  {
    id: "n-4",
    title: "Earn 4.5% APY on Savings",
    body: "Move idle balances to your High-Yield Savings to grow them faster.",
    time: "2 days ago",
    type: "promo",
    read: true,
    icon: "savings",
  },
  {
    id: "n-5",
    title: "Suspicious login blocked",
    body: "We blocked a sign-in attempt from an unrecognized device in Berlin.",
    time: "3 days ago",
    type: "security",
    read: true,
    icon: "shield",
  },
];

export const formatCurrency = (amount: number, opts?: { sign?: boolean }) => {
  const absolute = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (opts?.sign && amount > 0) return `+$${absolute}`;
  if (amount < 0) return `-$${absolute}`;
  return `$${absolute}`;
};

export const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);

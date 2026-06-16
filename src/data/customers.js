export const customers = [
  {
    id: 1,
    name: "Ravi Kumar",
    age: 34,
    city: "Bengaluru",
    initials: "RK",
    event: "New baby",
    eventEmoji: "🎉",
    metrics: [
      { label: "Monthly salary", value: "₹1.1L", sub: "Credited regularly" },
      { label: "Savings balance", value: "₹2.4L", sub: "SBI savings a/c" },
      { label: "Active products", value: "2", sub: "Salary + FD" },
      { label: "Digital logins", value: "18/mo", sub: "YONO app" },
    ],
    behaviors: [
      { status: "green", text: "Salary credited 3rd of every month consistently" },
      { status: "green", text: "New dependent added to account 6 weeks ago" },
      { status: "amber", text: "No insurance product active — gap detected" },
      { status: "amber", text: "FD of ₹1L maturing in 12 days" },
      { status: "red", text: "Never explored mutual funds or SIP on YONO" },
    ],
    context:
      "Customer Ravi Kumar, 34, Bengaluru. Salary ₹1.1L/month credited regularly on 3rd. Recently added a dependent (new baby 6 weeks ago). Has FD of ₹1L maturing in 12 days. No insurance product active. Never explored mutual funds or SIP. 18 YONO logins/month showing high digital activity.",
  },
  {
    id: 2,
    name: "Priya Nair",
    age: 28,
    city: "Chennai",
    initials: "PN",
    event: "Bought home",
    eventEmoji: "🏠",
    metrics: [
      { label: "Home loan EMI", value: "₹28K", sub: "Since 3 months" },
      { label: "Savings balance", value: "₹45K", sub: "Declining trend" },
      { label: "Active products", value: "3", sub: "Loan + savings + CC" },
      { label: "Digital logins", value: "9/mo", sub: "Dropping" },
    ],
    behaviors: [
      { status: "green", text: "Home loan disbursed 3 months ago — new homeowner" },
      { status: "amber", text: "Savings balance dropped 60% since loan started" },
      { status: "amber", text: "Credit card spend on home decor — ₹35K last month" },
      { status: "red", text: "YONO logins falling — disengaging from digital" },
      { status: "red", text: "No home insurance linked to loan account" },
    ],
    context:
      "Customer Priya Nair, 28, Chennai. Home loan disbursed 3 months ago, EMI ₹28K/month. Savings balance dropped 60% since loan started, now at ₹45K. Credit card spend heavily on home decor ₹35K last month. YONO logins falling from 15 to 9/month. No home insurance linked. New homeowner.",
  },
  {
    id: 3,
    name: "Arjun Sharma",
    age: 52,
    city: "Delhi",
    initials: "AS",
    event: "Child graduating",
    eventEmoji: "🎓",
    metrics: [
      { label: "Monthly salary", value: "₹2.8L", sub: "Senior govt. officer" },
      { label: "FD portfolio", value: "₹18L", sub: "Multiple FDs" },
      { label: "Active products", value: "4", sub: "Loan+FD+savings+CC" },
      { label: "Digital logins", value: "4/mo", sub: "Low digital use" },
    ],
    behaviors: [
      { status: "green", text: "High income, large FD portfolio — wealth segment" },
      { status: "amber", text: "Child's education loan inquiry 2 months ago" },
      { status: "amber", text: "Low YONO usage — mostly branch transactions" },
      { status: "red", text: "No mutual funds despite high surplus income" },
      { status: "red", text: "Retirement 8 years away — no pension planning product" },
    ],
    context:
      "Customer Arjun Sharma, 52, Delhi. Senior govt officer, ₹2.8L/month salary. ₹18L in FDs. Child graduating soon, education loan inquiry 2 months ago. Very low digital banking — 4 YONO logins/month, mostly branch visits. No mutual funds despite high surplus. No retirement/pension product. 8 years to retirement.",
  },
];

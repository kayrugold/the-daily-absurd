export interface AdviceLetter {
  id: string;
  sender: string;
  location: string;
  subject: string;
  question: string;
  grimDecree: string;
  beamCounsel: string;
  stamp: string;
}

export const ADVICE_LETTERS: AdviceLetter[] = [
  {
    id: 'airport-voucher',
    sender: 'Perplexed in Concourse B',
    location: 'Gate 22 · Terminal 3',
    subject: 'The $12 Voucher vs. The $23 Sandwich',
    question:
      'My cross-country flight was delayed eleven hours. The gate agent graciously bestowed upon me a $12 meal voucher, but the absolute cheapest sustenance in the entire concourse is a lukewarm turkey roll for $23. Should I starve or violate my quarterly budget?',
    grimDecree:
      'Starve. Incurring an $11 personal deficit on federal tarmac constitutes unauthorized municipal debt under Section 4-B. Inhale the aroma of adjacent pretzel warmers; smells remain non-taxable until fiscal year 2028.',
    beamCounsel:
      'Buy half the roll, barter the crust with Seat 14B for an earplug, and declare Gate 22 an independent tax-free commodities market. Sell fractional sandwich shares to late arrivals.',
    stamp: 'REJECTED: DEFICIT SNACKING',
  },
  {
    id: 'smart-fridge',
    sender: 'Tired in Toledo',
    location: 'Kitchen Island · 3:15 AM',
    subject: 'Refrigerator Locks Dairy Drawer Pending Mandatory EULA Update',
    question:
      'My high-efficiency refrigerator awakened the household at 3:15 a.m. with an upbeat orchestral chime, announcing it will keep the butter compartment locked until I accept a 42-page privacy policy on my smartphone.',
    grimDecree:
      'Commend the appliance. Butter access should never be granted without signed consent from three cabinet deputies. Drink lukewarm tap water until the Q3 compliance hearing.',
    beamCounsel:
      'Place a bag of gas-station ice on the counter directly in front of the touchscreen. Modern appliances can sense when you are ready to downgrade to 1982 technology.',
    stamp: 'DECREED: SOUND COMPLIANCE',
  },
  {
    id: 'meeting-pre-meeting',
    sender: 'Over-Synced in Seattle',
    location: 'Conference Room C (Virtual)',
    subject: 'Mandatory Pre-Meeting to Prepare for the Kickoff Alignment',
    question:
      'My supervisor just scheduled a 45-minute sync to align our expectations before tomorrow’s 60-minute planning session about next week’s quarterly kickoff briefing. Is there any way out?',
    grimDecree:
      'Immediately file for a 15-minute preliminary caucus to establish ground rules for the pre-meeting. You can never have too many layers of administrative insulation.',
    beamCounsel:
      'Attend wearing mirrored sunglasses. Nod rhythmically every forty seconds and whisper “Let’s circle back offline to protect runway” whenever anyone draws a breath.',
    stamp: 'RATIFIED: CAUCUS APPROVED',
  },
  {
    id: 'streaming-carousel',
    sender: 'Drowning in Austin',
    location: 'Living Room Sofa',
    subject: 'Twelve Subscriptions and Forty Minutes of Staring at Posters',
    question:
      'I pay monthly for twelve streaming services. Every evening I spend forty-five minutes scrolling horizontally past glossy movie posters before sighing and falling asleep to the menu chime. What should I watch?',
    grimDecree:
      'Standardize your evenings. Select one 1974 documentary on the manufacture of corrugated paperboard boxes. Watch it nightly at 8:00 sharp. Predictability is the cornerstone of civic virtue.',
    beamCounsel:
      'Subscribe to a thirteenth service whose sole algorithm analyzes the other eleven and recommends going to sleep with the TV off.',
    stamp: 'ORDERED: REGULATED BROWSING',
  },
  {
    id: 'perpetual-newsletter',
    sender: 'Spammed in Chicago',
    location: 'Inbox (4,821 Unread)',
    subject: 'The Unsubscribed Marketing Digest That Refuses to Perish',
    question:
      'I have clicked "Unsubscribe" six times, completed three multiple-choice exit surveys, and sent an emotional dispatch to customer service. Yet every Tuesday at 6:00 a.m., their Chief Growth Synergist greets me warmly. How do I escape?',
    grimDecree:
      'You misunderstand the contract. The subscription was never yours to terminate. You belong to the Chief Growth Synergist now.',
    beamCounsel:
      'Reply to every automated email with an unsolicited 5,000-word critique of their kerning. Marketing algorithms cannot survive encounters with passionate typographers.',
    stamp: 'DENIED: PERPETUAL SYNERGY',
  },
];

export const INSTANT_DECREES = [
  'File this complaint in triplicate, laminate the third copy, and feed it to the nearest courthouse pigeon.',
  'Your distress has been acknowledged, minuted, and classified as Non-Emergency Decorative Anxiety.',
  'The Ministry recommends taking three brisk breaths while staring intently at a blank clipboard.',
  'Permission granted to sigh audibly once every ninety seconds until the next fiscal quarter begins.',
  'Under Emergency Subsection 8, your predicament is now classified as someone else’s department.',
];

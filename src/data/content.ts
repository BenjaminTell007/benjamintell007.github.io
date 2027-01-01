// All site text lives here. Keep summaries short: 3 sentences max, plain language.

const research = import.meta.env.BASE_URL.replace(/\/$/, '') + '/research/';
const insiderSlides = { label: 'Final presentation', href: research + 'insider-slides.pdf' };

export type Photo = { file: string; caption: string; position?: string; contain?: boolean };

export type Item = {
  heading: string;
  detail: string;
  href?: string;
};

export type Section = {
  id: string;
  base: string; // label shown on the field
  title: string;
  blurb: string;
  items: Item[];
};

export const sections: Section[] = [
  {
    id: 'first',
    base: '1st',
    title: 'About Me',
    blurb: `I’m from Portland, Oregon, and study Data Science at the University of Oregon. What drew me to data science was the opportunity to apply the same technical skills to very different problems. I’m particularly interested in quantitative finance and sports analytics.

Outside of school and work, I enjoy golfing, swimming, lifting weights, and watching sports. I’m always looking to learn something new and meet new people.`,
    items: [
      { heading: 'Major', detail: 'Data Science (B.S.)' },
      { heading: 'Graduation', detail: 'May 2028' },
      { heading: 'GPA', detail: '3.95' },
      { heading: 'Education', detail: 'University of Oregon, Robert D. Clark Honors College. Minors in Business Administration and Math.' },
      { heading: 'Extracurriculars', detail: 'Beta Theta Pi Fraternity, Oregon Quant Group, and Oregon Baseball' },
    ],
  },
  {
    id: 'second',
    base: '2nd',
    title: 'Work Experience',
    blurb: '',
    items: [],
  },
  {
    id: 'third',
    base: '3rd',
    title: 'Personal Projects',
    blurb: '',
    items: [],
  },
  {
    id: 'home',
    base: 'Home',
    title: 'Let’s Connect',
    blurb: 'Safe at home. Get in touch.',
    items: [
      { heading: 'Email', detail: 'bct@uoregon.edu', href: 'mailto:bct@uoregon.edu' },
      { heading: 'LinkedIn', detail: 'Benjamin Tell', href: 'https://www.linkedin.com/in/benjamin-tell' },
      { heading: 'GitHub', detail: 'BenjaminTell007', href: 'https://github.com/BenjaminTell007' },
    ],
  },
];

export const offField: Photo[] = [
  { file: 'bandon', caption: 'Golf at Bandon Dunes' },
  { file: 'mariners', caption: 'Mariners game with Dad' },
  { file: 'giants', caption: 'Giants game with Grandpa' },
  { file: 'autzen-stadium', caption: 'Saturdays at Autzen' },
  { file: 'camp', caption: 'Camping with friends', position: '50% 28%' },
  { file: 'family', caption: 'Family travels' },
  { file: 'dog', caption: 'My dog chillin' },
];

export const onDeck = [
  ['Oregon Quant Group', 'I’m planning a site visit to San Francisco and our end-of-year banquet.'],
  ['Oregon Baseball', 'I’m getting ready for another season with the Ducks.'],
  ['Honors thesis', 'I’m working on my thesis and exploring new research ideas.'],
];

type Experience = {
  label: string;
  organization: string;
  role: string;
  dates: string;
  summary: string[];
  tools?: string[];
  photos?: Photo[];
  feature?: {
    stats: [string, string][];
    stories: [string, string, { label: string; href: string }?][];
  };
};

export const experiences: Experience[] = [
  {
    label: 'Oregon Baseball',
    organization: 'Oregon Baseball',
    photos: [
      { file: 'pk-park', caption: 'The view from the press box at PK Park', position: '50% 72%' },
      { file: 'bullpen', caption: 'Tracking pitches during a bullpen session', position: '50% 31%' },
    ],
    role: 'Data Science Intern',
    dates: 'Sept 2026 – Present',
    summary: [
      "Listening to Wharton Moneyball got me interested in sports analytics. Now I help build QuackTrax, the platform our coaches, players, and staff use to track performance.",
      "I write data pipelines, build dashboards, and work on models that grade pitches and swing decisions.",
    ],
    tools: ['Python', 'Airflow', 'MySQL', 'Dash', 'Flask'],
    feature: {
      stats: [['50+', 'Users'], ['30+', 'Analytics pages']],
      stories: [
        ['From practice to QuackTrax', 'At practices and games, I help operate TrackMan. I also write Airflow pipelines that bring data from our tracking systems into MySQL. I work with other student developers on QuackTrax, a Dash and Flask app that runs on Google Cloud Run using Docker.'],
        ['What do coaches want to know?', 'Sometimes it’s a quick question about how often our hitters chase pitches outside the zone. Other questions come up all season. I built a fall leaderboard where coaches and players can compare batting average, OPS, ERA, and Stuff+.'],
        ['What makes a good pitch?', 'Stuff+ grades a pitch based on physical characteristics like velocity, movement, and release point. I retrained our existing model and am developing Pitching+, which also accounts for pitch location and the count.'],
        ['When should a hitter swing?', 'I’m building a model that grades a hitter’s decision to swing or take a pitch. A hitter might let a fastball down the middle go by because a coach told them to take. The data tells me the count and who’s on base, but it can’t tell me what the coach said.'],
        ['What I’ve learned', 'I came in with a data science background and had to learn Docker and UI design. The harder part was figuring out which pages were worth building. Talking with coaches first saves me from spending hours on a dashboard nobody will open.'],
        ['Why baseball?', 'Some of us scout opponents, others build models, and we all pitch in at practices and games. I love working with people who care so much about helping the team win. That’s what made me want to work in the majors.'],
      ],
    },
  },
  {
    label: 'Tillamook',
    organization: 'Tillamook County Creamery Association',
    photos: [
      { file: 'creamery', caption: 'Visiting the Tillamook Creamery with the other interns', position: '50% 86%' },
      { file: 'tillamook-office', caption: 'Outside Tillamook’s Portland office', contain: true },
    ],
    role: 'Data & Analytics Intern',
    dates: 'June – Sept 2026',
    summary: [
      'Growing up in Oregon, I knew Tillamook long before I worked there. I spent the summer on the enterprise Data & Analytics team working with Distribution, Finance, and Quality.',
      'I modeled shipping costs, tested AI tools for analyzing complaints, and automated a monthly financial report.',
    ],
    tools: ['Python', 'PySpark', 'SQL', 'Microsoft Fabric', 'Power BI'],
    feature: {
      stats: [['50', 'Accounts'], ['20', 'Warehouses'], ['3', 'Departments']],
      stories: [
        ['What does it cost to serve a customer?', 'I had to learn how the cost of picking an order by the case differs from moving a full pallet, how storage fees work, and even what a slip sheet is. Distribution and Finance helped me sort out which warehouses in a legacy SQL system were still active and how to allocate their charges.'],
        ['Where the costs add up', 'I delivered an Excel model that let Distribution compare the cost of serving different customers. They could see which accounts were most expensive to ship to and use that information in distribution planning and conversations with Sales.'],
        ['Reading customer complaints', 'The Quality team was copying complaints into Excel and manually feeding the text into AI tools. I built a proof of concept in Microsoft Fabric to score sentiment from −1 to 1. For example, the team could track how sentiment about chocolate ice cream changed over time. I also tested using their risk matrix to flag high-priority complaints for review.'],
        ['Automating the monthly report', 'A general ledger data pull took an analyst 20–40 minutes each month. I built a Fabric pipeline that runs automatically and lets Finance choose a custom date range or pull the full year at year-end.'],
        ['A summer at Tillamook', 'I presented my work to leadership at the end of the summer. The part of the job that surprised me was how much time I spent learning other people’s jobs. I also got to visit the creamery and a few farms. My favorite product is still the extra sharp white cheddar I grew up eating.'],
      ],
    },
  },
  {
    label: 'Oregon Quant',
    organization: 'Oregon Quant Group',
    photos: [
      { file: 'banquet', caption: 'Welcoming guests at the Oregon Quant Group research banquet' },
      { file: 'site-visits', caption: 'Presenting our plans for company visits at the research banquet', position: '50% 57%' },
    ],
    role: 'VP of Partnerships & Technical Analyst',
    dates: 'Oct 2025 – Present',
    summary: [
      'I came to college torn between computer science and finance. Sophomore year, I found a group where I could explore both.',
      'I research trading signals and, after two terms as a member, became VP of Partnerships. I organize firm visits and speaker events and introduce members to people in the industry.',
    ],
    tools: ['Python', 'PyTorch', 'Machine learning'],
    feature: {
      stats: [['$5,000', 'ASUO funding'], ['4', 'Seattle firms'], ['3', 'Internships']],
      stories: [
        ['Does talking about AI move stock prices?', 'For my first solo project, I looked at roughly 28,700 earnings calls to see whether mentions of AI predicted stock returns. I didn’t find a reliable signal. It was an early lesson in how hard it is to predict what a stock will do next.', { label: 'Final presentation', href: research + 'ai-attention.pdf' }],
        ['Following the insiders', 'Two teammates and I studied whether trades by corporate insiders could predict returns. I trained my first neural network and learned to use walk-forward validation and combinatorial purged cross-validation to guard against data leakage. We wrote up our research and presented it to professors and industry professionals at our banquet.', insiderSlides],
        ['Planning a trip to Seattle', 'We pitched ASUO on the value of taking students to meet firms in Seattle and secured $5,000 for the trip. I worked with the university’s alumni and industry engagement team, reached out to firms, and coordinated visits with J.P. Morgan, EY, Russell Investments, and Microsoft.'],
        ['Making introductions', 'Seven months after I first connected with Oregon Community Credit Union, we hosted a joint speaker panel with two other student groups featuring OCCU’s Chief Analytics Officer. I also introduced three members to contacts who helped them land internships.'],
        ['Stepping up', 'I started by helping with tabling, showing up to social events, and taking on more project work. Pitching the club to industry professionals felt intimidating at first. I learned that a lot of leadership comes down to making the first call and following through.'],
      ],
    },
  },
  {
    label: 'Lithia',
    organization: 'Lithia & Driveway',
    photos: [
      { file: 'lithia-team', caption: 'Our four-person Driveway project team outside Lithia' },
      { file: 'lithia-group', caption: 'The Professional Edge Immersion group at Lithia' },
    ],
    role: 'Student Data Analyst · Professional Edge Immersion',
    dates: 'Oct – Nov 2025',
    summary: [
      'For one of my first projects outside class, our team of four got an open-ended assignment. Find an opportunity in Driveway’s sales data.',
      'Midwest shoppers converted at high rates, but Lithia had few dealerships there. We recommended acquiring BMW dealerships in the region. The hard part was fitting eight weeks of analysis into an eight-minute pitch to leadership.',
    ],
    tools: ['Power BI'],
  },
  {
    label: 'Grant Park Pool',
    organization: 'Grant Park Pool',
    role: 'Lifeguard, Swim Instructor & Head Guard',
    dates: 'Summers 2023–2025',
    summary: [
      'I started taking swim lessons at Grant Park Pool when I was four. Twelve years later, I came back for my first job as a lifeguard.',
      'I went on to teach kids ages 3–14 and train lifeguards my own age as a head guard.',
      'I earned my manager’s trust in small ways. I picked up shifts, volunteered for jobs, and spoke up early when my plans changed.',
    ],
  },
];

type Project = {
  label: string;
  title: string;
  repo: string;
  context: string;
  summary: string[];
  tools: string[];
  resources?: { label: string; href: string }[];
  photos?: Photo[];
  images?: { file: string; caption: string; dark?: boolean }[];
  study?: {
    stats: [string, string][];
    chapters: [string, string][];
    sharpe?: [string, number][];
  };
};

export const projects: Project[] = [
  {
    label: 'MLB ABS',
    title: 'MLB ABS Challenge Research',
    repo: 'mlb-abs-challenge-research',
    context: 'Honors Data Storytelling',
    summary: [
      'When is a missed call worth challenging? I picked up the question from Wharton Moneyball and took it to my honors class.',
      'I modeled overturn probability and run value using Statcast data. A borderline pitch on a full count stood out. One call can turn a strikeout into a walk.',
    ],
    tools: ['R', 'baseballr', 'Logistic regression', 'ggplot2'],
    resources: [
      { label: 'Final presentation', href: research + 'abs-slides.pdf' },
      { label: 'Methods & figures', href: research + 'abs-methods.pdf' },
    ],
    images: [
      { file: 'abs-probability.png', caption: 'Estimated overturn probability peaks near the edges of the strike zone.' },
      { file: 'abs-counts.png', caption: 'The same pitch can be worth different amounts in runs depending on the count.' },
    ],
    study: {
      stats: [['2026', 'Statcast season'], ['3–2', 'Highest-value count'], ['0.06+', 'Peak expected runs']],
      chapters: [
        ['How often would the call change?', 'The challenge system was new when I started. I used called pitches from March 26 through May 18, reconstructed the automated ball-strike zone, and compared pitch locations with umpire calls. I trained a logistic regression model to estimate the chance of an overturn. These are simulated outcomes.'],
        ['What’s a challenge worth?', 'I compared how many runs a team could expect to score with the original call and with the call reversed. On 2–2, a reversal can keep a hitter at the plate. On 3–2, it can put them on first. I multiplied the difference in expected runs by the estimated probability of an overturn.'],
        ['Save it for later?', 'I assumed an unused challenge becomes less valuable as the game goes on. In the ninth inning, you might never get another chance to use it. I’d like to test that assumption against actual challenge outcomes and see how catcher framing and individual umpires affect the results.'],
        ['Where it led', 'This started as a class project and helped me land my position with Oregon Baseball.'],
      ],
    },
  },
  {
    label: 'Insider Trading',
    title: 'Insider Trading Signal Model',
    repo: 'insider-trading-signal-model',
    context: 'Oregon Quant Group',
    summary: [
      'Do executives’ stock purchases predict returns? Two teammates and I tested that idea using SEC Form 4 filings and market data for 1,779 stocks.',
      'I built my first neural network in PyTorch. In our 2025 backtest, it beat simply following insiders but trailed SPY on risk-adjusted returns.',
    ],
    tools: ['Python', 'PyTorch', 'pandas', 'scikit-learn', 'SHAP'],
    resources: [insiderSlides],
    images: [
      { file: 'insider-chart.png', dark: true, caption: 'Historical strategy simulations against SPY. The lighter region marks the 2025 holdout.' },
    ],
    study: {
      stats: [['13.5%', '2025 return'], ['68.2%', 'Winning trades'], ['0.68', 'Sharpe ratio']],
      sharpe: [['Follow insiders', -0.55], ['Neural network', 0.68], ['SPY', 0.78]],
      chapters: [
        ['Which purchases might matter?', 'Our reading led us to ask whether a purchase was unusual for that executive, what role they held, and whether several insiders bought around the same time. My teammates explored LightGBM and Markov models. I wanted to see whether a neural network could pick up patterns I’d missed with linear regression.'],
        ['When could we actually trade?', 'If an executive bought shares on Monday and filed on Wednesday, trading on Monday would give us information we didn’t have. We accounted for filing dates, execution timing, and trading costs. I learned how to separate overlapping return windows using walk-forward testing and purged cross-validation.'],
        ['What surprised me', 'In our SHAP analysis, closing price and the relative strength index often mattered more to the models than the details of the insider transactions. I’d like to rerun the comparison without the filing data to see how much it actually added.'],
        ['Would I invest my own money?', 'I’d stick with SPY for now. My network had a profitable year in the simulation, but it took a much more complicated strategy to get there. I’d want to see how it holds up across more than one year of out-of-sample testing.'],
      ],
    },
  },
  {
    label: 'Golf Equipment',
    title: 'Golf Equipment Price Analysis',
    repo: 'golf-equipment-pipeline',
    photos: [{ file: 'range', caption: 'At the driving range after dark' }],
    context: 'Personal project · DSCI 311',
    summary: [
      'I spend my summers playing golf. I wanted to find cheaper clubs and learn Databricks, so I built a pipeline to track eBay prices.',
      'I later used the data in class to predict asking prices. My model used listing titles and cut median absolute percentage error from 36.4% to 18.3% versus the baseline.',
    ],
    tools: ['Databricks', 'PySpark', 'Python', 'scikit-learn', 'eBay API'],
    resources: [{ label: 'View notebook', href: 'https://github.com/BenjaminTell007/golf-equipment-pipeline/blob/main/Notebooks/Golf_eBay_Project.ipynb' }],
    images: [
      { file: 'golf-condition.png', caption: 'Used clubs had lower median asking prices in all four categories. Each box shows the middle half of listings.' },
      { file: 'golf-models.png', caption: 'Ridge regression with title words had the lowest cross-validated error of nine configurations.' },
      { file: 'golf-predictions.png', caption: 'Predicted and actual asking prices for 542 held-out listings. Points on the diagonal are exact predictions.' },
    ],
    study: {
      stats: [['3,473', 'Unique listings'], ['542', 'Test listings'], ['18.3%', 'Median absolute % error']],
      chapters: [
        ['From eBay to a class project', 'I scheduled a Databricks pipeline to collect listings from the eBay API, clean the data, and track prices over time. For DSCI 311, I started with 4,450 observations across 14 searches and kept the latest observation for each listing after cleaning.'],
        ['How much extra does “new” cost?', 'Among 294 new and used club listings with a model year in the title, the estimated premium for new clubs dropped from 44% to 14% when I accounted for model year. Some of what looked like a difference in condition came down to newer designs. These are asking prices, so I can’t tell what buyers actually paid.'],
        ['What’s in a title?', 'I used TF-IDF to turn words and pairs of words in listing titles into features. Ridge regression with those features and structured data beat the tree models I tested. It still missed details golfers care about. A cheap set of irons might be missing half the clubs.'],
        ['When should I buy?', 'I’d like to collect a full year of prices to see whether drivers are cheaper in winter or after a new model comes out. Eventually I want an alert when a listing looks cheap enough to check out.'],
      ],
    },
  },
  {
    label: 'Mallard Management',
    title: 'Mallard Management',
    repo: 'mallard-management',
    photos: [{ file: 'mallard', caption: 'Mallard Management retirement dashboard with demo data' }],
    resources: [{ label: 'Watch demo', href: 'https://2026.quackhacks.org/projects/mallard-management' }],
    context: 'QuackHacks 2026 · 24 hours',
    summary: [
      'Three teammates from Oregon Quant Group and I built an investing demo that could tell someone to wait. It checked debt and emergency savings before suggesting a portfolio and showed the math behind its answer.',
      'I designed the interface and built the frontend. We used AI to guide the conversation and fixed rules to calculate recommendations. All trades were simulated.',
    ],
    tools: ['React', 'FastAPI', 'Python', 'Gemini', 'Alpaca'],
  },
  {
    label: 'Headway',
    title: 'Headway',
    photos: [
      { file: 'headway', caption: 'Mapping shipping routes and traffic through major straits' },
      { file: 'headway-stage', caption: 'Our team presenting Headway at Monad Blitz', position: '50% 82%' },
    ],
    repo: 'headwind',
    resources: [{ label: 'Team demo', href: 'https://www.youtube.com/watch?v=rI180NX12M8' }],
    context: 'Monad Blitz 2026',
    summary: [
      'What happens to global trade when traffic slows through a major canal? At Monad Blitz, our team built a prototype that brings together trade records, live ship positions, and traffic data for 28 straits and canals.',
      'We explored prediction markets on Monad as a way for users to make forecasts that could be checked against published shipping data.',
    ],
    tools: ['Python', 'FastAPI', 'Monad'],
  },
];

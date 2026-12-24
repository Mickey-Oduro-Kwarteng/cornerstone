// The two practices, their services, and the stage of a building's life each belongs to.
// Add, remove or reword services here: menus, pages, footer and the hero all follow.

export const stages = [
  { id: 'appraise', name: 'Appraise', head: 'Find out if it is worth building', line: 'An empty plot and a question: is this worth building?' },
  { id: 'plan', name: 'Plan', head: 'Fix the plan before anyone digs', line: 'Scope, budget, programme and contracts are fixed before anyone digs.' },
  { id: 'build', name: 'Build', head: 'Keep the site on course', line: 'Work is on site. Coordination and honest reporting keep it on course.' },
  { id: 'handover', name: 'Hand over', head: 'Open with everything working', line: 'Systems are tested and the records pass to the people who will run the place.' },
  { id: 'operate', name: 'Operate', head: 'Run it well, every day', line: 'The longest stage. Maintenance, contractors and performance need managing daily.' },
  { id: 'renew', name: 'Renew', head: 'Spend where it matters most', line: 'The building ages. Survey it, plan the spending and improve what is worth keeping.' },
]

export const practices = [
  {
    id: 'project-management',
    name: 'Project management',
    stage: 'build',
    summary: 'We act for the client from the first appraisal to handover, keeping scope, time, cost and quality under control.',
    intro: 'A project involves dozens of organisations, each looking after its own part. Our job is to look after yours. We plan the work, run the process and tell you early when something needs a decision.',
    services: [
      {
        slug: 'consultancy-and-advisory', stage: 'appraise',
        title: 'Project management consultancy and advisory',
        short: 'Senior advice on how to set up, govern and run a project.',
        intro: 'Most project trouble starts with unclear roles and slow decisions. We help you settle who decides what, how the project will be run and where your own team needs support.',
        covers: ['Project governance and decision-making structure', 'Roles, responsibilities and reporting lines', 'Project execution plans', 'Independent review of projects already under way', 'Support and coaching for in-house teams'],
        outputs: ['Project execution plan', 'Responsibility matrix', 'Review report with ranked actions'],
      },
      {
        slug: 'appraisal-and-feasibility', stage: 'appraise',
        title: 'Project appraisal, feasibility and development planning',
        short: 'Find out whether a project should go ahead, and in what form.',
        intro: 'Before money is committed, we test the idea: what is needed, what the site allows, what it will cost to build and run, and which option serves you best.',
        covers: ['Needs assessment and project brief', 'Site and technical constraints', 'Options appraisal', 'Capital and running cost estimates', 'Development phasing'],
        outputs: ['Feasibility report', 'Options comparison', 'Outline development plan'],
      },
      {
        slug: 'planning-and-controls', stage: 'plan',
        title: 'Project planning, programming and controls',
        short: 'A realistic programme, and the controls that keep it honest.',
        intro: 'A programme is only useful if people believe it and update it. We build one with the team that will deliver it, then set up the controls that show slippage while there is still time to act.',
        covers: ['Work breakdown structure', 'Master and detailed programmes', 'Critical path analysis', 'Baselines and change control', 'Recovery planning when dates slip'],
        outputs: ['Baseline programme', 'Change control procedure', 'Look-ahead schedules'],
      },
      {
        slug: 'procurement-management', stage: 'plan',
        title: 'Project procurement management and advisory',
        short: 'Choose the right route, the right contract and the right firms.',
        intro: 'How you buy a project shapes how it goes. We advise on procurement route and contract form, then manage tendering so that bids are comparable and the award can be defended.',
        covers: ['Procurement strategy and packaging', 'Prequalification of bidders', 'Tender documents and process', 'Bid evaluation', 'Contract award and mobilisation'],
        outputs: ['Procurement strategy', 'Tender evaluation report', 'Contract award recommendation'],
      },
      {
        slug: 'cost-risk-and-quality', stage: 'plan',
        title: 'Cost, risk and quality management advisory',
        short: 'Know what it will cost, what could go wrong and what good looks like.',
        intro: 'Cost, risk and quality pull on each other, so we manage them together. A saving that adds risk or lowers quality is shown for what it is before you agree to it.',
        covers: ['Cost planning and budget control', 'Value reviews', 'Risk identification and mitigation', 'Contingency management', 'Quality standards, inspection and audit plans'],
        outputs: ['Cost plan and cost reports', 'Live risk register', 'Quality management plan'],
      },
      {
        slug: 'coordination-and-implementation', stage: 'build',
        title: 'Project coordination and implementation management',
        short: 'One point of control for everyone working on the project.',
        intro: 'We run the day-to-day process between client, designers, contractors and authorities, so that information arrives on time and problems are settled by the people able to settle them.',
        covers: ['Design and construction coordination', 'Progress and technical meetings', 'Information and approval tracking', 'Interface management between contractors', 'Stakeholder and authority liaison'],
        outputs: ['Action and decision logs', 'Information release schedule', 'Coordinated site plan'],
      },
      {
        slug: 'monitoring-and-reporting', stage: 'build',
        title: 'Project monitoring, performance and reporting',
        short: 'Independent reporting on progress, spend and performance.',
        intro: 'Owners and funders need to know where a project really stands. We check progress on site, compare it with the plan and report it plainly, including the parts nobody enjoys reading.',
        covers: ['Site progress inspections', 'Programme and cost performance', 'Contractor and consultant performance', 'Payment and milestone verification', 'Reports for boards and funders'],
        outputs: ['Monthly progress report', 'Performance dashboard', 'Early warning notices'],
      },
      {
        slug: 'technical-advisory', stage: 'build',
        title: 'Technical advisory and coordination of specialist inputs',
        short: 'The right specialists, briefed properly and working together.',
        intro: 'Projects need engineers, surveyors, environmental advisers and others at different moments. We define what each one is for, bring them in on time and make sure their advice fits together.',
        covers: ['Specialist scopes and appointments', 'Technical reviews', 'Coordination between disciplines', 'Resolution of technical queries', 'Compliance checks'],
        outputs: ['Specialist appointment schedule', 'Technical review comments', 'Query and resolution log'],
      },
      {
        slug: 'completion-and-handover', stage: 'handover',
        title: 'Project completion, commissioning and handover management',
        short: 'A building that works on day one, with the records to prove it.',
        intro: 'The last few weeks decide how the first few years go. We plan completion early, witness the testing, chase the defects and make sure the operating team receives what it needs.',
        covers: ['Completion and commissioning programme', 'Testing and witnessing', 'Snagging and defect close-out', 'Operation and maintenance manuals', 'User training and phased occupation'],
        outputs: ['Commissioning plan and records', 'Defects register', 'Complete handover file'],
      },
    ],
  },
  {
    id: 'facility-management',
    name: 'Facility management',
    stage: 'operate',
    summary: 'We help owners and occupiers run, maintain and improve their buildings over the whole of their working life.',
    intro: 'A building spends a few years being delivered and decades being used. We help you understand what you own, look after it in the right order and get proper value from the people who maintain it.',
    services: [
      {
        slug: 'consultancy-and-advisory', stage: 'operate',
        title: 'Facility management consultancy and advisory',
        short: 'Decide how your facilities should be run, and by whom.',
        intro: 'In-house, outsourced or a mix of both: we help you choose a facility management model that fits your buildings, budget and people, then put it in place.',
        covers: ['Review of current arrangements', 'Operating model and organisation design', 'Policies, standards and service levels', 'Budgeting for operation and maintenance', 'Mobilisation and transition planning'],
        outputs: ['Facility management strategy', 'Service level standards', 'Implementation plan'],
      },
      {
        slug: 'assessments-and-condition', stage: 'renew',
        title: 'Facility assessments and condition evaluations',
        short: 'A clear picture of the state your buildings are in.',
        intro: 'We inspect the structure, fabric and services, grade what we find and put it in order of urgency, so that spending goes where it matters most.',
        covers: ['Building fabric and structure surveys', 'Mechanical, electrical and plumbing condition', 'Safety and compliance observations', 'Condition grading and photographs', 'Repair cost estimates'],
        outputs: ['Condition survey report', 'Prioritised repair schedule', 'Budget forecast'],
      },
      {
        slug: 'asset-and-information-systems', stage: 'handover',
        title: 'Asset management and information systems',
        short: 'Know what you own, where it is and when it was last serviced.',
        intro: 'You cannot maintain what is not recorded. We build the asset register, set the data standards and help you choose and set up a system your team will really use.',
        covers: ['Asset tagging and verification', 'Asset register structure and data standards', 'Maintenance system selection', 'Data migration and setup', 'Staff training'],
        outputs: ['Verified asset register', 'System requirements', 'Data and user guide'],
      },
      {
        slug: 'maintenance-planning', stage: 'operate',
        title: 'Maintenance management and planning',
        short: 'Move from fixing breakdowns to preventing them.',
        intro: 'We set out what needs servicing, how often and by whom, then balance planned work against reactive work so that breakdowns and emergency costs come down.',
        covers: ['Planned preventive maintenance schedules', 'Asset criticality ranking', 'Reactive maintenance workflow', 'Spare parts and stores planning', 'Statutory inspection calendar'],
        outputs: ['Annual maintenance plan', 'Task schedules by asset', 'Maintenance budget'],
      },
      {
        slug: 'operations-and-coordination', stage: 'operate',
        title: 'Facility operations and service coordination',
        short: 'Cleaning, security, utilities and the rest, working as one service.',
        intro: 'Occupants judge a building by the everyday things. We organise the separate services behind them so that requests are answered, responsibilities are clear and nothing falls between two contractors.',
        covers: ['Hard and soft service coordination', 'Help desk and request handling', 'Operating procedures', 'Health, safety and emergency arrangements', 'Utilities and space management'],
        outputs: ['Operations manual', 'Service coordination plan', 'Emergency response procedures'],
      },
      {
        slug: 'maintenance-procurement', stage: 'operate',
        title: 'Maintenance procurement and contractor management',
        short: 'Hire maintenance contractors well and hold them to their contract.',
        intro: 'We write scopes that can be priced and measured, run the tender and then manage performance, so that what you pay for is what gets done.',
        covers: ['Scopes of work and specifications', 'Tendering and evaluation', 'Performance-based contracts', 'Contractor supervision', 'Invoice and work verification'],
        outputs: ['Maintenance contract documents', 'Tender evaluation report', 'Contractor scorecards'],
      },
      {
        slug: 'renovation-and-refurbishment', stage: 'renew',
        title: 'Building renovation, refurbishment and improvement management',
        short: 'Upgrade a building, often while people are still using it.',
        intro: 'Work in an existing building brings surprises and disruption. We survey first, phase the work around the people inside and manage it through to completion.',
        covers: ['Scope definition and surveys', 'Phasing around occupants', 'Design and contractor management', 'Cost and quality control', 'Energy and accessibility improvements'],
        outputs: ['Refurbishment brief', 'Phasing and decant plan', 'Completion records'],
      },
      {
        slug: 'performance-monitoring', stage: 'operate',
        title: 'Facility performance monitoring and reporting',
        short: 'Measure how the building and its contractors are doing.',
        intro: 'We agree a short list of measures that matter, collect them the same way each month and report what they mean and what to do about them.',
        covers: ['Performance indicators and targets', 'Energy and water use tracking', 'Service and response time measurement', 'Occupant feedback', 'Benchmarking between sites'],
        outputs: ['Indicator framework', 'Monthly performance report', 'Improvement actions'],
      },
      {
        slug: 'lifecycle-planning', stage: 'renew',
        title: 'Asset lifecycle planning and management',
        short: 'See the big replacement costs coming years ahead.',
        intro: 'Roofs, lifts and chillers all wear out. We estimate when, what replacement will cost and whether to repair, replace or retire, so that no large bill arrives as a surprise.',
        covers: ['Remaining life assessment', 'Whole-life cost analysis', 'Repair or replace decisions', 'Long-term capital plans', 'Disposal and renewal planning'],
        outputs: ['Lifecycle cost model', 'Long-term replacement plan', 'Reserve fund forecast'],
      },
      {
        slug: 'technical-advisory', stage: 'operate',
        title: 'Technical advisory on facility-related matters',
        short: 'A straight answer when something in the building is wrong.',
        intro: 'Recurring leaks, failing plant, high energy bills, a disputed repair: we look into the cause, bring in a specialist if one is needed and recommend what to do.',
        covers: ['Fault and failure investigation', 'Plant and system performance reviews', 'Review of contractor proposals', 'Compliance and safety advice', 'Specialist inspections'],
        outputs: ['Technical findings report', 'Costed recommendations', 'Specification for remedial work'],
      },
    ],
  },
]

export const allServices = practices.flatMap((p) =>
  p.services.map((s) => ({ ...s, practice: p.id, practiceName: p.name, path: `/services/${p.id}/${s.slug}` })),
)
export const findService = (practice, slug) => allServices.find((s) => s.practice === practice && s.slug === slug)
export const servicesAt = (stage) => allServices.filter((s) => s.stage === stage)
export const stageIndex = (id) => stages.findIndex((s) => s.id === id)

// Everyday problems, each pointing at the service that deals with it.
export const situations = [
  ['We have land and an idea, but no idea of the cost', 'project-management', 'appraisal-and-feasibility'],
  ['Bids came in and we cannot compare them', 'project-management', 'procurement-management'],
  ['The project is late and nobody agrees why', 'project-management', 'monitoring-and-reporting'],
  ['The contractor is leaving and we have no manuals', 'project-management', 'completion-and-handover'],
  ['We are not sure who should run the building', 'facility-management', 'consultancy-and-advisory'],
  ['Equipment keeps failing without warning', 'facility-management', 'maintenance-planning'],
  ['We pay for maintenance but cannot see results', 'facility-management', 'maintenance-procurement'],
  ['Our buildings are ageing and the budget is fixed', 'facility-management', 'lifecycle-planning'],
]

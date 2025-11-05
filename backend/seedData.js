const mongoose = require('mongoose');
const Topic = require('./models/Topic');
const Question = require('./models/Question');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/plumbing-study-app';

// Sample topics with Canadian plumbing content
const topics = [
  {
    title: 'National Plumbing Code of Canada (NPC)',
    description: 'Learn about the National Plumbing Code, its structure, and how it applies across Canadian provinces.',
    category: 'codes',
    content: `The National Plumbing Code of Canada (NPC) is a model code that provides minimum provisions for plumbing systems in buildings. It is developed by the National Research Council of Canada.

Key aspects of the NPC:
- Sets minimum requirements for plumbing systems
- Covers design, construction, and installation of plumbing systems
- Addresses health and safety concerns
- Provides standards for materials and equipment
- Updated periodically to reflect new technologies and practices

The NPC is adopted by most Canadian provinces and territories, though some jurisdictions may have amendments or supplementary requirements. Always check your local building authority for specific requirements in your area.

Understanding the NPC is fundamental for anyone working in the Canadian plumbing industry, as it forms the basis for safe and compliant plumbing installations.`,
    canadianStandard: 'NPC 2020',
    province: 'All Provinces',
    order: 1,
  },
  {
    title: 'Drainage, Waste, and Vent (DWV) Systems',
    description: 'Understanding the principles of DWV systems including proper sizing, slope, and venting requirements.',
    category: 'drainage',
    content: `Drainage, Waste, and Vent (DWV) systems are critical components of any plumbing installation. These systems remove wastewater and sewage from buildings while preventing sewer gases from entering occupied spaces.

Key Components:
1. Drainage Pipes: Carry wastewater away from fixtures
2. Waste Pipes: Transport solid and liquid waste to the building drain
3. Vent Pipes: Allow air circulation to maintain proper pressure and prevent trap siphonage

Important Principles:
- All fixtures must be properly trapped
- Drains must have adequate slope (typically 1/4" per foot for horizontal runs)
- Proper venting prevents vacuum conditions and sewer gas entry
- Size calculations based on fixture units
- Materials must comply with NPC requirements

Venting Methods:
- Individual vents for each fixture
- Common vents serving multiple fixtures
- Stack vents
- Circuit vents
- Island fixture venting

Understanding DWV systems is essential for designing and installing plumbing that works efficiently and meets code requirements.`,
    canadianStandard: 'NPC 2020 - Part 7',
    province: 'All Provinces',
    order: 2,
  },
  {
    title: 'Water Supply Systems',
    description: 'Learn about potable water distribution, pressure requirements, and pipe sizing for residential and commercial buildings.',
    category: 'water-supply',
    content: `Water supply systems deliver potable water to plumbing fixtures throughout a building. Proper design ensures adequate pressure and flow while preventing contamination.

System Components:
1. Service line from municipal water main or well
2. Water meter and main shutoff valve
3. Distribution piping (hot and cold)
4. Pressure regulation devices
5. Backflow prevention devices

Design Considerations:
- Minimum and maximum pressure requirements
- Pipe sizing based on fixture units and flow rates
- Water hammer prevention
- Thermal expansion accommodation
- Cross-connection control
- Separation from drainage systems

Materials:
- Copper (Type K, L, or M)
- PEX (Cross-linked polyethylene)
- CPVC (Chlorinated polyvinyl chloride)
- Galvanized steel (older installations)

Canadian-Specific Requirements:
- Backflow prevention mandatory in many applications
- Temperature/pressure relief valves on water heaters
- Maximum hot water temperature limits (49°C at fixtures accessible to public)
- Minimum pipe separation distances from drainage pipes

Water quality, pressure, and safe delivery are paramount in water supply system design and installation.`,
    canadianStandard: 'NPC 2020 - Part 7',
    province: 'All Provinces',
    order: 3,
  },
  {
    title: 'Fixture Installation and Requirements',
    description: 'Proper installation techniques for toilets, sinks, tubs, and other plumbing fixtures.',
    category: 'fixtures',
    content: `Proper fixture installation ensures functionality, prevents leaks, and meets code requirements. Each fixture type has specific installation requirements.

Common Fixtures:
1. Water Closets (Toilets)
   - Proper flange height and securing
   - Wax ring or gasket sealing
   - Supply line connection
   - Minimum clearances

2. Lavatories (Sinks)
   - Proper mounting height
   - P-trap installation
   - Supply line connections
   - Overflow provisions

3. Bathtubs and Showers
   - Proper drain alignment
   - Access to trap
   - Waterproofing requirements
   - Anti-scald valve installation

4. Kitchen Sinks
   - Strainer installation
   - Garbage disposal accommodation
   - Dishwasher connection points

Canadian Requirements:
- Water-efficient fixtures (WaterSense labeled preferred)
- Maximum flush volumes for toilets
- Flow rate limitations for showerheads and faucets
- Accessibility requirements (barrier-free design where applicable)
- Anti-scald protection for tubs and showers

Installation Best Practices:
- Follow manufacturer instructions
- Use appropriate sealants and compounds
- Ensure proper alignment and support
- Test for leaks before closing walls
- Document installation for future reference`,
    canadianStandard: 'NPC 2020 - Part 7',
    province: 'All Provinces',
    order: 4,
  },
  {
    title: 'Gas Fitting and Safety',
    description: 'Essential knowledge for working with natural gas and propane systems, including safety protocols.',
    category: 'gas-fitting',
    content: `Gas fitting involves the installation and maintenance of natural gas and propane systems. This work requires specialized certification and strict adherence to safety protocols.

Gas System Components:
1. Gas meter and main shutoff
2. Distribution piping (black iron, CSST, or copper)
3. Individual appliance shutoffs
4. Pressure regulators
5. Gas appliances and connections

Safety Principles:
- Always use proper leak detection methods (soap solution, gas detector)
- Never use open flame for leak detection
- Ensure proper ventilation for gas appliances
- Install carbon monoxide detectors
- Follow manufacturer specifications for appliances

Canadian Gas Code (CSA B149):
- Governs gas piping installation and appliances
- Specifies pipe sizing calculations
- Defines clearance requirements
- Mandates pressure testing procedures
- Requires certified gas fitters

Common Applications:
- Furnaces and boilers
- Water heaters
- Ranges and cooktops
- Fireplaces
- Barbecues and outdoor appliances

Certification Requirements:
- Gas fitter certification required in all Canadian provinces
- Different classes of certification (A, B, C depending on province)
- Ongoing education and renewal requirements

Gas fitting is one of the most safety-critical aspects of plumbing work. Never attempt gas work without proper training and certification.`,
    canadianStandard: 'CSA B149.1 Natural Gas and Propane Installation Code',
    province: 'All Provinces',
    order: 5,
  },
  {
    title: 'Plumbing Safety and Best Practices',
    description: 'Essential safety protocols, personal protective equipment, and industry best practices.',
    category: 'safety',
    content: `Safety is paramount in plumbing work. Understanding and following safety protocols protects you and building occupants.

Personal Protective Equipment (PPE):
- Safety glasses or goggles
- Work gloves (cut-resistant when appropriate)
- Steel-toed boots
- Hard hat on construction sites
- Respirator when working with hazardous materials
- Hearing protection for loud tools

Common Hazards:
1. Physical Hazards
   - Slips, trips, and falls
   - Back injuries from lifting
   - Cut and puncture wounds
   - Burns from hot pipes or torches

2. Chemical Hazards
   - Solvents and adhesives
   - Drain cleaners
   - Flux and soldering materials

3. Biological Hazards
   - Sewage and wastewater exposure
   - Mold and bacteria
   - Contaminated water

4. Electrical Hazards
   - Wet conditions with electrical equipment
   - Underground utility strikes

Safety Best Practices:
- Always call before you dig (locate underground utilities)
- Use proper lifting techniques
- Maintain clean and organized work areas
- Use appropriate tools in good condition
- Follow lockout/tagout procedures
- Ensure adequate ventilation
- Never work alone in confined spaces
- Keep first aid kit accessible

Canadian Occupational Health and Safety:
- Provincial OH&S regulations apply
- WHMIS training required
- Fall protection on elevated work
- Confined space entry procedures
- Incident reporting requirements

Emergency Procedures:
- Know location of shutoff valves
- Understand building emergency procedures
- Keep emergency contact numbers accessible
- Report safety concerns immediately`,
    canadianStandard: 'Provincial OH&S Regulations, CSA Standards',
    province: 'All Provinces',
    order: 6,
  },
];

// Sample questions for each topic
const questions = [
  // NPC Questions
  {
    topicIndex: 0,
    question: 'What is the primary purpose of the National Plumbing Code of Canada?',
    options: [
      'To set maximum requirements for plumbing systems',
      'To provide minimum provisions for plumbing systems in buildings',
      'To replace all provincial plumbing codes',
      'To regulate plumber licensing requirements',
    ],
    correctAnswer: 1,
    explanation: 'The NPC provides minimum provisions for plumbing systems, ensuring baseline health and safety standards. Provinces may adopt additional requirements beyond these minimums.',
    difficulty: 'easy',
    codeReference: 'NPC 2020 - Division A',
  },
  {
    topicIndex: 0,
    question: 'Who develops and maintains the National Plumbing Code of Canada?',
    options: [
      'Canadian Standards Association (CSA)',
      'Provincial building authorities',
      'National Research Council of Canada',
      'Canadian Plumbing Association',
    ],
    correctAnswer: 2,
    explanation: 'The National Research Council of Canada develops and maintains the NPC, updating it periodically to reflect new technologies and practices.',
    difficulty: 'medium',
    codeReference: 'NPC 2020',
  },
  // DWV Questions
  {
    topicIndex: 1,
    question: 'What is the typical minimum slope required for horizontal drainage pipes?',
    options: [
      '1/8 inch per foot',
      '1/4 inch per foot',
      '1/2 inch per foot',
      '1 inch per foot',
    ],
    correctAnswer: 1,
    explanation: 'The standard minimum slope for horizontal drainage pipes is 1/4 inch per foot. This ensures proper drainage and prevents standing water in the pipes.',
    difficulty: 'easy',
    codeReference: 'NPC 2020 - Clause 7.3.3.3',
  },
  {
    topicIndex: 1,
    question: 'What is the primary purpose of a trap in a plumbing fixture?',
    options: [
      'To catch debris and prevent clogs',
      'To prevent sewer gases from entering the building',
      'To slow down water flow',
      'To make repairs easier',
    ],
    correctAnswer: 1,
    explanation: 'Traps hold water that creates a seal preventing sewer gases from entering the building. While they may also catch some debris, their primary purpose is gas prevention.',
    difficulty: 'medium',
    codeReference: 'NPC 2020 - Clause 7.5.1.1',
  },
  {
    topicIndex: 1,
    question: 'Why is proper venting essential in a DWV system?',
    options: [
      'To increase water pressure',
      'To maintain atmospheric pressure and prevent trap siphonage',
      'To heat the pipes in winter',
      'To reduce water consumption',
    ],
    correctAnswer: 1,
    explanation: 'Proper venting maintains atmospheric pressure in the drainage system, preventing trap siphonage and allowing proper drainage. It also prevents sewer gases from being forced into the building.',
    difficulty: 'medium',
    codeReference: 'NPC 2020 - Clause 7.6.1.1',
  },
  // Water Supply Questions
  {
    topicIndex: 2,
    question: 'What is the maximum temperature for hot water supplied to public-accessible fixtures in Canada?',
    options: [
      '43°C',
      '49°C',
      '55°C',
      '60°C',
    ],
    correctAnswer: 1,
    explanation: 'The maximum temperature for hot water at fixtures accessible to the public is 49°C to prevent scalding. Private residential fixtures may have different requirements.',
    difficulty: 'hard',
    codeReference: 'NPC 2020 - Clause 7.4.5.1',
  },
  {
    topicIndex: 2,
    question: 'What type of device prevents water from flowing back into the potable water supply?',
    options: [
      'Pressure regulator',
      'Backflow preventer',
      'Expansion tank',
      'Water hammer arrestor',
    ],
    correctAnswer: 1,
    explanation: 'Backflow preventers (also called backflow prevention devices) prevent contaminated water from flowing back into the potable water supply system.',
    difficulty: 'easy',
    codeReference: 'NPC 2020 - Clause 7.4.11.1',
  },
  {
    topicIndex: 2,
    question: 'Which of the following is NOT an acceptable material for potable water distribution piping in Canada?',
    options: [
      'Copper Type L',
      'PEX',
      'Lead pipe',
      'CPVC',
    ],
    correctAnswer: 2,
    explanation: 'Lead pipe is not acceptable for potable water systems due to health concerns. Copper, PEX, and CPVC are all approved materials when properly installed.',
    difficulty: 'easy',
    codeReference: 'NPC 2020 - Clause 7.4.2.1',
  },
  // Fixtures Questions
  {
    topicIndex: 3,
    question: 'What is the purpose of a P-trap under a lavatory?',
    options: [
      'To increase water pressure',
      'To prevent sewer gases from entering the room',
      'To filter the water',
      'To reduce noise',
    ],
    correctAnswer: 1,
    explanation: 'A P-trap holds water that creates a seal, preventing sewer gases from entering the building through the drain.',
    difficulty: 'easy',
    codeReference: 'NPC 2020 - Clause 7.5.1.1',
  },
  {
    topicIndex: 3,
    question: 'What device is required for bathtubs and showers to prevent scalding?',
    options: [
      'Pressure balancing valve',
      'Backflow preventer',
      'Vacuum breaker',
      'Check valve',
    ],
    correctAnswer: 0,
    explanation: 'Pressure balancing valves (or thermostatic mixing valves) are required to prevent sudden temperature changes that could cause scalding.',
    difficulty: 'medium',
    codeReference: 'NPC 2020 - Clause 7.4.5.1',
  },
  // Gas Fitting Questions
  {
    topicIndex: 4,
    question: 'Which Canadian standard governs natural gas and propane installation?',
    options: [
      'NPC 2020',
      'CSA B149',
      'CSA B125',
      'NBC 2020',
    ],
    correctAnswer: 1,
    explanation: 'CSA B149 (specifically B149.1 for natural gas and B149.2 for propane) is the Canadian standard governing gas installation.',
    difficulty: 'medium',
    codeReference: 'CSA B149.1',
  },
  {
    topicIndex: 4,
    question: 'What is the safest method to check for gas leaks?',
    options: [
      'Using an open flame',
      'Using a soap solution or electronic gas detector',
      'Smelling for gas',
      'Listening for hissing sounds',
    ],
    correctAnswer: 1,
    explanation: 'Soap solution or electronic gas detectors are the safe methods for leak detection. Never use an open flame as it could cause an explosion.',
    difficulty: 'easy',
    codeReference: 'CSA B149.1',
  },
  {
    topicIndex: 4,
    question: 'In Canada, who is legally allowed to perform gas fitting work?',
    options: [
      'Any licensed plumber',
      'Only certified gas fitters',
      'Any tradesperson with insurance',
      'Homeowners on their own property without restrictions',
    ],
    correctAnswer: 1,
    explanation: 'Only certified gas fitters are legally allowed to perform gas fitting work in Canada. Certification requirements vary by province but are mandatory everywhere.',
    difficulty: 'easy',
    codeReference: 'Provincial Gas Fitter Certification Requirements',
  },
  // Safety Questions
  {
    topicIndex: 5,
    question: 'What does WHMIS stand for in the Canadian workplace?',
    options: [
      'Workplace Hazard Management and Information System',
      'Workplace Hazardous Materials Information System',
      'Workers Health Management Information Service',
      'Workplace Health and Material Inspection Standards',
    ],
    correctAnswer: 1,
    explanation: 'WHMIS stands for Workplace Hazardous Materials Information System. It is Canada\'s national hazard communication standard.',
    difficulty: 'medium',
    codeReference: 'Federal WHMIS Regulations',
  },
  {
    topicIndex: 5,
    question: 'Before excavating, what service should you contact to locate underground utilities?',
    options: [
      'Local plumbing supply store',
      'Provincial one-call utility locate service',
      'Municipal building department',
      'Local police department',
    ],
    correctAnswer: 1,
    explanation: 'Always contact your provincial one-call utility locate service (e.g., Ontario One Call, BC One Call) before digging to prevent striking underground utilities.',
    difficulty: 'easy',
    codeReference: 'Provincial OH&S Regulations',
  },
  {
    topicIndex: 5,
    question: 'What is the most important personal protective equipment when working with sewage?',
    options: [
      'Steel-toed boots only',
      'Hard hat only',
      'Gloves, eye protection, and appropriate clothing',
      'Hearing protection',
    ],
    correctAnswer: 2,
    explanation: 'When working with sewage, gloves, eye protection, and appropriate protective clothing are essential to prevent exposure to biological hazards.',
    difficulty: 'easy',
    codeReference: 'Provincial OH&S Regulations',
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await Topic.deleteMany({});
    await Question.deleteMany({});
    console.log('Cleared existing data');

    // Insert topics
    const insertedTopics = await Topic.insertMany(topics);
    console.log(`Inserted ${insertedTopics.length} topics`);

    // Insert questions with proper topic references
    const questionsWithTopicIds = questions.map(q => {
      const { topicIndex, ...questionData } = q;
      return {
        ...questionData,
        topicId: insertedTopics[topicIndex]._id,
      };
    });

    const insertedQuestions = await Question.insertMany(questionsWithTopicIds);
    console.log(`Inserted ${insertedQuestions.length} questions`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

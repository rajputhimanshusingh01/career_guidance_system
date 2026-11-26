/* =====================================
   1. PAGE NAVIGATION
===================================== */

const pageIds = ["home","guidance","assessment","results"];

let reportReady = false;

function showPage(id){

 pageIds.forEach(page=>{
  document.getElementById(page).hidden = page !== id;
 });

 document.getElementById("navMatches").hidden = !(reportReady && id !== "results");

 window.scrollTo({top:0,behavior:"smooth"});
}

function showGuidance(){
 showPage("guidance");
}

function showResults(){
 showPage("results");
}


/* =====================================
   2. FIELD EXPLORER (COURSES BY FIELD)
===================================== */

const fieldData = {

 tech:{
  icon:"💻",
  name:"Technology & AI",
  intro:"Build software, work with data and explore how intelligent systems learn. Start small with free courses before choosing a degree.",
  courses:[
   {title:"Introduction to Python programming",where:"freeCodeCamp, NPTEL, Coursera",time:"4–6 weeks",learn:"Variables, loops, functions and writing your first small programs."},
   {title:"Web development basics (HTML, CSS, JavaScript)",where:"freeCodeCamp, The Odin Project",time:"2–3 months",learn:"Build and publish simple websites and understand how the web works."},
   {title:"AI and machine learning fundamentals",where:"Coursera, edX, NPTEL",time:"6–8 weeks",learn:"How machines learn from data, explained with simple hands-on examples."}
  ],
  degrees:[
   {title:"B.Tech / B.E. in Computer Science or IT",where:"After Class 12 (entrance exams vary)",time:"4 years",learn:"Programming, data structures, systems, databases and software engineering."},
   {title:"BCA, then MCA",where:"After Class 12",time:"3 + 2 years",learn:"Application development and computing foundations, with a route to advanced study."},
   {title:"B.Sc in Computer Science or Data Science",where:"After Class 12 (Maths preferred)",time:"3 years",learn:"Computing theory, statistics and practical data skills."}
  ],
  skills:[
   ["Logical thinking","Breaking big problems into small, testable steps."],
   ["Programming","Writing clear code in at least one language."],
   ["Maths basics","Algebra, logic and basic statistics."],
   ["Problem solving","Debugging and finding practical fixes."],
   ["Learning new tools","Technology changes fast, so curiosity matters."],
   ["Teamwork","Most software is built together."]
  ],
  roles:["Software Developer","AI Specialist","Cybersecurity Analyst","Data Engineer","Web Developer"]
 },

 design:{
  icon:"🎨",
  name:"Design & Creativity",
  intro:"Turn ideas into visuals, interfaces and stories. A small portfolio of projects often matters as much as a certificate.",
  courses:[
   {title:"Graphic design fundamentals",where:"Canva Design School, Coursera",time:"3–4 weeks",learn:"Layout, colour, typography and how to communicate visually."},
   {title:"UI/UX design basics",where:"Coursera, Interaction Design Foundation",time:"6–8 weeks",learn:"User research, wireframes and prototypes for apps and websites."},
   {title:"Digital illustration or animation basics",where:"Skillshare, YouTube tutorials",time:"4–6 weeks",learn:"Drawing digitally, character basics and simple motion."}
  ],
  degrees:[
   {title:"B.Des (Bachelor of Design)",where:"After Class 12 (design entrance exams such as UCEED or NID DAT)",time:"4 years",learn:"Design thinking, visual communication, user experience and studio projects."},
   {title:"BFA (Bachelor of Fine Arts)",where:"After Class 12",time:"3–4 years",learn:"Drawing, painting, sculpture or applied arts, depending on specialisation."},
   {title:"B.Sc or Diploma in Animation & Multimedia",where:"After Class 12",time:"2–3 years",learn:"2D/3D animation, video editing and game or film pipelines."}
  ],
  skills:[
   ["Creativity","Coming up with original ideas and options."],
   ["Visual thinking","Seeing balance, colour and structure."],
   ["Design tools","Figma, Canva, Adobe tools or Blender."],
   ["Communication","Explaining why a design works."],
   ["Attention to detail","Spacing, alignment and consistency."],
   ["Storytelling","Giving visuals a clear message."]
  ],
  roles:["Graphic Designer","UX Designer","Animator","Illustrator","Art Director"]
 },

 science:{
  icon:"🔬",
  name:"Science & Research",
  intro:"Ask questions, test ideas and work with evidence. Strong basics in maths and statistics open many doors here.",
  courses:[
   {title:"Scientific method and research basics",where:"Khan Academy, Coursera",time:"3–4 weeks",learn:"How to form a question, design a test and read results."},
   {title:"Statistics and data analysis for beginners",where:"Khan Academy, NPTEL",time:"4–6 weeks",learn:"Averages, spread, probability and drawing conclusions from data."},
   {title:"Data analysis with spreadsheets or Python",where:"Coursera, freeCodeCamp",time:"6–8 weeks",learn:"Cleaning data, making charts and finding patterns."}
  ],
  degrees:[
   {title:"B.Sc in Physics, Chemistry, Biology or Mathematics",where:"After Class 12 (relevant science stream)",time:"3 years",learn:"Core subject knowledge with lab or analytical work."},
   {title:"Integrated BS–MS research programmes (for example at IISERs)",where:"After Class 12 (entrance exams vary)",time:"5 years",learn:"Research-focused science education with early lab experience."},
   {title:"B.Sc in Statistics or Data Science",where:"After Class 12 (Maths preferred)",time:"3 years",learn:"Statistics, programming and data modelling."}
  ],
  skills:[
   ["Curiosity","Wanting to know why and how things work."],
   ["Analysis","Reading data and spotting patterns."],
   ["Maths and statistics","The language of most scientific work."],
   ["Careful observation","Noticing small details and recording them accurately."],
   ["Writing","Explaining findings clearly."],
   ["Patience","Experiments often take repeated attempts."]
  ],
  roles:["Researcher","Scientist","Data Analyst","Lab Technologist","Statistician"]
 },

 people:{
  icon:"🤝",
  name:"People & Society",
  intro:"Support, teach and understand people. Volunteering is one of the best ways to check whether this field suits you.",
  courses:[
   {title:"Introduction to psychology",where:"Coursera, edX, SWAYAM",time:"4–6 weeks",learn:"How people think, feel and behave, with everyday examples."},
   {title:"Communication and active listening skills",where:"Coursera, LinkedIn Learning",time:"2–4 weeks",learn:"Listening well, asking good questions and giving clear feedback."},
   {title:"Teaching and learning design basics",where:"Coursera, SWAYAM",time:"4–6 weeks",learn:"Planning lessons, explaining ideas and keeping learners engaged."}
  ],
  degrees:[
   {title:"B.A. in Psychology or Sociology",where:"After Class 12",time:"3 years",learn:"Human behaviour, society, research methods and ethics."},
   {title:"BSW (Bachelor of Social Work), then MSW",where:"After Class 12",time:"3 + 2 years",learn:"Community work, counselling basics and social policy."},
   {title:"B.Ed (Bachelor of Education)",where:"After graduation",time:"2 years",learn:"Teaching methods, classroom management and assessment."}
  ],
  skills:[
   ["Empathy","Understanding how others feel."],
   ["Communication","Speaking and listening clearly."],
   ["Patience","Supporting people at their own pace."],
   ["Planning","Organising sessions, events or programmes."],
   ["Ethics","Respecting privacy and fairness."],
   ["Resilience","Handling emotionally demanding days."]
  ],
  roles:["Educator","Social Worker","Counsellor","Community Programme Officer","Learning Facilitator"]
 },

 business:{
  icon:"📈",
  name:"Business & Finance",
  intro:"Understand money, customers and decisions. Small real projects, such as a mini business idea, teach a lot quickly.",
  courses:[
   {title:"Business fundamentals",where:"Coursera, edX, NPTEL",time:"4–6 weeks",learn:"How businesses create value, price products and manage teams."},
   {title:"Digital marketing basics",where:"Grow with Google, HubSpot Academy",time:"3–5 weeks",learn:"Social media, search, content and measuring what works."},
   {title:"Financial literacy and accounting basics",where:"Khan Academy, NPTEL",time:"4–6 weeks",learn:"Budgets, profit and loss, and reading simple financial statements."}
  ],
  degrees:[
   {title:"BBA (Bachelor of Business Administration)",where:"After Class 12",time:"3 years",learn:"Management, marketing, finance and entrepreneurship basics."},
   {title:"B.Com or B.Com (Hons)",where:"After Class 12",time:"3 years",learn:"Accounting, economics, taxation and business law."},
   {title:"Professional pathways: CA, CMA, CFA",where:"After Class 12 or graduation, depending on the route",time:"Varies",learn:"Specialised qualifications in accounting, costing and investment analysis."}
  ],
  skills:[
   ["Communication","Pitching ideas and negotiating."],
   ["Leadership","Taking initiative and guiding a team."],
   ["Numeracy","Comfort with numbers and basic spreadsheets."],
   ["Planning","Setting goals and tracking progress."],
   ["Decision making","Weighing risks and choosing a direction."],
   ["Customer understanding","Knowing what people actually need."]
  ],
  roles:["Entrepreneur","Financial Analyst","Marketer","Business Analyst","Operations Manager"]
 },

 environment:{
  icon:"🌿",
  name:"Environment & Nature",
  intro:"Study ecosystems, climate and resources. Field work, local projects and citizen science are great ways to begin.",
  courses:[
   {title:"Introduction to environmental science",where:"Coursera, SWAYAM",time:"4–6 weeks",learn:"Ecosystems, pollution, resources and how humans affect nature."},
   {title:"Climate change and sustainability basics",where:"Coursera, edX",time:"3–5 weeks",learn:"Causes of climate change and practical solutions."},
   {title:"GIS and mapping basics",where:"Coursera, QGIS tutorials",time:"4–6 weeks",learn:"Reading maps and analysing location data for environmental projects."}
  ],
  degrees:[
   {title:"B.Sc in Environmental Science",where:"After Class 12 (science stream preferred)",time:"3 years",learn:"Ecology, climate, pollution and sustainable resource use."},
   {title:"B.Sc in Forestry, Botany or Zoology",where:"After Class 12 (science stream)",time:"3–4 years",learn:"Plants, animals and forest or wildlife management."},
   {title:"B.Tech in Environmental Engineering",where:"After Class 12 (entrance exams vary)",time:"4 years",learn:"Water, waste and pollution control systems."}
  ],
  skills:[
   ["Observation","Noticing changes in nature and recording them."],
   ["Data collection","Surveys, sampling and field measurements."],
   ["Analysis","Turning observations into evidence."],
   ["Fieldwork stamina","Comfort working outdoors."],
   ["Communication","Explaining findings to communities and decision makers."],
   ["Systems thinking","Seeing how many factors connect."]
  ],
  roles:["Environmental Scientist","Ecologist","Conservationist","Sustainability Analyst","GIS Analyst"]
 }

};

let activeField = null;
let activeFieldTab = "courses";


function selectField(key){

 activeField = key;
 activeFieldTab = "courses";

 document.querySelectorAll("#fieldGrid .field-card").forEach(card=>{
  const isActive = card.dataset.field === key;
  card.classList.toggle("selected",isActive);
  card.setAttribute("aria-pressed",isActive);
 });

 document.getElementById("fieldHint").hidden = true;

 renderFieldPanel();

 document.getElementById("fieldPanel").scrollIntoView({
  behavior:"smooth",
  block:"nearest"
 });

}


function setFieldTab(tab){

 activeFieldTab = tab;

 renderFieldPanel();

}


function courseSearchLink(title){

 return "https://www.google.com/search?q=" +
  encodeURIComponent(title + " course");

}


function renderFieldPanel(){

 if(!activeField)return;

 const field = fieldData[activeField];

 const panel = document.getElementById("fieldPanel");

 panel.hidden = false;

 document.getElementById("panelIcon").textContent = field.icon;
 document.getElementById("panelTitle").textContent = field.name;
 document.getElementById("panelIntro").textContent = field.intro;

 document.querySelectorAll(".panel-tab").forEach(tab=>{
  const isActive = tab.dataset.tab === activeFieldTab;
  tab.classList.toggle("active",isActive);
  tab.setAttribute("aria-selected",isActive);
 });

 const body = document.getElementById("panelBody");

 if(activeFieldTab === "skills"){

  body.innerHTML = `
   <div class="skill-grid">
    ${field.skills.map(skill=>`
     <div class="skill-item">
      <i class="fa-solid fa-circle-check"></i>
      <div>
       <strong>${skill[0]}</strong>
       <span>${skill[1]}</span>
      </div>
     </div>
    `).join("")}
   </div>
  `;

 }else{

  const isCourses = activeFieldTab === "courses";

  const items = isCourses ? field.courses : field.degrees;

  body.innerHTML = `
   <div class="course-grid">
    ${items.map(item=>`
     <article class="course-card">
      <span class="course-time">${item.time}</span>
      <h4>${item.title}</h4>
      <p class="course-learn">${item.learn}</p>
      <p class="course-where">
       <strong>${isCourses ? "Where to look:" : "Typical entry:"}</strong>
       ${item.where}
      </p>
      <a class="course-link"
         href="${courseSearchLink(item.title)}"
         target="_blank" rel="noopener noreferrer">
       ${isCourses ? "Find this course" : "Search programmes"} →
      </a>
     </article>
    `).join("")}
   </div>
  `;

 }

 document.getElementById("panelRoles").innerHTML =
  field.roles.map(role=>`<span class="role-chip">${role}</span>`).join("");

}


/* =====================================
   3. ASSESSMENT SETUP
===================================== */

const levelOrder = ["easy","medium","hard"];
const QUESTIONS_PER_LEVEL = 4;
const SETUP_STEPS = 2;
const TOTAL_STEPS = SETUP_STEPS + levelOrder.length * QUESTIONS_PER_LEVEL;

const levelMeta = {
 easy:{label:"Easy",hint:"Foundation ideas that anyone exploring this field should know."},
 medium:{label:"Medium",hint:"Applying ideas and understanding how things work in practice."},
 hard:{label:"Hard",hint:"Deeper, more technical thinking. It is fine to find these tricky."}
};

const setupQuestions = [

 {
  key:"stage",
  title:"Where are you in your learning journey?",
  subtitle:"Choose the closest fit. Your options are not limited by this answer.",
  options:[
   ["📘","I'm in secondary school"],
   ["📚","I'm in higher secondary"],
   ["🎓","I'm in college or university"],
   ["🌱","I'm exploring after school"]
  ]
 },

 {
  key:"field",
  title:"Which field would you like to be assessed in?",
  subtitle:"You will get easy, medium and hard questions from the field you choose.",
  options:Object.keys(fieldData).map(key=>[fieldData[key].icon,fieldData[key].name,key])
 }

];


/* =====================================
   4. QUESTION BANK
   Format: [question, correct answer, [3 wrong answers], topic]
===================================== */

const quizBank = {

 tech:{
  easy:[
   ["Which of these is a programming language?","Python",["Chrome","Windows","Google"],"Programming basics"],
   ["What does AI stand for?","Artificial Intelligence",["Automated Internet","Advanced Interface","Applied Input"],"AI basics"],
   ["What is a bug in software?","An error or flaw in a program",["A virus that deletes files","A hardware part","A type of website"],"Software basics"],
   ["Which language is mainly used to structure the content of a web page?","HTML",["CSS","SQL","Python"],"Web basics"]
  ],
  medium:[
   ["What does a loop do in a program?","Repeats a set of instructions",["Stops the program","Deletes variables","Connects to the internet"],"Programming logic"],
   ["Which is the best description of a database?","An organised collection of stored data",["A tool for drawing","A program that edits photos","A type of keyboard"],"Data and databases"],
   ["Why is two-factor authentication safer than a password alone?","It needs a second proof of identity",["It makes the password shorter","It hides your IP address","It deletes old passwords"],"Cybersecurity"],
   ["In machine learning, what is training data?","Data used to teach a model patterns",["Data about the computer's speed","A backup of the program's code","The final output shown to users"],"Machine learning"]
  ],
  hard:[
   ["Which data structure follows the 'first in, first out' rule?","Queue",["Stack","Graph","Hash table"],"Data structures"],
   ["What is the time complexity of binary search on a sorted array of n items?","O(log n)",["O(n)","O(n²)","O(1)"],"Algorithms"],
   ["What does overfitting mean in machine learning?","The model fits training data too closely and performs poorly on new data",["The model is too small to learn anything","The model trains too quickly","The model has no data to start with"],"Machine learning"],
   ["Which attack inserts malicious SQL code through an input field?","SQL injection",["Phishing","Denial of service","Man-in-the-middle"],"Cybersecurity"]
  ]
 },

 design:{
  easy:[
   ["Which three are the primary colours in traditional (RYB) art theory?","Red, yellow, blue",["Red, green, purple","Orange, green, violet","Black, white, grey"],"Colour basics"],
   ["What is typography?","The art of arranging and styling text",["The study of maps","Drawing with pencils only","Editing video"],"Typography"],
   ["Which software is commonly used for UI design and prototyping?","Figma",["Excel","Notepad","Tally"],"Design tools"],
   ["What does a logo mainly do for a brand?","Helps people recognise the brand",["Sets the price","Writes the content","Tracks sales"],"Branding"]
  ],
  medium:[
   ["What does white space (negative space) do in a layout?","Gives elements room and improves readability",["Wastes space","Must always be filled with colour","Makes the file smaller"],"Layout"],
   ["What is a wireframe?","A simple layout sketch showing the structure of a screen",["A final polished design","A type of font","A colour palette"],"UX process"],
   ["Which colour pair is complementary on the colour wheel?","Blue and orange",["Red and orange","Blue and green","Yellow and green"],"Colour theory"],
   ["What is the main goal of user research in UX?","Understand users' needs and problems",["Make the design colourful","Reduce the number of screens","Choose the logo"],"UX research"]
  ],
  hard:[
   ["Which file type is best for a logo that must scale to any size without losing quality?","SVG",["JPG","PNG","GIF"],"Design files"],
   ["In design, what does visual hierarchy help users do?","See what is most important first",["Download pages faster","Zoom into the page","Change languages"],"Visual hierarchy"],
   ["What is an A/B test in design?","Comparing two versions to see which performs better",["Testing two fonts for file size","Checking spelling twice","A test of printer quality"],"Testing"],
   ["Which practice improves accessibility for people with low vision?","Using strong colour contrast between text and background",["Using thin light-grey text","Removing all images","Using auto-playing animation"],"Accessibility"]
  ]
 },

 science:{
  easy:[
   ["What is the first step of the scientific method?","Ask a question or make an observation",["Draw conclusions","Publish results","Repeat the experiment"],"Scientific method"],
   ["What is the chemical formula of water?","H2O",["O2","CO2","HO"],"Chemistry basics"],
   ["Which unit is used to measure force?","Newton",["Joule","Watt","Pascal"],"Physics basics"],
   ["What is a hypothesis?","A testable explanation or prediction",["A proven fact","A final result","A lab instrument"],"Scientific method"]
  ],
  medium:[
   ["What is the mean of 4, 6, 8, 10 and 12?","8",["6","9","10"],"Statistics"],
   ["In an experiment, what is a control group?","A group that does not receive the treatment, used for comparison",["The group that receives the treatment","The largest group","The group chosen last"],"Experiment design"],
   ["Which gas do plants absorb for photosynthesis?","Carbon dioxide",["Oxygen","Nitrogen","Hydrogen"],"Biology"],
   ["A vehicle travels at 60 km/h. How far does it go in 2.5 hours?","150 km",["120 km","140 km","180 km"],"Applied maths"]
  ],
  hard:[
   ["Two variables are strongly correlated. What does this show?","They tend to change together, but causation is not proven",["One definitely causes the other","They are unrelated","One is always larger than the other"],"Reasoning with data"],
   ["A p-value below 0.05 is commonly taken to mean:","The result would be unlikely if there were no real effect",["The result is certainly true","The sample was too small","The experiment failed"],"Statistics"],
   ["Which is the best way to reduce bias when assigning participants to groups?","Random assignment",["Letting participants choose","Assigning by convenience","Putting friends together"],"Experiment design"],
   ["Why is a larger sample size generally better?","It reduces random variation and gives more reliable estimates",["It makes the study cheaper","It guarantees the hypothesis is true","It removes all bias"],"Sampling"]
  ]
 },

 people:{
  easy:[
   ["What does active listening involve?","Fully focusing on the speaker and showing you understand",["Waiting for your turn to talk","Interrupting with solutions","Checking your phone while nodding"],"Communication"],
   ["Empathy means:","Understanding and sharing another person's feelings",["Feeling sorry for someone","Agreeing with everyone","Giving advice quickly"],"Empathy"],
   ["Which is a key job of a teacher?","Helping students learn and grow",["Only grading papers","Only managing money","Only making rules"],"Education"],
   ["Why is confidentiality important when supporting people?","It protects trust and privacy",["It makes meetings shorter","It is only needed by lawyers","It helps stories spread widely"],"Ethics"]
  ],
  medium:[
   ["Which is an open-ended question that encourages someone to share more?","What has been on your mind lately?",["Are you okay?","Did you sleep well?","Is it Monday?"],"Counselling skills"],
   ["In a group conflict, a good first step is to:","Let each person explain their view calmly",["Pick a side quickly","Ignore it","Blame the loudest person"],"Conflict resolution"],
   ["What is a learning objective in lesson planning?","A clear statement of what learners should be able to do",["A list of materials","The schedule of breaks","A classroom rule"],"Teaching"],
   ["What is a community needs assessment?","Finding out what a community needs before planning support",["Choosing the cheapest project","A student exam","A fundraising event"],"Community work"]
  ],
  hard:[
   ["Which statement best describes informed consent?","People agree after understanding what will happen and the risks",["People sign without reading","The organisation decides for them","Consent given once covers everything forever"],"Ethics"],
   ["Students learn best by doing, discussing and applying ideas. Which approach fits?","Active, participatory learning",["Passive lecturing only","Memorising only","Silent reading only"],"Teaching methods"],
   ["What is the main purpose of a referral in counselling or social work?","To connect a person with a service better suited to their need",["To end support","To avoid responsibility","To shorten paperwork"],"Professional practice"],
   ["Which is the best sign that a community programme is working?","Measured positive change in outcomes for participants",["Number of posters printed","Amount of budget spent","Size of the staff team"],"Programme evaluation"]
  ]
 },

 business:{
  easy:[
   ["What is profit?","Revenue minus costs",["Total sales only","Money borrowed","Money saved for tax"],"Finance basics"],
   ["What does marketing mainly aim to do?","Understand customers and promote products or services",["Reduce costs","Hire staff","Audit accounts"],"Marketing"],
   ["What is a budget?","A plan for income and spending",["A type of loan","A bank account","A tax form"],"Personal finance"],
   ["Who is an entrepreneur?","Someone who starts and runs a business",["A government auditor","A bank clerk only","A customer"],"Entrepreneurship"]
  ],
  medium:[
   ["A product costs ₹400 to make and sells for ₹500. What is the profit margin on the selling price?","20%",["10%","25%","80%"],"Business maths"],
   ["What does target audience mean?","The specific group a product is designed for",["Everyone in the world","The sales team","Competitors"],"Marketing"],
   ["Which financial statement shows income and expenses over a period?","Profit and loss statement",["Balance sheet","Bank passbook","Invoice"],"Accounting"],
   ["What is inflation?","A general rise in prices over time",["A fall in prices over time","An increase in jobs","A change in tax law"],"Economics"]
  ],
  hard:[
   ["What does ROI stand for, and what does it measure?","Return on Investment: gain relative to cost",["Rate of Income: monthly salary","Risk of Inflation: price changes","Revenue of Industry: market size"],"Investment"],
   ["What is compound interest?","Interest earned on both the principal and the interest already earned",["Interest on the original amount only","A fixed bank charge","Interest paid only once a year"],"Finance"],
   ["What does the break-even point tell a business?","The sales needed to cover all costs",["The best colour for its logo","How many employees to hire","The tax rate"],"Business maths"],
   ["Which approach is most reasonable for reducing investment risk?","Diversify across different assets",["Put all money in one stock","Follow rumours","Borrow to invest more"],"Investment"]
  ]
 },

 environment:{
  easy:[
   ["Which of these is a renewable energy source?","Solar",["Coal","Natural gas","Petrol"],"Energy"],
   ["What is an ecosystem?","A community of living things and their environment",["A single plant","A weather forecast","A type of soil"],"Ecology"],
   ["Which gas is the main contributor to human-caused global warming?","Carbon dioxide",["Helium","Argon","Neon"],"Climate"],
   ["What does recycling do?","Turns used materials into new products",["Burns waste to hide it","Buries all waste deep","Increases packaging"],"Waste"]
  ],
  medium:[
   ["What is biodiversity?","The variety of life in an area",["The amount of rainfall","Total forest area","The number of people"],"Ecology"],
   ["What is the greenhouse effect?","Heat trapped by gases in the atmosphere",["Growing plants only in glass houses","Creation of the ozone layer","Cooling of the Earth"],"Climate"],
   ["In a food chain, which are producers?","Plants and algae",["Lions","Fungi only","Humans"],"Ecology"],
   ["Which practice best supports sustainable water use?","Rainwater harvesting",["Leaving taps running","Dumping waste in rivers","Draining wetlands"],"Water"]
  ],
  hard:[
   ["What does a carbon footprint measure?","Total greenhouse gas emissions caused by a person, product or activity",["The weight of carbon in a forest","Carbon in soil only","The size of a factory"],"Climate"],
   ["What is the main purpose of an Environmental Impact Assessment (EIA)?","Predict and reduce the environmental effects of a project before it proceeds",["Advertise a project","Calculate profit","Replace all permits"],"Policy"],
   ["What is eutrophication?","Excess nutrients in water causing algal blooms and oxygen loss",["A rise in ocean salinity","Melting of glaciers","Soil erosion by wind"],"Water"],
   ["What is a keystone species?","A species with a disproportionately large effect on its ecosystem",["The most numerous species","Any endangered species","An introduced species"],"Ecology"]
  ]
 }

};


/* =====================================
   5. ANSWER STORAGE
===================================== */

const answers = {
 stage:"",
 field:"",
 quiz:{easy:[],medium:[],hard:[]}
};

let activeQuiz = null;
let currentStep = 0;


function shuffle(list){

 const copy = [...list];

 for(let i=copy.length-1;i>0;i--){
  const j = Math.floor(Math.random()*(i+1));
  [copy[i],copy[j]] = [copy[j],copy[i]];
 }

 return copy;
}


function buildQuiz(fieldKey){

 const bank = quizBank[fieldKey];

 activeQuiz = {};

 levelOrder.forEach(level=>{

  activeQuiz[level] = bank[level].map(item=>{

   const options = shuffle([item[1],...item[2]]);

   return {
    q:item[0],
    options:options,
    answer:options.indexOf(item[1]),
    topic:item[3]
   };

  });

  answers.quiz[level] = bank[level].map(()=>null);

 });

}


function getScreen(step){

 if(step < SETUP_STEPS){
  return {kind:"setup",question:setupQuestions[step]};
 }

 const offset = step - SETUP_STEPS;
 const level = levelOrder[Math.floor(offset/QUESTIONS_PER_LEVEL)];
 const index = offset % QUESTIONS_PER_LEVEL;

 return {kind:"quiz",level:level,index:index,question:activeQuiz[level][index]};
}


function getPhase(step){

 return step < SETUP_STEPS
  ? step
  : SETUP_STEPS + Math.floor((step-SETUP_STEPS)/QUESTIONS_PER_LEVEL);

}


/* =====================================
   6. START ASSESSMENT
===================================== */

function startAssessment(){

 currentStep = 0;

 // Use the field already opened in "Which world interests you?"
 if(!answers.field && activeField){
  answers.field = activeField;
 }

 if(answers.field && !activeQuiz){
  buildQuiz(answers.field);
 }

 showPage("assessment");

 renderQuestion();
}


/* =====================================
   7. RENDER QUESTIONS
===================================== */

function pad(number){
 return String(number).padStart(2,"0");
}


function optionButton(icon,label,isSelected,index,isLetter){

 return `
  <button
   type="button"
   class="option ${isSelected?"selected":""}"
   onclick="selectOption(${index})"
   aria-pressed="${isSelected}"
  >

   <span class="option-icon ${isLetter?"letter":""}">${icon}</span>

   <span class="option-text">${label}</span>

   <span class="option-check">✓</span>

  </button>
 `;

}


function renderQuestion(){

 const screen = getScreen(currentStep);
 const phase = getPhase(currentStep);

 document.getElementById("progressFill").style.width =
  ((currentStep+1)/TOTAL_STEPS*100)+"%";


 // Update sidebar

 document.querySelectorAll("#stepList li").forEach((li,index)=>{

  li.className =
   index===phase ? "active" :
   index<phase ? "done" : "";

  li.querySelector("span").textContent =
   index<phase ? "✓" : index+1;

 });


 let headHTML = "";
 let optionsHTML = "";

 if(screen.kind==="setup"){

  const question = screen.question;

  optionsHTML = question.options.map((option,index)=>{

   const value = option[2] || option[1];

   return optionButton(option[0],option[1],answers[question.key]===value,index,false);

  }).join("");

  headHTML = `
   <div class="question-kicker">
    ${question.key.toUpperCase()} · ${pad(currentStep+1)} / ${TOTAL_STEPS}
   </div>

   <h1>${question.title}</h1>

   <p class="question-subtitle">${question.subtitle}</p>
  `;

 }else{

  const meta = levelMeta[screen.level];
  const picked = answers.quiz[screen.level][screen.index];
  const letters = ["A","B","C","D"];

  optionsHTML = screen.question.options.map((option,index)=>
   optionButton(letters[index],option,picked===index,index,true)
  ).join("");

  headHTML = `
   <div class="question-meta">
    <span class="level-pill lvl-${screen.level}">${meta.label}</span>
    <span class="question-kicker">
     QUESTION ${screen.index+1} OF ${QUESTIONS_PER_LEVEL} · ${fieldData[answers.field].name.toUpperCase()}
    </span>
   </div>

   <h1 class="quiz-q">${screen.question.q}</h1>

   <p class="question-subtitle">${meta.hint}</p>
  `;

 }


 document.getElementById("questionContent").innerHTML = `

  ${headHTML}

  <div class="options">
   ${optionsHTML}
  </div>

  <p id="questionError" class="question-error" hidden>
   Please select an answer to continue.
  </p>

 `;


 document.getElementById("backQuestion").textContent =
  currentStep===0 ? "← Back to guidance" : "← Back";

 document.getElementById("nextQuestion").textContent =
  currentStep===TOTAL_STEPS-1
  ? "See my report →"
  : "Continue →";

}


/* =====================================
   8. SELECT ANSWERS
===================================== */

function selectOption(index){

 const screen = getScreen(currentStep);

 if(screen.kind==="setup"){

  const question = screen.question;
  const option = question.options[index];
  const value = option[2] || option[1];

  if(question.key==="field"){

   if(answers.field !== value){
    answers.field = value;
    buildQuiz(value);
   }

  }else{

   answers[question.key] = value;

  }

 }else{

  answers.quiz[screen.level][screen.index] = index;

 }

 renderQuestion();
}


/* =====================================
   9. NEXT / PREVIOUS
===================================== */

function nextStep(){

 const screen = getScreen(currentStep);

 const invalid =
  screen.kind==="setup"
  ? !answers[screen.question.key]
  : answers.quiz[screen.level][screen.index]===null;

 if(invalid){

  document.getElementById("questionError").hidden = false;

  return;
 }

 if(currentStep < TOTAL_STEPS-1){

  currentStep++;

  renderQuestion();

  window.scrollTo({top:0,behavior:"smooth"});

 }else{

  generateReport();

 }

}


function previousStep(){

 if(currentStep>0){

  currentStep--;

  renderQuestion();

 }else{

  showGuidance();

 }

}


/* =====================================
   10. PROGRESS REPORT
===================================== */

const ratingInfo = {
 beginner:{
  label:"Beginner",
  text:"You are at the start of this field, which is a perfectly good place to begin. Focus on the basics and try a few beginner courses."
 },
 developing:{
  label:"Developing",
  text:"You already know some key ideas. A little structured practice will move you forward quickly."
 },
 proficient:{
  label:"Proficient",
  text:"You have a solid grasp of this field. You are ready to explore programmes and projects in more depth."
 },
 advanced:{
  label:"Advanced",
  text:"You are handling advanced questions confidently. Consider degrees, internships or portfolio projects in this field."
 }
};

const stageNotes = {
 "I'm in secondary school":"You have plenty of time. Use this report to explore and stay curious, not to decide your future.",
 "I'm in higher secondary":"Subject choices and entrance exams matter now, so compare programmes in this field and check their eligibility.",
 "I'm in college or university":"Add projects, internships or certificates in this field to strengthen your profile.",
 "I'm exploring after school":"Short courses and small projects are a low-risk way to test whether this field suits you."
};


function getRatingKey(overall){

 if(overall>=80)return "advanced";
 if(overall>=60)return "proficient";
 if(overall>=35)return "developing";
 return "beginner";

}


function getStatus(percent){

 if(percent>=75)return {cls:"strong",label:"Strong"};
 if(percent>=50)return {cls:"growing",label:"Growing"};
 return {cls:"practice",label:"Needs practice"};

}


function generateReport(){

 const field = fieldData[answers.field];

 // Score every level

 const results = levelOrder.map(level=>{

  const questions = activeQuiz[level];
  const picks = answers.quiz[level];

  let correct = 0;
  const marks = [];
  const missed = [];

  questions.forEach((question,index)=>{

   const isCorrect = picks[index]===question.answer;

   marks.push(isCorrect);

   if(isCorrect){
    correct++;
   }else{
    missed.push({question:question,picked:picks[index]});
   }

  });

  return {
   level:level,
   total:questions.length,
   correct:correct,
   percent:Math.round(correct/questions.length*100),
   marks:marks,
   missed:missed
  };

 });

 const totalCorrect = results.reduce((sum,item)=>sum+item.correct,0);
 const totalQuestions = results.reduce((sum,item)=>sum+item.total,0);
 const overall = Math.round(totalCorrect/totalQuestions*100);
 const ratingKey = getRatingKey(overall);
 const rating = ratingInfo[ratingKey];

 const easy = results[0];
 const medium = results[1];
 const hard = results[2];


 // Strengths

 const strengths = results
  .filter(item=>item.percent>=75)
  .map(item=>`You handled ${levelMeta[item.level].label} questions well (${item.correct} of ${item.total} correct).`);

 if(!strengths.length && totalCorrect>0){
  strengths.push(`You answered ${totalCorrect} of ${totalQuestions} correctly, which gives you something to build on.`);
 }

 if(!strengths.length){
  strengths.push("Every field starts somewhere. Beginner courses are a good first step.");
 }


 // Focus advice

 let advice;

 if(easy.percent<75){
  advice = "Start with the basics. Your Easy score suggests the core ideas need a little more practice before moving to harder topics.";
 }else if(medium.percent<50){
  advice = "Your foundations are solid. Next, practise applying ideas in realistic situations (Medium level).";
 }else if(hard.percent<50){
  advice = "You are comfortable with the essentials. Challenge yourself with deeper, more technical problems (Hard level).";
 }else{
  advice = "You are performing well across levels. Add projects, internships and real-world experience in this field.";
 }

 const missedTopics = [...new Set(
  results.flatMap(item=>item.missed.map(entry=>entry.question.topic))
 )].slice(0,6);


 // Next steps

 const showCourses = ratingKey==="beginner" || ratingKey==="developing";

 const nextItems = showCourses ? field.courses : field.degrees;

 const nextHeading = showCourses
  ? "Suggested beginner courses"
  : "Programmes worth exploring";


 // Build the report

 document.getElementById("reportIntro").textContent =
  `A snapshot of how you did across Easy, Medium and Hard questions in ${field.name}. It shows where to start, not a final verdict.`;

 document.getElementById("reportRoot").innerHTML = `

  <section class="report-summary">

   <div class="score-ring" style="--p:${overall}">
    <div class="ring-inner">
     <strong>${overall}<small>%</small></strong>
     <span>OVERALL</span>
    </div>
   </div>

   <div class="summary-text">
    <span class="rating-pill rating-${ratingKey}">${rating.label}</span>
    <h2>${field.icon} ${field.name}</h2>
    <p>${rating.text}</p>
    <div class="summary-chips">
     <span>${totalCorrect} of ${totalQuestions} correct</span>
     <span>${answers.stage}</span>
    </div>
   </div>

  </section>


  <div class="level-grid">

   ${results.map(item=>{

    const status = getStatus(item.percent);

    return `
     <article class="level-card level-card-${item.level}">

      <div class="level-top">
       <span class="level-pill lvl-${item.level}">${levelMeta[item.level].label}</span>
       <span class="status status-${status.cls}">${status.label}</span>
      </div>

      <div class="level-score">${item.correct}<small> / ${item.total}</small></div>

      <div class="level-bar"><span style="width:${item.percent}%"></span></div>

      <div class="dots">
       ${item.marks.map(ok=>`<span class="dot ${ok?"ok":"no"}">${ok?"✓":"✕"}</span>`).join("")}
      </div>

      <p>${levelMeta[item.level].hint}</p>

     </article>
    `;

   }).join("")}

  </div>


  <div class="insight-grid">

   <div class="insight-card">
    <div class="detail-title">WHAT WENT WELL</div>
    <div class="insight-list">
     ${strengths.map(text=>`
      <div class="insight-item"><i class="fa-regular fa-circle-check"></i><span>${text}</span></div>
     `).join("")}
    </div>
   </div>

   <div class="insight-card">
    <div class="detail-title">WHAT TO FOCUS ON NEXT</div>
    <div class="insight-list">
     <div class="insight-item"><i class="fa-solid fa-arrow-right"></i><span>${advice}</span></div>
    </div>
    ${missedTopics.length ? `
     <div class="topic-chips">
      ${missedTopics.map(topic=>`<span class="topic-chip">${topic}</span>`).join("")}
     </div>
    ` : ""}
   </div>

  </div>


  <section class="next-block">

   <div class="section-heading">
    <div class="eyebrow">YOUR NEXT STEPS</div>
    <h2>${nextHeading}</h2>
   </div>

   <div class="course-grid">
    ${nextItems.map(item=>`
     <article class="course-card">
      <span class="course-time">${item.time}</span>
      <h4>${item.title}</h4>
      <p class="course-learn">${item.learn}</p>
      <p class="course-where">
       <strong>${showCourses ? "Where to look:" : "Typical entry:"}</strong>
       ${item.where}
      </p>
      <a class="course-link"
         href="${courseSearchLink(item.title)}"
         target="_blank" rel="noopener noreferrer">
       ${showCourses ? "Find this course" : "Search programmes"} →
      </a>
     </article>
    `).join("")}
   </div>

   <p class="stage-note">${stageNotes[answers.stage] || ""}</p>

  </section>


  <section class="review-block">

   <button class="review-toggle" onclick="toggleReview(this)">
    <i class="fa-solid fa-arrow-right"></i>
    &nbsp; Review your answers
   </button>

   <div class="review-content">

    ${results.map(item=>`

     <div class="review-level">
      <span class="level-pill lvl-${item.level}">${levelMeta[item.level].label}</span>

      ${item.missed.length ? item.missed.map(entry=>`
       <div class="review-item">
        <strong>${entry.question.q}</strong>
        <span class="wrong">Your answer: ${entry.picked===null ? "Not answered" : entry.question.options[entry.picked]}</span><br>
        <span class="right">Correct answer: ${entry.question.options[entry.question.answer]}</span>
       </div>
      `).join("") : `<p class="review-empty">All ${item.total} answered correctly. Nice work.</p>`}

     </div>

    `).join("")}

   </div>

  </section>

 `;

 reportReady = true;

 showPage("results");

}


/* =====================================
   11. REPORT ACTIONS
===================================== */

function toggleReview(button){

 const content = button.nextElementSibling;

 content.classList.toggle("open");

 const icon = button.querySelector("i");

 icon.className = content.classList.contains("open")
  ? "fa-solid fa-arrow-down"
  : "fa-solid fa-arrow-right";

}


function retakeAssessment(){

 // Same field, fresh shuffled questions

 buildQuiz(answers.field);

 currentStep = SETUP_STEPS;

 showPage("assessment");

 renderQuestion();

}


function changeField(){

 currentStep = 1;

 showPage("assessment");

 renderQuestion();

}


// Initial state
showPage("home");

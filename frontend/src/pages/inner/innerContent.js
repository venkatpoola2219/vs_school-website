// ---------------------------------------------------------------------------
// Content for every inner page. Each page has its own hero style and its own
// mix of blocks, so no two pages look the same.
//
// NOTE: names, numbers, dates, fees, phone numbers and e-mails below are SAMPLE
// values. Replace them with your school's real details before going live.
// ---------------------------------------------------------------------------
const ENQ = { label: "Enquire now", to: "/admissions/enquire" };

export const sectionLabels = {
  about: "About Us", academics: "Academics", admissions: "Admissions",
  "student-life": "Student Life", parents: "Parents Corner", alumni: "Alumni Connect"
};

export const innerPages = {
  // ============================ ABOUT US ============================
  "about/ryan-group": {
    hero: "wave", icon: "school", eyebrow: "ABOUT US", title: "A legacy of learning and excellence",
    intro: "For more than two decades we have helped children grow into confident, curious and caring young people.",
    cta: ENQ,
    blocks: [
      { type: "stats", items: [{ value: "25+", label: "Years of service" }, { value: "5,000+", label: "Students taught" }, { value: "250+", label: "Teachers & staff" }, { value: "98%", label: "Board exam pass rate" }] },
      { type: "timeline", tone: "muted", eyebrow: "OUR STORY", title: "Milestones that shaped us", items: [
        { label: "2000", title: "A small school with a big idea", text: "We opened with a single building, a handful of classrooms and a belief that every child deserves personal attention." },
        { label: "2008", title: "Moving to a larger campus", text: "Science laboratories, a library and sports grounds were added as families trusted us with more children." },
        { label: "2015", title: "Digital classrooms", text: "Smart boards and a learning portal brought technology into everyday teaching without replacing the teacher." },
        { label: "2022", title: "Recognised for academic excellence", text: "Our students earned state-level honours in academics, sports and the arts." }
      ] },
      { type: "pillars", eyebrow: "WHAT WE STAND FOR", title: "Our core values", items: [
        { icon: "heart", title: "Care", text: "Every child is known by name and supported as an individual." },
        { icon: "lightbulb", title: "Curiosity", text: "Questions are welcomed; learning goes beyond the textbook." },
        { icon: "scale-balanced", title: "Integrity", text: "Honesty and fairness guide how we teach and how we lead." }
      ] },
      { type: "cta", title: "Come and see our campus", text: "Book a visit and meet the teachers who will guide your child.", primary: ENQ, secondary: { label: "Contact school", to: "/parents/contact" } }
    ]
  },

  "about/vision": {
    hero: "minimal", icon: "eye", eyebrow: "OUR PURPOSE", title: "Vision & Mission",
    intro: "Why we exist, and the promises we make to every family that joins us.",
    blocks: [
      { type: "statement", tone: "muted", items: [
        { label: "Our Vision", text: "To nurture thoughtful, confident and compassionate learners who are ready to lead in a changing world." },
        { label: "Our Mission", text: "To give every child a safe, joyful and rigorous education that builds knowledge, character and a lifelong love of learning." }
      ] },
      { type: "cards", eyebrow: "VALUES IN ACTION", title: "How the vision shows up every day", cols: 4, items: [
        { icon: "book-open", title: "Learn deeply", text: "Understanding over memorising." },
        { icon: "people-group", title: "Work together", text: "Teamwork in every classroom." },
        { icon: "seedling", title: "Grow daily", text: "Small steps, steady progress." },
        { icon: "hand-holding-heart", title: "Serve others", text: "Kindness is part of the timetable." }
      ] }
    ]
  },

  "about/leadership": {
    hero: "split", icon: "user-tie", eyebrow: "LEADERSHIP", title: "Guided by educational leaders",
    intro: "Experienced educators who set the direction of the school and stay close to its classrooms.",
    blocks: [
      { type: "message", tone: "muted", eyebrow: "FROM THE PRINCIPAL", title: "A message to our families", name: "Dr. Anita Rao", role: "Principal",
        text: "A school is a partnership. When teachers, parents and children trust one another, learning becomes joyful. Our promise is to keep that trust at the centre of everything we do." },
      { type: "people", eyebrow: "THE TEAM", title: "Meet our leadership", items: [
        { name: "Dr. Anita Rao", role: "Principal", text: "30 years in school education; focus on teacher development." },
        { name: "Mr. Suresh Kumar", role: "Vice Principal – Academics", text: "Leads curriculum planning and assessment." },
        { name: "Mrs. Lakshmi Devi", role: "Head – Primary School", text: "Champion of activity-based early learning." },
        { name: "Mr. Rahul Verma", role: "Director – Student Affairs", text: "Oversees sports, clubs and student wellbeing." }
      ] }
    ]
  },

  "about/awards": {
    hero: "dark", icon: "trophy", eyebrow: "RECOGNITION", title: "Awards & Recognition",
    intro: "Honours that reflect the effort of our students, teachers and parents.",
    blocks: [
      { type: "stats", tone: "navy", items: [{ value: "40+", label: "Awards won" }, { value: "12", label: "State-level honours" }, { value: "6", label: "National finalists" }, { value: "3", label: "Accreditations" }] },
      { type: "cards", eyebrow: "HIGHLIGHTS", title: "Recent awards", items: [
        { icon: "award", tag: "2024", title: "Best School for Academic Growth", text: "Awarded by the regional education council." },
        { icon: "medal", tag: "2023", title: "Excellence in Sports", text: "Champions in district inter-school meets." },
        { icon: "leaf", tag: "2023", title: "Green Campus Award", text: "For waste reduction and tree-planting drives." }
      ] },
      { type: "checklist", tone: "muted", eyebrow: "ACCREDITATIONS", title: "Affiliations & approvals", items: ["Affiliated to the state education board", "Recognised by the Department of School Education", "Member of the regional schools association", "ISO-certified management practices"] }
    ]
  },

  // ============================ ACADEMICS ============================
  "academics/curriculum": {
    hero: "wave", icon: "book-open-reader", eyebrow: "ACADEMICS", title: "Our Curriculum",
    intro: "A clear, stage-by-stage programme that builds skills year after year.",
    blocks: [
      { type: "tabs", tone: "muted", eyebrow: "CHOOSE A STAGE", title: "Learning pathways", items: [
        { label: "Early Years", grades: "Nursery – UKG", title: "Learning through discovery", text: "Play, stories and hands-on activities build language, number sense and social skills.", points: ["Phonics and storytelling", "Pre-maths and sorting games", "Art, music and movement"], subjects: ["English", "Maths", "EVS", "Art", "Music"] },
        { label: "Primary", grades: "Grades 1 – 5", title: "Strong foundations", text: "Reading, writing and number skills are reinforced with projects and regular practice.", points: ["Guided reading programme", "Concept-first mathematics", "Science through experiments"], subjects: ["English", "Telugu / Hindi", "Maths", "EVS", "Computers"] },
        { label: "Middle", grades: "Grades 6 – 8", title: "Thinking and inquiry", text: "Subjects become distinct, and students learn to analyse, question and present ideas.", points: ["Lab-based science", "Social studies projects", "Introduction to coding"], subjects: ["English", "Languages", "Maths", "Science", "Social Studies", "Computer Science"] },
        { label: "Senior", grades: "Grades 9 – 10", title: "Board exam readiness", text: "Focused teaching, mentoring and mock tests prepare students for board examinations and future streams.", points: ["Weekly practice tests", "Career guidance sessions", "Subject mentors"], subjects: ["English", "Languages", "Maths", "Science", "Social Science"] }
      ] }
    ]
  },

  "academics/teaching": {
    hero: "split", icon: "chalkboard-user", eyebrow: "OUR APPROACH", title: "Teaching Approach",
    intro: "Classrooms where students ask, try, discuss and improve.",
    blocks: [
      { type: "split", title: "How we teach", items: [
        { icon: "flask", title: "Experiential learning", text: "Students learn by doing – experiments, models, field visits and projects.", points: ["Weekly activity periods", "Science and maths labs"] },
        { icon: "user-group", title: "Personal attention", text: "Small groups and regular feedback make sure no child is left behind.", points: ["Teacher-student ratio of 1:25", "Extra support and enrichment"] },
        { icon: "chart-line", title: "Fair assessment", text: "We assess understanding through tests, projects and observation, and share progress openly.", points: ["Termly progress reports", "Parent-teacher meetings"] }
      ] }
    ]
  },

  "academics/early-years": {
    hero: "warm", icon: "children", eyebrow: "EARLY YEARS", title: "Strong foundations for bright futures",
    intro: "A warm, playful start to school, where every day brings something new to explore.",
    blocks: [
      { type: "cards", eyebrow: "LEARNING AREAS", title: "Play with a purpose", cols: 3, items: [
        { icon: "puzzle-piece", title: "Learning through play", text: "Blocks, role play and sand and water tables teach problem-solving." },
        { icon: "font", title: "Language & numeracy", text: "Rhymes, stories and counting games prepare children for reading and maths." },
        { icon: "face-smile", title: "Care & wellbeing", text: "Gentle routines help little ones feel safe and confident." }
      ] },
      { type: "timeline", tone: "muted", eyebrow: "A DAY IN NURSERY", title: "A typical day", numbered: true, items: [
        { label: "9:00", title: "Welcome circle", text: "Greetings, calendar and a morning song." },
        { label: "10:00", title: "Activity time", text: "Art, sensory play or a small-group lesson." },
        { label: "11:30", title: "Snack & outdoor play", text: "Healthy snacks followed by free play in the garden." },
        { label: "12:30", title: "Story & goodbye", text: "A calm story before heading home." }
      ] }
    ]
  },

  "academics/beyond-academics": {
    hero: "dark", icon: "compass", eyebrow: "HOLISTIC LEARNING", title: "Learning beyond the classroom",
    intro: "Opportunities that help students explore their interests and build life skills.",
    blocks: [
      { type: "gallery", title: "Where learning continues", items: [
        { icon: "tree", title: "Nature walks & field trips", text: "Learning in the real world." },
        { icon: "microphone-lines", title: "Public speaking", text: "Debates and assemblies" },
        { icon: "hands-holding-circle", title: "Community service", text: "Giving back" },
        { icon: "palette", title: "Creative studio", text: "Make and design" },
        { icon: "robot", title: "Innovation lab", text: "Hands-on robotics, coding and electronics projects for every grade." }
      ] },
      { type: "checklist", tone: "muted", eyebrow: "LIFE SKILLS", title: "Skills every child builds", items: ["Communication and presentation", "Teamwork and leadership", "Time management", "Problem-solving", "Empathy and respect", "Financial awareness"] }
    ]
  },

  // ============================ ADMISSIONS ============================
  "admissions/admission-process": {
    hero: "wave", icon: "clipboard-list", eyebrow: "ADMISSIONS", title: "Admission Process",
    intro: "A simple, transparent journey from your first enquiry to your child's first day.",
    cta: ENQ,
    blocks: [
      { type: "timeline", numbered: true, title: "Four easy steps", items: [
        { label: "STEP 1", title: "Submit an enquiry", text: "Fill in the online form with your child's grade and your contact details." },
        { label: "STEP 2", title: "Campus visit & counselling", text: "Meet our admissions team, tour the campus and ask your questions." },
        { label: "STEP 3", title: "Application & interaction", text: "Submit documents; the child has a friendly interaction with a teacher." },
        { label: "STEP 4", title: "Confirmation & fee payment", text: "Receive the admission offer and complete the fee formalities." }
      ] },
      { type: "checklist", tone: "muted", eyebrow: "DOCUMENTS", title: "Keep these ready", items: ["Birth certificate", "Previous report card / transfer certificate", "Passport-size photographs", "Aadhaar card of student and parents", "Address proof", "Immunisation record (Early Years)"] }
    ]
  },

  "admissions/enquire": { component: "enquiry", hero: "wave", eyebrow: "ADMISSIONS", title: "Admission Enquiry", intro: "", blocks: [] },

  "admissions/fee-information": {
    hero: "minimal", icon: "indian-rupee-sign", eyebrow: "ADMISSIONS", title: "Fee Information",
    intro: "A clear breakdown of fees and payment options. (Sample figures – update with your official fees.)",
    blocks: [
      { type: "table", tone: "muted", title: "Annual fee structure", head: ["Stage", "Admission fee", "Tuition (per year)", "Other charges"],
        rows: [["Nursery – UKG", "₹10,000", "₹45,000", "₹5,000"], ["Grades 1 – 5", "₹12,000", "₹55,000", "₹6,000"], ["Grades 6 – 8", "₹15,000", "₹65,000", "₹7,000"], ["Grades 9 – 10", "₹15,000", "₹75,000", "₹8,000"]],
        note: "Fees are indicative and may change each academic year. Please confirm with the admissions office." },
      { type: "cards", eyebrow: "PAYMENT", title: "Ways to pay", items: [
        { icon: "calendar-days", title: "Instalments", text: "Pay annually, half-yearly or quarterly.", meta: "Due by the 10th of the month" },
        { icon: "building-columns", title: "Bank / UPI", text: "Transfer or scan the school's official UPI QR.", meta: "Receipts issued instantly" },
        { icon: "headset", title: "Fee help desk", text: "Questions about concessions or schedules? Our accounts team can help.", meta: "Mon – Sat, 9am – 4pm" }
      ] }
    ]
  },

  "admissions/faqs": {
    hero: "split", icon: "circle-question", eyebrow: "ADMISSIONS", title: "Frequently Asked Questions",
    intro: "Quick answers to what parents ask us most.",
    blocks: [
      { type: "accordion", tone: "muted", items: [
        { q: "What is the minimum age for Nursery?", a: "Children should be 3 years old by the start of the academic year. Please check the exact cut-off date with the admissions office." },
        { q: "Which documents do I need to apply?", a: "A birth certificate, previous school records (for Grade 1 and above), photographs, identity and address proof. See the Admission Process page for the full list." },
        { q: "Is there an entrance test?", a: "For Early Years there is only a friendly interaction. Higher grades have a short, age-appropriate assessment to understand learning needs." },
        { q: "Can I visit the school before applying?", a: "Absolutely. Submit an enquiry and our team will arrange a campus tour." },
        { q: "Is transport available?", a: "Yes, school buses cover major routes. Details are shared at the time of admission." }
      ] },
      { type: "cta", title: "Still have a question?", text: "Our admissions team is happy to help.", primary: { label: "Contact us", to: "/parents/contact" }, secondary: ENQ }
    ]
  },

  // ============================ STUDENT LIFE ============================
  "student-life/sports": {
    hero: "dark", icon: "futbol", eyebrow: "STUDENT LIFE", title: "Sports & Physical Education",
    intro: "Strong bodies, strong teams and strong character.",
    blocks: [
      { type: "stats", tone: "navy", items: [{ value: "15+", label: "Sports offered" }, { value: "30+", label: "Medals this year" }, { value: "5", label: "Coaches" }, { value: "4 acres", label: "Playgrounds" }] },
      { type: "gallery", title: "Our sports", items: [
        { icon: "basketball", title: "Basketball", text: "Boys & girls teams" }, { icon: "baseball-bat-ball", title: "Cricket", text: "Turf nets & matches" },
        { icon: "person-running", title: "Athletics", text: "Track & field" }, { icon: "table-tennis-paddle-ball", title: "Table tennis", text: "Indoor hall" },
        { icon: "person-walking", title: "Yoga & fitness", text: "Daily morning sessions for all students." }
      ] },
      { type: "table", tone: "muted", title: "Weekly training schedule", head: ["Day", "Activity", "Time"], rows: [["Monday", "Athletics", "3:30 – 4:30 pm"], ["Wednesday", "Team sports", "3:30 – 4:30 pm"], ["Friday", "Yoga & fitness", "3:30 – 4:15 pm"]] }
    ]
  },

  "student-life/arts": {
    hero: "warm", icon: "palette", eyebrow: "STUDENT LIFE", title: "Arts & Culture",
    intro: "Colour, rhythm and stage presence – every child finds a way to express themselves.",
    blocks: [
      { type: "gallery", title: "Creative corners", items: [
        { icon: "paintbrush", title: "Visual arts", text: "Drawing, painting & craft" }, { icon: "music", title: "Music", text: "Vocal & instruments" },
        { icon: "masks-theater", title: "Drama", text: "Skits & plays" }, { icon: "shoe-prints", title: "Dance", text: "Classical & folk" },
        { icon: "camera-retro", title: "Photography club", text: "Learning to see the world through a lens." }
      ] },
      { type: "events", tone: "muted", eyebrow: "ON STAGE", title: "Cultural calendar", items: [
        { day: "14", month: "Aug", title: "Independence Day programme", text: "Patriotic songs, dances and flag ceremony.", tag: "Whole school" },
        { day: "20", month: "Oct", title: "Art exhibition", text: "Student artworks displayed for parents and guests.", tag: "Exhibition" },
        { day: "15", month: "Dec", title: "Annual Day", text: "Our biggest evening of music, dance and drama.", tag: "Annual" }
      ] }
    ]
  },

  "student-life/clubs": {
    hero: "wave", icon: "users-rectangle", eyebrow: "STUDENT LIFE", title: "Clubs & Activities",
    intro: "Find your people, follow your curiosity and take the lead.",
    blocks: [
      { type: "cards", cols: 3, title: "Join a club", items: [
        { icon: "microscope", tag: "STEM", title: "Science club", text: "Experiments and mini-projects.", meta: "Tuesdays" },
        { icon: "code", tag: "STEM", title: "Coding club", text: "Build games and apps.", meta: "Thursdays" },
        { icon: "book", tag: "Languages", title: "Literary club", text: "Debates, poetry and story-writing.", meta: "Wednesdays" },
        { icon: "chess", tag: "Mind games", title: "Chess club", text: "Strategy and concentration.", meta: "Fridays" },
        { icon: "earth-asia", tag: "Social", title: "Eco club", text: "Gardening, recycling and awareness drives.", meta: "Mondays" },
        { icon: "newspaper", tag: "Media", title: "School journalism", text: "Write and edit the school newsletter.", meta: "Saturdays" }
      ] },
      { type: "pillars", tone: "muted", eyebrow: "STUDENT VOICE", title: "Student leadership", items: [
        { icon: "flag", title: "Student council", text: "Elected representatives plan events." },
        { icon: "shield-heart", title: "Prefects", text: "Role models for discipline and care." },
        { icon: "handshake", title: "House system", text: "Four houses compete in friendly contests." }
      ] }
    ]
  },

  "student-life/achievements": {
    hero: "split", icon: "ranking-star", eyebrow: "STUDENT LIFE", title: "Student Achievements",
    intro: "We celebrate every win – on the scoreboard, in the lab and on the stage.",
    blocks: [
      { type: "timeline", tone: "muted", title: "Recent highlights", items: [
        { label: "MARCH 2025", title: "100% distinction in Grade 10", text: "Every student in the batch scored above 75%." },
        { label: "JANUARY 2025", title: "State science fair – 2nd place", text: "Our Grade 8 team presented a rainwater-harvesting model." },
        { label: "NOVEMBER 2024", title: "District athletics champions", text: "Gold medals in relay and long jump." }
      ] },
      { type: "quotes", eyebrow: "IN THEIR WORDS", title: "Student voices", items: [
        { text: "Winning the debate taught me to stay calm under pressure.", name: "Ananya R.", role: "Grade 9" },
        { text: "My teachers believed in my project more than I did.", name: "Karthik M.", role: "Grade 8" },
        { text: "Sports made me a better learner and a better friend.", name: "Sana F.", role: "Grade 10" }
      ] }
    ]
  },

  // ============================ PARENTS CORNER ============================
  "parents/parent-resources": {
    hero: "minimal", icon: "folder-open", eyebrow: "PARENTS CORNER", title: "Parent Resources",
    intro: "Everything you need to support your child's school journey, in one place.",
    blocks: [
      { type: "downloads", tone: "muted", title: "Documents & forms", items: [
        { icon: "book", title: "Parent handbook", meta: "Rules, timings and policies" },
        { icon: "file-signature", title: "Leave application form", meta: "For planned absences" },
        { icon: "bus", title: "Transport guidelines", meta: "Routes and pick-up rules" },
        { icon: "utensils", title: "Canteen menu", meta: "Weekly healthy meal plan" }
      ] },
      { type: "cards", eyebrow: "HELP AT HOME", title: "Supporting learning at home", items: [
        { icon: "moon", title: "Routine matters", text: "Fixed sleep, study and play times improve focus." },
        { icon: "book-open", title: "Read together", text: "Twenty minutes of reading a day builds vocabulary." },
        { icon: "comments", title: "Talk about school", text: "Ask open questions about what your child learned." }
      ] }
    ]
  },

  "parents/news": {
    hero: "wave", icon: "newspaper", eyebrow: "PARENTS CORNER", title: "News & Updates",
    intro: "Announcements, circulars and stories from around the campus.",
    blocks: [
      { type: "cards", title: "Latest from school", items: [
        { icon: "bullhorn", tag: "Announcement", title: "Admissions open for the new academic year", text: "Applications are now being accepted for Nursery to Grade 9.", meta: "This month" },
        { icon: "file-lines", tag: "Circular", title: "Revised school timings for winter", text: "Classes will begin at 9:00 am and end at 3:30 pm.", meta: "Last week" },
        { icon: "trophy", tag: "Campus news", title: "Our students shine at the district meet", text: "Congratulations to all medal winners and their coaches.", meta: "2 weeks ago" },
        { icon: "microscope", tag: "Event", title: "Science exhibition invitation", text: "Parents are warmly invited to see student projects.", meta: "Coming soon" },
        { icon: "shield-virus", tag: "Health", title: "Annual health check-up camp", text: "Free screening for all students next month.", meta: "Coming soon" },
        { icon: "bus", tag: "Transport", title: "New bus route added", text: "A new route now covers the north side of town.", meta: "Last month" }
      ] }
    ]
  },

  "parents/calendar": {
    hero: "dark", icon: "calendar-days", eyebrow: "PARENTS CORNER", title: "School Calendar",
    intro: "Plan ahead with term dates, exams and festivals.",
    blocks: [
      { type: "table", title: "Academic terms", head: ["Term", "Starts", "Ends", "Assessment"], rows: [["Term 1", "June 10", "September 20", "Mid-term exams in August"], ["Term 2", "October 1", "December 20", "Half-yearly exams in December"], ["Term 3", "January 6", "March 31", "Annual exams in March"]] },
      { type: "events", tone: "muted", eyebrow: "COMING UP", title: "Upcoming events", items: [
        { day: "12", month: "Jan", title: "Sankranti celebrations", text: "Kite-making and cultural programme.", tag: "Festival" },
        { day: "26", month: "Jan", title: "Republic Day", text: "Flag hoisting and march-past.", tag: "National" },
        { day: "08", month: "Feb", title: "Parent-teacher meeting", text: "Discuss your child's progress with teachers.", tag: "PTM" }
      ] }
    ]
  },

  "parents/contact": {
    hero: "split", icon: "location-dot", eyebrow: "PARENTS CORNER", title: "Contact School",
    intro: "Reach the right team quickly. We usually reply within one working day. (Sample details – update before launch.)",
    blocks: [
      { type: "contact", tone: "muted", items: [
        { icon: "phone", title: "Call us", lines: ["+91 98765 43210", "+91 91234 56789"] },
        { icon: "envelope", title: "Email", lines: ["info@yourschool.edu", "admissions@yourschool.edu"] },
        { icon: "location-dot", title: "Visit us", lines: ["Your School Campus", "Main Road, Your City, Telangana"] }
      ] },
      { type: "table", title: "Office hours", head: ["Day", "Hours"], rows: [["Monday – Friday", "9:00 am – 4:30 pm"], ["Saturday", "9:00 am – 1:00 pm"], ["Sunday & holidays", "Closed"]] },
      { type: "cta", title: "Interested in admission?", text: "Send an enquiry and we will call you back.", primary: ENQ }
    ]
  },

  // ============================ ALUMNI ============================
  "alumni/alumni-network": {
    hero: "wave", icon: "user-graduate", eyebrow: "ALUMNI CONNECT", title: "Alumni Network",
    intro: "Once a student, always part of the family. Reconnect, give back and inspire the next batch.",
    blocks: [
      { type: "stats", items: [{ value: "3,000+", label: "Alumni worldwide" }, { value: "20+", label: "Cities" }, { value: "150+", label: "Mentors" }, { value: "25", label: "Batches" }] },
      { type: "pillars", tone: "muted", eyebrow: "WAYS TO ENGAGE", title: "Stay involved", items: [
        { icon: "link", title: "Stay connected", text: "Join the alumni directory and receive newsletters." },
        { icon: "user-group", title: "Mentor students", text: "Share career advice with current students." },
        { icon: "hand-holding-dollar", title: "Give back", text: "Support scholarships and campus projects." }
      ] },
      { type: "cta", title: "Join the alumni community", text: "Tell us where life has taken you.", primary: { label: "Get in touch", to: "/parents/contact" } }
    ]
  },

  "alumni/success-stories": {
    hero: "warm", icon: "star", eyebrow: "ALUMNI CONNECT", title: "Alumni Success Stories",
    intro: "From our classrooms to careers around the world.",
    blocks: [
      { type: "quotes", title: "Where they are now", items: [
        { text: "The confidence I built on our school stage helped me lead teams at work today.", name: "Priya Sharma", role: "Software Engineer, Batch of 2012" },
        { text: "My teachers pushed me to think independently, which was key to my medical studies.", name: "Dr. Arjun Reddy", role: "Doctor, Batch of 2010" },
        { text: "I started my own business with the leadership skills I learned in student council.", name: "Farhan Ali", role: "Entrepreneur, Batch of 2014" }
      ] },
      { type: "cards", tone: "muted", eyebrow: "CAREER PATHS", title: "What our alumni do", cols: 4, items: [
        { icon: "laptop-code", title: "Technology", text: "Engineers and analysts." }, { icon: "stethoscope", title: "Healthcare", text: "Doctors and nurses." },
        { icon: "gavel", title: "Law & civil services", text: "Officers and lawyers." }, { icon: "rocket", title: "Business", text: "Founders and managers." }
      ] }
    ]
  },

  "alumni/alumni-events": {
    hero: "dark", icon: "champagne-glasses", eyebrow: "ALUMNI CONNECT", title: "Alumni Events",
    intro: "Reunions, talks and meet-ups – come back and celebrate with us.",
    blocks: [
      { type: "events", title: "Upcoming gatherings", items: [
        { day: "05", month: "Jan", title: "Annual alumni meet", text: "A day of campus tours, lunch and old friends.", tag: "Reunion" },
        { day: "18", month: "Feb", title: "Career talk series", text: "Alumni speak to Grade 9 and 10 students.", tag: "Talk" },
        { day: "22", month: "Mar", title: "Alumni cricket match", text: "Alumni vs. staff on the school ground.", tag: "Sports" },
        { day: "10", month: "Aug", title: "Networking evening", text: "Meet fellow alumni from your city.", tag: "Networking" }
      ] },
      { type: "cta", title: "Want to host a meet in your city?", text: "We'll help you organise it.", primary: { label: "Contact us", to: "/parents/contact" } }
    ]
  }
};

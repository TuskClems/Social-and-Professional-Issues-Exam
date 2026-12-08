// Social and Professional Issues — Complete 100-Question Exam Bank, Flashcards & Reviewer
// Sources: Chapter 5 - part 2.pdf (36 slides), Chapter 6.pdf (27 slides),
//          Chapter 7.pdf (49 slides), Chapter 9.pdf (29 slides) — Total: 141 slides

const SPI_DATA = {
  meta: {
    title: "Social & Professional Issues",
    subtitle: "130 Questions (MCQ, Mod. T/F, ID) • 36 Flashcards",
    sources: [
      "Chapter 5 - part 2.pdf (36 slides)",
      "Chapter 6.pdf (27 slides)",
      "Chapter 7.pdf (49 slides)",
      "Chapter 9.pdf (29 slides)"
    ]
  },

  topics: [
    { id: "ch5-ip", name: "Ch. 5 (Pt 2): Copyright, Trade Secrets & Ethics", short: "Ch. 5: IP & Ethics", deck: "Ch. 5" },
    { id: "ch6-libel", name: "Ch. 6: Freedom of Expression & Cyber Libel", short: "Ch. 6: Cyber Libel", deck: "Ch. 6" },
    { id: "ch7-cyber", name: "Ch. 7: Cybercrime & Philippine Cyber Laws", short: "Ch. 7: Cybercrime", deck: "Ch. 7" },
    { id: "ch9-liab", name: "Ch. 9: ICT Liability, RA 8484 & E-Commerce", short: "Ch. 9: ICT Liability", deck: "Ch. 9" }
  ],

  questions: [
    // ==================== CHAPTER 5 (PART 2): IP LAW & ETHICS (Q1–Q25) ====================
    {
      id: 1,
      topic: "ch5-ip",
      type: "mcq",
      question: "Under Section 178.1 of RA 8293 (Intellectual Property Code of the Philippines), who automatically owns the copyright to an original individual work?",
      choices: [
        "The original author or creator of the work",
        "The Intellectual Property Office of the Philippines (IPOPHL)",
        "The school or organization where the author studies",
        "The first person to publish the work online"
      ],
      answer: 0,
      explanation: "Under Section 178.1 (Individual Works), the original author or creator automatically owns the copyright of their work."
    },
    {
      id: 2,
      topic: "ch5-ip",
      type: "mcq",
      question: "Under Section 178.2 (Joint Authorship), if two IT students collaborate on a mobile app and one independently creates the source code while the other creates separate, identifiable illustrations, who owns the copyright?",
      choices: [
        "Only the student who wrote the source code",
        "Each author owns the copyright to their respective separable contribution",
        "Neither student owns copyright until they register as a corporation",
        "The university automatically owns the entire application"
      ],
      answer: 1,
      explanation: "Joint authors share copyright ownership, but if their contributions are separable and identifiable, each author owns the copyright to their respective part."
    },
    {
      id: 3,
      topic: "ch5-ip",
      type: "mcq",
      question: "An IT instructor develops a mobile game during free time using the university's computer, even though game development is outside their regular teaching duties. Under Section 178.3(a), who owns the copyright?",
      choices: [
        "The university, because its computer was used",
        "Both the university and the instructor equally",
        "The IT instructor, because the work was created outside regular job duties",
        "The software vendor of the game engine"
      ],
      answer: 2,
      explanation: "Under Section 178.3(a), the employee owns the copyright if the work is created outside their regular job duties, even if the employer's time, equipment, or resources were used."
    },
    {
      id: 4,
      topic: "ch5-ip",
      type: "mcq",
      question: "A business owner pays a freelance programmer ₱50,000 to build an inventory system, with NO employer-employee relationship and NO written agreement transferring copyright. Who owns the work and who retains the copyright?",
      choices: [
        "The business owner owns both the system and the copyright automatically",
        "The business owner owns the commissioned system, but the programmer retains the copyright",
        "The programmer owns both the physical system and the copyright",
        "Copyright is automatically placed in the public domain upon payment"
      ],
      answer: 1,
      explanation: "For commissioned work without an employer-employee relationship, the client who paid owns the commissioned work, but the programmer retains the copyright unless a written agreement transfers it."
    },
    {
      id: 5,
      topic: "ch5-ip",
      type: "mcq",
      question: "Under RA 8293, how many backup copies may the lawful owner of a computer program create without the copyright owner's permission, and for what purposes?",
      choices: [
        "One (1) backup copy, necessary for program use or backup/archival purposes",
        "Up to three (3) copies, including one for a classmate",
        "Unlimited copies as long as they are not sold for profit",
        "Zero copies; any copying requires written permission from the publisher"
      ],
      answer: 0,
      explanation: "A lawful owner may make one (1) backup copy without permission when necessary for (1) Program Use or (2) Backup and Archival."
    },
    {
      id: 6,
      topic: "ch5-ip",
      type: "mcq",
      question: "Which of the following is NOT one of the requirements for proprietary computer source code to qualify as a Trade Secret?",
      choices: [
        "The information must genuinely be confidential and not publicly available",
        "It must provide commercial value or competitive advantage due to its secrecy",
        "It must be subject to reasonable efforts to keep it secret",
        "It must be published in an open-source repository for peer review"
      ],
      answer: 3,
      explanation: "A trade secret requires confidentiality, commercial value/competitive advantage from secrecy, and reasonable efforts to keep it secret—publishing it openly destroys trade secret status."
    },
    {
      id: 7,
      topic: "ch5-ip",
      type: "mcq",
      question: "What is 'decompilation', and when may it be considered fair use under RA 8293?",
      choices: [
        "Deleting compiled software; allowed whenever a license expires",
        "Converting a compiled program into human-readable code; allowed when necessary for interoperability with an independently developed program",
        "Encrypting source code into binary; allowed only for government agencies",
        "Copying an entire software package to sell at a lower price; allowed for students"
      ],
      answer: 1,
      explanation: "Decompilation converts compiled code into human-readable code and may qualify as fair use under RA 8293 when performed to achieve interoperability between independently developed programs."
    },
    {
      id: 8,
      topic: "ch5-ip",
      type: "mcq",
      question: "Which of the following lists ALL FOUR factors in determining Fair Use under Section 185 of RA 8293?",
      choices: [
        "Purpose & character of use; Nature of the copyrighted work; Amount & substantiality used; Effect on market value",
        "Author's age; Publication year; Registration fee; Number of downloads",
        "Good faith; Academic grade; Written permission; Public domain status",
        "Confidentiality; Competitive advantage; Novelty; Industrial applicability"
      ],
      answer: 0,
      explanation: "Section 185 of RA 8293 lists 4 fair use factors: (1) Purpose and character of use, (2) Nature of the copyrighted work, (3) Amount and substantiality used, and (4) Effect on the market value."
    },
    {
      id: 9,
      topic: "ch5-ip",
      type: "mcq",
      question: "Under the 'Nature of the Copyrighted Work' fair use factor, which type of work is generally more favorable to a finding of fair use?",
      choices: [
        "An unpublished fictional novel",
        "A factual or scientific article",
        "A newly released commercial feature film",
        "A paid proprietary software suite"
      ],
      answer: 1,
      explanation: "Using information from a factual or scientific article is generally more favorable to fair use than copying a creative/fictional story."
    },
    {
      id: 10,
      topic: "ch5-ip",
      type: "mcq",
      question: "Why does uploading a full copyrighted song or movie online constitute copyright infringement?",
      choices: [
        "Because songs and movies are never covered by fair use under any circumstance",
        "Because it harms the copyright owner's economic rights by negatively affecting potential sales and market value",
        "Because only physical CDs and DVDs may be shared legally",
        "Because uploading files violates the Anti-Wiretapping Act"
      ],
      answer: 1,
      explanation: "Uploading a full copyrighted song or movie for free undermines its commercial value and harms the copyright owner's economic rights by reducing potential sales and revenue."
    },
    {
      id: 11,
      topic: "ch5-ip",
      type: "mcq",
      question: "Which of the following is an exception (limitation on copyright) that does NOT constitute copyright infringement when legal conditions are met?",
      choices: [
        "Photocopying an entire textbook to sell to classmates",
        "Using copyrighted materials in court proceedings or for legal advice",
        "Installing cracked commercial software in a computer shop",
        "Uploading a paid e-book to a public website while naming the author"
      ],
      answer: 1,
      explanation: "Limitations on copyright include private/charitable use, proper quotations, news reporting, current events, educational use, school recordings, temporary broadcast recordings, public interest, nonprofit performances, public display, and legal proceedings."
    },
    {
      id: 12,
      topic: "ch5-ip",
      type: "mcq",
      question: "What is the fundamental distinction between Copyright Infringement and Plagiarism?",
      choices: [
        "Copyright infringement is a legal issue; plagiarism is an ethical/academic issue",
        "Copyright infringement applies only to books; plagiarism applies only to code",
        "Copyright infringement is punished by schools; plagiarism is punished by prison",
        "They are identical legal terms under RA 8293"
      ],
      answer: 0,
      explanation: "Copyright infringement falls within the LEGAL aspect (violating exclusive rights), whereas plagiarism falls within the ETHICAL/academic aspect (misrepresenting authorship)."
    },
    {
      id: 13,
      topic: "ch5-ip",
      type: "mcq",
      question: "What does copyright law protect?",
      choices: [
        "Raw abstract ideas and mathematical formulas",
        "The original expression of ideas, not the ideas themselves",
        "Only inventions that have been patented for 7 years",
        "Confidential business secrets only"
      ],
      answer: 1,
      explanation: "Copyright protects the original expression of ideas, not the underlying ideas themselves."
    },
    {
      id: 14,
      topic: "ch5-ip",
      type: "mcq",
      question: "Who defined plagiarism as 'passing off as your own somebody else's ideas or words'?",
      choices: [
        "Supreme Court Justice Isagani Cruz",
        "The Philippine Commission on Women",
        "The Director of IPOPHL",
        "Senator Vicente Sotto III"
      ],
      answer: 0,
      explanation: "Slide 22 cites Supreme Court Justice Isagani Cruz: 'Plagiarism is passing off as your own somebody else's ideas or words.'"
    },
    {
      id: 15,
      topic: "ch5-ip",
      type: "mcq",
      question: "A student uploads an entire copyrighted textbook to a public website without permission, but clearly writes the author's full name on the page. What violation(s) occurred?",
      choices: [
        "Plagiarism only",
        "Copyright infringement only",
        "Both copyright infringement and plagiarism",
        "Neither copyright infringement nor plagiarism"
      ],
      answer: 1,
      explanation: "Scenario 1: Because the student credited the author, there is no plagiarism; however, distributing the copyrighted book without permission is copyright infringement."
    },
    {
      id: 16,
      topic: "ch5-ip",
      type: "mcq",
      question: "A student copies a paragraph from a public-domain literary work (no longer protected by copyright) and submits it as their own writing without citation. What violation(s) occurred?",
      choices: [
        "Copyright infringement only",
        "Plagiarism only",
        "Both copyright infringement and plagiarism",
        "Neither violation, because the work is in the public domain"
      ],
      answer: 1,
      explanation: "Scenario 2: Public-domain works are not protected by copyright, so there is no copyright infringement—but claiming another's writing as your own without attribution is plagiarism."
    },
    {
      id: 17,
      topic: "ch5-ip",
      type: "mcq",
      question: "A student copies substantial portions of a copyrighted programming project without permission and submits the code as their own original capstone project. What violation(s) occurred?",
      choices: [
        "Copyright infringement only",
        "Plagiarism only",
        "Both copyright infringement and plagiarism",
        "Fair use under Section 185"
      ],
      answer: 2,
      explanation: "Scenario 3: Reproducing protected code without authorization infringes copyright, and claiming it as original work commits plagiarism."
    },
    {
      id: 18,
      topic: "ch5-ip",
      type: "tf",
      question: "True or False: If source code is publicly accessible on GitHub, anyone is automatically free to copy, modify, and redistribute it without checking its license.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Publicly accessible GitHub code is still protected by copyright and its specific license terms; proper practice requires complying with the license and acknowledging the original developer."
    },
    {
      id: 19,
      topic: "ch5-ip",
      type: "tf",
      question: "True or False: Acting in good faith (such as accidentally forgetting to cite a source) automatically excuses a student from all liability for plagiarism.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Good faith does NOT automatically excuse plagiarism—unintentional plagiarism can still result in academic penalties, though good faith may be considered when determining the penalty."
    },
    {
      id: 20,
      topic: "ch5-ip",
      type: "mcq",
      question: "What are the two requirements for a Utility Model, and how long is its protection period in the Philippines?",
      choices: [
        "New (novel) and industrially applicable; 7 years from filing date with NO renewal",
        "Creative and artistic; 50 years after the author's death",
        "Confidential and commercially valuable; indefinite duration",
        "Inventive step and non-obvious; 20 years renewable once"
      ],
      answer: 0,
      explanation: "A Utility Model must be new (novel) and industrially applicable, lasts 7 years from the filing date with no renewal, and is registered with IPOPHL."
    },
    {
      id: 21,
      topic: "ch5-ip",
      type: "mcq",
      question: "Why is a Utility Model especially advantageous for small businesses and local industries?",
      choices: [
        "It requires no filing with IPOPHL",
        "It is cheaper, faster, and easier to register than a patent, without needing the same level of inventiveness",
        "It automatically grants worldwide copyright for 70 years",
        "It allows businesses to copy patented foreign inventions freely"
      ],
      answer: 1,
      explanation: "A Utility Model protects new and useful inventions/improvements without requiring a patent's level of inventiveness, making it cheaper, faster, and easier to register."
    },
    {
      id: 22,
      topic: "ch5-ip",
      type: "mcq",
      question: "Under the Research Publication Code of Ethics, what is 'Piecemeal Publication'?",
      choices: [
        "Submitting the exact same manuscript to two journals at once",
        "Unnecessarily dividing one research study into several publications just to inflate publication count",
        "Crediting someone who did not contribute to the study",
        "Presenting a paper at a local university seminar"
      ],
      answer: 1,
      explanation: "Piecemeal publication is unnecessarily splitting a single research study into multiple papers merely to increase the number of published works."
    },
    {
      id: 23,
      topic: "ch5-ip",
      type: "mcq",
      question: "Under the Research Publication Code of Ethics, what is the difference between 'Multiple Submissions' and 'Duplicate Publication'?",
      choices: [
        "Multiple submissions means submitting the same manuscript to multiple journals at the same time; duplicate publication means publishing the same research in different journals without disclosure/approval",
        "Multiple submissions is allowed; duplicate publication is encouraged",
        "Multiple submissions involves co-authors; duplicate publication involves solo authors",
        "They both refer to dividing one paper into smaller parts"
      ],
      answer: 0,
      explanation: "Multiple submissions = sending the same manuscript to several journals simultaneously; Duplicate publication = publishing the same research in different journals without proper disclosure and approval."
    },
    {
      id: 24,
      topic: "ch5-ip",
      type: "mcq",
      question: "According to the Research Publication Code of Ethics, who should be granted authorship credit?",
      choices: [
        "Anyone who provided minor formatting or clerical help",
        "Only those who made significant contributions to the research (while acknowledging other contributors appropriately)",
        "Every member of the department regardless of involvement",
        "Only the person who funded the printing costs"
      ],
      answer: 1,
      explanation: "Authorship credit must be given only to those who made significant contributions; other contributors should be acknowledged appropriately."
    },
    {
      id: 25,
      topic: "ch5-ip",
      type: "tf",
      question: "True or False: Educational use of copyrighted material is always automatically considered fair use without needing to check any legal factors.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Slide 30 explicitly warns: 'Certain limited uses of copyrighted materials may be legally permitted, but educational use is not automatically fair use.'"
    },

    // ==================== CHAPTER 6: FREEDOM OF EXPRESSION & CYBER LIBEL (Q26–Q50) ====================
    {
      id: 26,
      topic: "ch6-libel",
      type: "mcq",
      question: "Under RA 10175 (Cybercrime Prevention Act of 2012), which specific section defines and penalizes Cyber Libel by referencing Article 355 of the Revised Penal Code?",
      choices: [
        "Section 4(c)(4)",
        "Section 4(a)(1)",
        "Section 15",
        "Section 33"
      ],
      answer: 0,
      explanation: "Section 4(c)(4) of RA 10175 covers Cyber Libel—acts of libel under Article 355 of the Revised Penal Code committed through a computer system or similar means."
    },
    {
      id: 27,
      topic: "ch6-libel",
      type: "mcq",
      question: "What does the Latin legal maxim 'Ignorantia legis neminem excusat' mean?",
      choices: [
        "Freedom of speech has no limits",
        "Ignorance of the law excuses no one",
        "No one can be tried twice for the same offense",
        "Truth is always an absolute defense"
      ],
      answer: 1,
      explanation: "Slide 2 highlights 'Ignorantia legis neminem excusat'—ignorance of the law excuses no one."
    },
    {
      id: 28,
      topic: "ch6-libel",
      type: "mcq",
      question: "How is a 'blog' (short for 'weblog') distinguished from a standard 'website'?",
      choices: [
        "A blog displays posts in reverse chronological order and requires frequent updates, while a website is updated less frequently",
        "A blog never uses a domain name, while a website always has a homepage",
        "A blog is strictly for government agencies, while a website is for personal diaries",
        "A blog is legally exempt from cyber libel, while a website is not"
      ],
      answer: 0,
      explanation: "A blog ('weblog') displays posts in reverse chronological order (latest first) and needs frequent updates, whereas a standard website is updated less frequently (though it may include a blog section)."
    },
    {
      id: 29,
      topic: "ch6-libel",
      type: "mcq",
      question: "What are the TWO components of the Scope of Freedom of Expression discussed in Chapter 6?",
      choices: [
        "Freedom from Prior Restraint (Censorship) and Freedom from Punishment",
        "Freedom of Assembly and Freedom of Religion",
        "Absolute Privilege and Qualified Privilege",
        "Discovery of Truth and Chilling Effect"
      ],
      answer: 0,
      explanation: "Slides 7–8 cover the two scopes: (1) Freedom from Prior Restraint or Censorship, and (2) Freedom from Punishment."
    },
    {
      id: 30,
      topic: "ch6-libel",
      type: "mcq",
      question: "When a Facebook group administrator requires approval before members' posts appear, is that a violation of constitutional freedom from prior restraint?",
      choices: [
        "Yes, because all post approvals are unconstitutional censorship",
        "Not necessarily, because the Facebook group administrator is not the government",
        "Yes, unless the group has fewer than 100 members",
        "Only if the post criticizes a private business"
      ],
      answer: 1,
      explanation: "Constitutional freedom from prior restraint protects against GOVERNMENT censorship; a private Facebook group admin moderating posts is not the government."
    },
    {
      id: 31,
      topic: "ch6-libel",
      type: "mcq",
      question: "What are the TWO bases of the guarantee of the right to Freedom of Expression?",
      choices: [
        "Discovery of Truth (free market of ideas) and For Self-Government",
        "Economic Profit and National Security",
        "Prior Restraint and Presumption of Malice",
        "Online Privacy and Commercial Advertising"
      ],
      answer: 0,
      explanation: "Slides 9–10 identify the two bases: (1) Discovery of Truth (free market of an idea) and (2) For Self-Government (allowing citizens to criticize public officials for good governance)."
    },
    {
      id: 32,
      topic: "ch6-libel",
      type: "mcq",
      question: "A person jokingly shouts 'FIRE! FIRE!' inside a crowded movie theater when there is no fire. What principle does this classic example illustrate?",
      choices: [
        "Freedom of expression is absolute in public venues",
        "Freedom of expression is NOT absolute and has limits when it causes harm or danger to others",
        "Spoken words are never punishable under Philippine law",
        "Humor is always protected by qualified privilege"
      ],
      answer: 1,
      explanation: "Slide 11 uses shouting 'FIRE!' in a crowded theater to show that freedom of expression is not absolute—it is limited when it puts others in danger or causes harm."
    },
    {
      id: 33,
      topic: "ch6-libel",
      type: "mcq",
      question: "How does 'Libel' differ from 'Slander' as forms of defamation?",
      choices: [
        "Libel is made through writing, print, radio, movies, or lasting/online media; Slander is oral defamation made through spoken statements",
        "Libel applies only to public officials; Slander applies only to private citizens",
        "Libel is only a civil tort; Slander is always punished by reclusion perpetua",
        "Libel requires malice; Slander requires no third party"
      ],
      answer: 0,
      explanation: "Libel is defamation in lasting/published form (writing, printing, radio, movies, online); Slander (Oral Defamation) is defamation through spoken/oral statements."
    },
    {
      id: 34,
      topic: "ch6-libel",
      type: "mcq",
      question: "Which statement accurately compares Private Individuals and Public Officials regarding criticism and libel?",
      choices: [
        "Public officials have zero protection against knowingly false accusations",
        "Public officials are open to greater public criticism on public matters, but people still cannot freely make knowingly false and defamatory accusations against them",
        "Private individuals cannot file libel cases for online posts",
        "Citizens may never criticize government officials on social media"
      ],
      answer: 1,
      explanation: "Public officials are subject to greater criticism because their actions affect the public, but knowingly spreading false, defamatory accusations (e.g., falsely claiming a mayor stole hospital funds) can still constitute libel."
    },
    {
      id: 35,
      topic: "ch6-libel",
      type: "mcq",
      question: "A resident posts on Facebook: 'Our mayor should improve the public hospital because patients are waiting too long for medical services.' How is this classified?",
      choices: [
        "Cyber libel under RA 10175",
        "Lawful criticism / protected opinion on a public service",
        "Slander per se",
        "Qualified privilege requiring court permission"
      ],
      answer: 1,
      explanation: "Slide 15 uses this exact example as lawful criticism of a public service—whereas falsely accusing the mayor of stealing hospital funds would raise a libel issue."
    },
    {
      id: 36,
      topic: "ch6-libel",
      type: "mcq",
      question: "Under Article 354 of the Revised Penal Code (Presumption of Malice), which two categories are recognized as exceptions (privileged communications)?",
      choices: [
        "Private Communication (made in performance of a duty) and Fair & True Reporting of official proceedings",
        "Anonymous social media posts and viral memes",
        "Commercial advertisements and product reviews",
        "Private group chats and deleted comments"
      ],
      answer: 0,
      explanation: "Article 354 recognizes two exceptions to presumption of malice: (1) Private Communication (e.g., teacher reporting misconduct to principal) and (2) Fair and True Reporting (e.g., journalist honestly reporting a public court hearing)."
    },
    {
      id: 37,
      topic: "ch6-libel",
      type: "mcq",
      question: "How many elements of defamation are listed in Chapter 6, and what are they?",
      choices: [
        "6 elements: Imputation, Publicity, Malice, Identifiable Person, Damage to Reputation, and Written/Online Communication",
        "3 elements: Writing, Internet Access, and Jail Time",
        "4 elements: Purpose, Nature, Amount, and Market Effect",
        "2 elements: Intent and Lack of Consent"
      ],
      answer: 0,
      explanation: "Slide 19 lists all 6 elements: (1) Defamatory Statement/Imputation, (2) Publicity, (3) Malice, (4) Identifiable Person, (5) Damage to Reputation, and (6) Written or Online Communication."
    },
    {
      id: 38,
      topic: "ch6-libel",
      type: "mcq",
      question: "In the Facebook example 'Juan stole our class funds! He is a thief!', posting it on Facebook satisfies which element of defamation?",
      choices: [
        "Publicity (and Online Communication)",
        "Absolute Privilege",
        "Prior Restraint",
        "Chilling Effect"
      ],
      answer: 0,
      explanation: "Posting on Facebook communicates the accusation to other people (Publicity) through an online platform (Online Communication)."
    },
    {
      id: 39,
      topic: "ch6-libel",
      type: "mcq",
      question: "What is the key difference between Absolute Privilege and Qualified Privilege as immunity from libel?",
      choices: [
        "Absolute privilege protects statements in legally protected situations EVEN IF made with malice; Qualified privilege protects statements made in good faith and WITHOUT actual malice",
        "Absolute privilege applies to bloggers; Qualified privilege applies only to senators",
        "Absolute privilege can be lost if malice is proven; Qualified privilege can never be lost",
        "Absolute privilege covers only oral speech; Qualified privilege covers only print"
      ],
      answer: 0,
      explanation: "Absolute privilege (e.g., a senator speaking during a Senate debate) shields liability even with malice; Qualified privilege (e.g., a teacher's honest report to a principal) is lost if bad faith or actual malice is proven."
    },
    {
      id: 40,
      topic: "ch6-libel",
      type: "mcq",
      question: "A senator makes a statement about alleged corruption during a Senate debate. What type of immunity protects this statement?",
      choices: [
        "Qualified Privilege",
        "Absolute Privilege",
        "Fair Use",
        "Double Jeopardy"
      ],
      answer: 1,
      explanation: "Slide 22 gives a senator speaking during a Senate debate as the classic example of Absolute Privilege."
    },
    {
      id: 41,
      topic: "ch6-libel",
      type: "tf",
      question: "True or False: Under Supreme Court rulings, courts may impose a fine instead of imprisonment in appropriate cyber libel cases.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! While a convicted person can face imprisonment or a fine, the Supreme Court confirmed courts may impose a fine instead of imprisonment in appropriate cases."
    },
    {
      id: 42,
      topic: "ch6-libel",
      type: "mcq",
      question: "Under RA 10951, how much was the statutory fine range for libel increased from the original Article 355 amount (₱200–₱6,000)?",
      choices: [
        "₱40,000 – ₱1,200,000",
        "₱100,000 – ₱500,000",
        "₱10,000 – ₱50,000",
        "₱1,000,000 – ₱5,000,000"
      ],
      answer: 0,
      explanation: "Slide 24: RA 10951 increased the fine for libel from ₱200–₱6,000 (original Article 355) to ₱40,000–₱1,200,000."
    },
    {
      id: 43,
      topic: "ch6-libel",
      type: "mcq",
      question: "How does the penalty for Cyber Libel compare to Ordinary Libel?",
      choices: [
        "Cyber libel carries a penalty one degree LOWER than ordinary libel",
        "Cyber libel carries a penalty one degree HIGHER than ordinary libel",
        "Both carry the exact same penalty with no difference",
        "Cyber libel carries only a fine and never imprisonment"
      ],
      answer: 1,
      explanation: "Slide 25: Cyber libel carries a penalty ONE DEGREE HIGHER than ordinary libel."
    },
    {
      id: 44,
      topic: "ch6-libel",
      type: "mcq",
      question: "According to the Chapter 6 comparison table, where is a libel case generally filed?",
      choices: [
        "In the proper Regional Trial Court (RTC)",
        "In the Barangay Hall exclusively",
        "In the Intellectual Property Office (IPOPHL)",
        "In the Department of Trade and Industry (DTI)"
      ],
      answer: 0,
      explanation: "Both ordinary libel (place of first publication or offended party's residence) and cyber libel (offended party's residence) are filed in the proper Regional Trial Court (RTC)."
    },
    {
      id: 45,
      topic: "ch6-libel",
      type: "tf",
      question: "True or False: Simply liking, sharing, or commenting on someone else's defamatory social media post automatically makes you guilty of cyber libel.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Slide 26 explains that simply liking, sharing, or commenting does NOT automatically make a person guilty; the law distinguishes the original author from those who merely react."
    },
    {
      id: 46,
      topic: "ch6-libel",
      type: "mcq",
      question: "What is the 'Chilling Effect' discussed in relation to liking, sharing, and commenting on online posts?",
      choices: [
        "When servers slow down due to too many likes and comments",
        "When people become afraid to express their opinions online because they fear legal punishment",
        "When a court freezes a blogger's bank account",
        "When social media platforms delete inactive accounts"
      ],
      answer: 1,
      explanation: "Slide 26 defines 'Chilling Effect' as people becoming afraid to express their opinions because they fear legal punishment—which is why merely reacting is not automatically criminalized."
    },
    {
      id: 47,
      topic: "ch6-libel",
      type: "mcq",
      question: "Defamation is legally recognized as:",
      choices: [
        "Only an academic policy violation",
        "Both a civil tort and, in some jurisdictions (like the Philippines), a criminal offense",
        "A strict liability product defect",
        "A purely administrative offense for government workers"
      ],
      answer: 1,
      explanation: "Slide 12 states defamation is both a civil tort and, in some jurisdictions, a criminal offense."
    },
    {
      id: 48,
      topic: "ch6-libel",
      type: "mcq",
      question: "A teacher honestly reports suspected student cheating to the school principal in good faith, without actual malice. What protects the teacher from a libel suit?",
      choices: [
        "Qualified Privilege (Private Communication in performance of duty)",
        "Absolute Privilege",
        "Freedom from Prior Restraint",
        "Double Jeopardy"
      ],
      answer: 0,
      explanation: "Slides 17 & 22 cite a teacher's honest report to a principal as an example of Private Communication / Qualified Privilege—though protection is lost if actual malice is proven."
    },
    {
      id: 49,
      topic: "ch6-libel",
      type: "mcq",
      question: "Which element of defamation is satisfied even when the defamatory statement targets a deceased individual or an organization?",
      choices: [
        "Identifiable Person",
        "Prior Restraint",
        "Absolute Privilege",
        "Fair and True Reporting"
      ],
      answer: 0,
      explanation: "Slide 19 specifies that 'Identifiable Person' covers a specific person, organization, or deceased individual who can be identified."
    },
    {
      id: 50,
      topic: "ch6-libel",
      type: "tf",
      question: "True or False: A journalist who honestly reports what transpired during a public court hearing without adding personal accusations is protected under Fair and True Reporting (Article 354).",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 17 gives this exact example of Fair and True Reporting as an exception to the presumption of malice under Article 354."
    },

    // ==================== CHAPTER 7: CYBERCRIME & PHILIPPINE CYBER LAWS (Q51–Q75) ====================
    {
      id: 51,
      topic: "ch7-cyber",
      type: "mcq",
      question: "When was RA 10175 (Cybercrime Prevention Act of 2012) enacted?",
      choices: [
        "September 12, 2012",
        "June 14, 2000",
        "March 27, 2012",
        "May 5, 2000"
      ],
      answer: 0,
      explanation: "RA 10175 (Cybercrime Prevention Act of 2012) was enacted on September 12, 2012."
    },
    {
      id: 52,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Why did the Philippine government fail to prosecute the suspected creator of the May 2000 ILOVEYOU worm?",
      choices: [
        "The worm caused no financial damage outside the Philippines",
        "Existing Philippine laws at the time did not adequately cover computer-related crimes",
        "The Supreme Court declared computer worms to be protected speech",
        "The worm only affected Microsoft Word documents, not email"
      ],
      answer: 1,
      explanation: "The Philippines lacked specific laws penalizing computer-related crimes in May 2000—a legal gap that directly spurred the passage of RA 8792 (E-Commerce Act of 2000) on June 14, 2000."
    },
    {
      id: 53,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Approximately how many computers worldwide were infected by the ILOVEYOU worm (`LOVE-LETTER-FOR-YOU.TXT.vbs`) that spread via Microsoft Outlook?",
      choices: [
        "About 45 million computers",
        "About 500,000 computers",
        "About 2 million computers",
        "About 200 million computers"
      ],
      answer: 0,
      explanation: "Slide 10: The ILOVEYOU worm infected about 45 million computers worldwide, forced institutions like the Pentagon and British Parliament to shut down email systems, and caused billions of dollars in recovery costs."
    },
    {
      id: 54,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What are the penalties under Section 33 of RA 8792 (E-Commerce Act of 2000) for hacking, unauthorized access, or introducing viruses?",
      choices: [
        "Minimum fine of ₱100,000 (up to damage caused) and imprisonment of 6 months to 3 years",
        "Fine of ₱40,000–₱1,200,000 and imprisonment of 12 to 20 years",
        "Fine of ₱500,000 and reclusion perpetua",
        "Community service only, with no imprisonment"
      ],
      answer: 0,
      explanation: "Section 33 of RA 8792 imposes a minimum fine of ₱100,000 (maximum based on damage caused) and imprisonment of 6 months to 3 years."
    },
    {
      id: 55,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Under RA 9995 (Anti-Photo or Video Voyeurism Act of 2009), what are the penalties, and what is the rule on sharing a video that was originally recorded WITH consent?",
      choices: [
        "3 to 7 years imprisonment and ₱100,000–₱500,000 fine; sharing without written consent is STILL illegal even if originally recorded with permission",
        "6 months to 3 years imprisonment; sharing is legal if the original recording was consensual",
        "1 to 6 months imprisonment; only uploading to websites is punished",
        "Fine of ₱20,000 only; original consent waives all future privacy rights"
      ],
      answer: 0,
      explanation: "RA 9995 penalizes 3–7 years imprisonment and ₱100,000–₱500,000 fine, and prohibits distributing intimate recordings without written consent even if originally recorded with permission."
    },
    {
      id: 56,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Which 2009 controversy prompted the enactment of RA 9995 (Anti-Photo or Video Voyeurism Act of 2009), and what happened to Hayden Kho's medical license?",
      choices: [
        "The Katrina Halili and Hayden Kho video scandal (initially pursued under RA 9262); his medical license was revoked in 2009 and restored by the PRC in 2014",
        "The ILOVEYOU virus outbreak; his license was permanently banned in 2000",
        "A Senate cyber libel case; his license was suspended for 30 days",
        "An online banking scam; he was deported in 2009"
      ],
      answer: 0,
      explanation: "Slide 19: The 2009 Katrina Halili–Hayden Kho controversy (initially pursued under RA 9262) led to RA 9995; Hayden Kho's medical license was revoked in 2009 and restored in 2014 by the PRC."
    },
    {
      id: 57,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Under Section 4(a) of RA 9995, what TWO important conditions protect a person against secret recording of private or intimate activities?",
      choices: [
        "Without Consent and Reasonable Expectation of Privacy",
        "Written Contract and Commercial Profit",
        "Public Venue and Malicious Intent",
        "Prior Restraint and Court Approval"
      ],
      answer: 0,
      explanation: "Slide 20: Section 4(a) requires (1) Without Consent and (2) Reasonable Expectation of Privacy (e.g., bedroom or bathroom)."
    },
    {
      id: 58,
      topic: "ch7-cyber",
      type: "tf",
      question: "True or False: Under RA 9995, illegally obtained intimate recordings are generally admissible as evidence in court even without a lawful court order.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Slide 18 states illegally obtained recordings CANNOT be used as court evidence, except when obtained under a lawful court order."
    },
    {
      id: 59,
      topic: "ch7-cyber",
      type: "mcq",
      question: "A student discovers a website security flaw, tests it WITHOUT permission, and then reports it to the university's IT department without intending harm. What type of hacker is this?",
      choices: [
        "Black Hat Hacker",
        "White Hat Hacker",
        "Gray Hat Hacker",
        "Script Kiddie"
      ],
      answer: 2,
      explanation: "Slide 22: Black Hat = malicious, no permission; White Hat = ethical, WITH permission; Gray Hat = accesses/tests WITHOUT permission but without intending harm (usually to report flaws)."
    },
    {
      id: 60,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What are the FOUR elements of Illegal Interception under RA 10175?",
      choices: [
        "Intentional, Through Technical Means, Without Permission, and Non-Public Communication",
        "Bad Faith, Domain Similarity, Without Right, and Profit Motive",
        "Intentional Access, Without Permission, Virus Creation, and System Crash",
        "Publicity, Malice, Identifiable Person, and Online Platform"
      ],
      answer: 0,
      explanation: "Slide 23 lists the 4 elements of Illegal Interception: (1) Intentional, (2) Through Technical Means, (3) Without Permission, and (4) Non-Public Communication."
    },
    {
      id: 61,
      topic: "ch7-cyber",
      type: "mcq",
      question: "How does RA 4200 (Anti-Wiretapping Act of 1965) differ from RA 10175 (Cybercrime Prevention Act of 2012)?",
      choices: [
        "RA 4200 (1965) primarily addresses unauthorized tapping/recording of private conversations (e.g., telephone), while RA 10175 (2012) specifically addresses illegal interception of non-public computer-data transmissions",
        "RA 4200 was repealed completely by RA 10175 in 2012",
        "RA 4200 applies only to foreigners, while RA 10175 applies only to public officials",
        "RA 4200 imposes no imprisonment, while RA 10175 imposes only fines"
      ],
      answer: 0,
      explanation: "Slide 26 contrasts RA 4200 (1965, private phone/conversation wiretapping, 6 mos–6 yrs) with RA 10175 (2012, non-public computer-data interception)."
    },
    {
      id: 62,
      topic: "ch7-cyber",
      type: "mcq",
      question: "A computer virus enters a university network, deletes student records, AND causes the enrollment system to stop working. Which offenses are committed?",
      choices: [
        "Deleting student records = Data Interference; stopping the enrollment system = System Interference",
        "Deleting student records = System Interference; stopping the enrollment system = Data Interference",
        "Both actions are classified strictly as Misuse of Device",
        "Both actions are classified strictly as Cyber-squatting"
      ],
      answer: 0,
      explanation: "Slide 28: A single virus can cause both! Deleting/altering/damaging files = Data Interference; disrupting the computer system's normal operation = System Interference."
    },
    {
      id: 63,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Illegally creating, selling, sharing, or possessing hacking tools, passwords, or access codes intended for cybercrimes constitutes which offense under RA 10175?",
      choices: [
        "Misuse of Device",
        "Illegal Interception",
        "Cyber-squatting",
        "Computer-Related Forgery"
      ],
      answer: 0,
      explanation: "Slide 29 defines Misuse of Device as illegally creating, using, selling, sharing, or possessing hacking tools, programs, passwords, or access codes intended for cybercrimes."
    },
    {
      id: 64,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Dishonestly registering a domain name (e.g., `www.brandofficial.com`) in bad faith to sell it at a high price, mislead visitors, or block the rightful trademark owner is called:",
      choices: [
        "Cyber-squatting",
        "Misuse of Device",
        "Data Interference",
        "Passive Forgery"
      ],
      answer: 0,
      explanation: "Slides 30–32 define Cyber-squatting with 4 main elements: Domain Name Registration, Bad Faith, Similarity to a Protected Name, and Without Legal Right."
    },
    {
      id: 65,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Under Section 4(b) of RA 10175, what are the ONLY THREE Computer-Related Offenses?",
      choices: [
        "Computer-Related Fraud, Computer-Related Forgery, and Computer-Related Identity Theft",
        "Hacking, Cybersex, and Cyber Libel",
        "Data Interference, System Interference, and Cyber-squatting",
        "Software Piracy, Spamming, and Vagrancy"
      ],
      answer: 0,
      explanation: "Slide 33 notes Section 4(b) has only 3 offenses: (1) Computer-Related Fraud, (2) Computer-Related Forgery, and (3) Computer-Related Identity Theft."
    },
    {
      id: 66,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What is the penalty under RA 10175 for Computer-Related Fraud or Computer-Related Identity Theft IF damage occurs (and what if NO damage occurs)?",
      choices: [
        "If damage occurs: 6 years & 1 day to 12 years and/or fine of at least ₱200,000 up to damage incurred; if no damage: one degree lower",
        "If damage occurs: 1 to 30 days arresto menor; if no damage: no penalty",
        "If damage occurs: reclusion perpetua; if no damage: ₱50,000 fine",
        "Flat fine of ₱100,000 regardless of whether damage occurs"
      ],
      answer: 0,
      explanation: "Slides 34 & 37: When damage occurs, imprisonment is 6 years & 1 day to 12 years (prision mayor) and/or fine of at least ₱200,000 up to the damage; if no damage, one degree lower."
    },
    {
      id: 67,
      topic: "ch7-cyber",
      type: "mcq",
      question: "A hacker alters a student's electronic grade without permission, and another person knowingly uses that falsified grade to approve academic honors. Which types of Computer-Related Forgery occurred?",
      choices: [
        "Altering the grade = Active Forgery; knowingly using the falsified grade = Passive Forgery",
        "Altering the grade = Passive Forgery; knowingly using it = Active Forgery",
        "Both are Active Forgery",
        "Neither is forgery because no handwritten signature was copied"
      ],
      answer: 0,
      explanation: "Slide 36: Active Computer-Related Forgery = creating/altering false electronic records; Passive Computer-Related Forgery = knowingly using forged electronic records for fraud."
    },
    {
      id: 68,
      topic: "ch7-cyber",
      type: "mcq",
      question: "In the 3 elements of Illegal Cybersex under RA 10175, why is 'For Favor or Consideration' legally important?",
      choices: [
        "It ensures the provision targets compensated commercial adult activities rather than automatically criminalizing private, consensual intimate video calls between adults",
        "It exempts paid adult websites from Philippine jurisdiction",
        "It requires all online video calls to be licensed by the government",
        "It makes cybersex punishable only by a small administrative fine"
      ],
      answer: 0,
      explanation: "Slides 38–39: The 3 elements are (1) Intentional sexual activity/exhibition, (2) Use of a computer system, and (3) For favor or consideration—distinguishing compensated acts from private consensual communication."
    },
    {
      id: 69,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What did Republic Act No. 10158 (approved March 27, 2012) do regarding Article 202 of the Revised Penal Code?",
      choices: [
        "It decriminalized vagrancy, but did NOT repeal the prostitution offense under Article 202",
        "It repealed both vagrancy and prostitution completely",
        "It increased the penalty for vagrancy to reclusion temporal",
        "It transferred all vagrancy cases to the Cybercrime Prevention Act"
      ],
      answer: 0,
      explanation: "Slide 40: RA 10158 (March 27, 2012) decriminalized vagrancy but explicitly did NOT repeal the prostitution offense under Article 202."
    },
    {
      id: 70,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Under RA 9775 (Anti-Child Pornography Act of 2009), what is the penalty for syndicated child pornography, and why does RA 10175 impose a one-degree higher penalty when a computer system is used?",
      choices: [
        "Reclusion perpetua and ₱2M–₱5M fine; online use causes rapid distribution, wide global accessibility, and difficult removal",
        "Prision correccional and ₱100k fine; computers are more expensive than print",
        "Arresto mayor and ₱40k fine; online offenses are easier to delete",
        "Temporary disqualification only; the internet reduces public harm"
      ],
      answer: 0,
      explanation: "Slides 43–44: Syndicated child pornography carries reclusion perpetua + ₱2M–₱5M fine; online offenses carry a penalty one degree higher because of rapid distribution, wide accessibility, and difficult removal."
    },
    {
      id: 71,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What did the Supreme Court rule regarding the RA 10175 provision punishing Unsolicited Commercial Communication (Spam Messages)?",
      choices: [
        "It declared the spam provision UNCONSTITUTIONAL for violating freedom of expression",
        "It increased the penalty for spam to 12 years imprisonment",
        "It upheld the provision for SMS messages only",
        "It classified spam as a form of cyber-squatting"
      ],
      answer: 0,
      explanation: "Slide 45: The Supreme Court declared the Unsolicited Commercial Communication (spam) provision of RA 10175 unconstitutional for violating freedom of expression."
    },
    {
      id: 72,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What does the constitutional protection against 'Double Jeopardy' guarantee?",
      choices: [
        "A person cannot be tried or placed in jeopardy of punishment again for the same offense after a valid acquittal or conviction",
        "A person accused of cybercrime receives two separate lawyers",
        "A defendant's fine is doubled if they appeal a verdict",
        "Two different courts must try every cybercrime case simultaneously"
      ],
      answer: 0,
      explanation: "Slide 46: Double jeopardy protects a person from being tried again for the same offense after a valid acquittal or conviction (e.g., if acquitted of cyber libel for a Facebook post, you cannot be retried for that same offense)."
    },
    {
      id: 73,
      topic: "ch7-cyber",
      type: "mcq",
      question: "In the Revised Penal Code penalty scale, which penalty matches the duration '12 years and 1 day to 20 years'?",
      choices: [
        "Reclusion Temporal",
        "Prision Mayor",
        "Prision Correccional",
        "Arresto Mayor"
      ],
      answer: 0,
      explanation: "Slide 47: Reclusion Temporal = 12 yrs 1 day to 20 yrs; Prision Mayor = 6 yrs 1 day to 12 yrs; Prision Correccional = 6 mos 1 day to 6 yrs; Arresto Mayor = 1 mo 1 day to 6 mos; Arresto Menor = 1 to 30 days."
    },
    {
      id: 74,
      topic: "ch7-cyber",
      type: "mcq",
      question: "In the Revised Penal Code penalty scale, what is 'Destierro' (6 months and 1 day to 6 years)?",
      choices: [
        "Prohibition from entering certain places",
        "A guarantee to maintain peace",
        "Short-term imprisonment of 1 to 30 days",
        "Severe, long-term imprisonment eligible for pardon after 30 years"
      ],
      answer: 0,
      explanation: "Slide 47 defines Destierro (6 mos & 1 day to 6 yrs) as prohibition from entering certain places."
    },
    {
      id: 75,
      topic: "ch7-cyber",
      type: "tf",
      question: "True or False: When temporary disqualification or suspension is imposed as an accessory penalty, its duration generally follows the duration of the principal penalty.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 48 gives the example: a 5-year principal imprisonment sentence carries a 5-year accessory penalty of temporary disqualification."
    },

    // ==================== CHAPTER 9: ICT LIABILITY, RA 8484 & E-COMMERCE (Q76–Q100) ====================
    {
      id: 76,
      topic: "ch9-liab",
      type: "mcq",
      question: "What is RA 8484, and what should a bona fide credit card holder immediately do if their credit card is lost or stolen?",
      choices: [
        "Access Devices Regulation Act of 1998; immediately report the loss/theft with details to the card issuer to be protected from liability for subsequent fraudulent transactions",
        "Electronic Commerce Act of 2000; wait 30 days for the billing statement before reporting",
        "Anti-Wiretapping Act; file a complaint with IPOPHL",
        "Cybercrime Prevention Act; destroy all receipts and ignore the issuer"
      ],
      answer: 0,
      explanation: "Slide 2: RA 8484 (Access Devices Regulation Act of 1998) protects cardholders; immediately reporting a lost/stolen card protects the bona fide holder from financial liability for fraudulent transactions made after reporting."
    },
    {
      id: 77,
      topic: "ch9-liab",
      type: "mcq",
      question: "Under RA 8484, how is an 'Access Device' defined?",
      choices: [
        "A card, code, account number, PIN, or other identifier used to obtain money, goods, services, or transfer funds",
        "Only physical metal coins and paper bills issued by the central bank",
        "Any computer monitor or keyboard connected to the internet",
        "A written contract for software development"
      ],
      answer: 0,
      explanation: "Slide 2 defines an Access Device as a card, code, account number, PIN, or other identifier used to obtain money, goods, services, or transfer funds."
    },
    {
      id: 78,
      topic: "ch9-liab",
      type: "mcq",
      question: "Which of the following is a prohibited act constituting access device fraud under Section 9 of RA 8484?",
      choices: [
        "Reporting a lost credit card to the bank",
        "Falsifying transaction approval numbers, altering transaction amounts without permission, or disclosing cardholder information without permission",
        "Refusing to accept a credit card when no agreement or signage exists",
        "Paying a merchant using Philippine bills and coins"
      ],
      answer: 1,
      explanation: "Slides 3–4 list 16 prohibited acts under Section 9 of RA 8484, including counterfeiting, unauthorized possession, disclosing cardholder info without permission, falsifying approval numbers, and altering transaction amounts."
    },
    {
      id: 79,
      topic: "ch9-liab",
      type: "tf",
      question: "True or False: Checks and credit cards are legally classified as 'legal tender' in the Philippines.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Slide 5 states Philippine bills and coins are legal tender, whereas checks and credit cards are NOT legal tender (though widely accepted as alternative payment methods)."
    },
    {
      id: 80,
      topic: "ch9-liab",
      type: "mcq",
      question: "Because credit cards are not legal tender, an establishment may generally refuse a valid credit card—EXCEPT under which TWO legal doctrines?",
      choices: [
        "Stipulation Pour Autrui (agreement with card issuer) and Estoppel (advertising/displaying a sign that it accepts the card)",
        "Double Jeopardy and Prior Restraint",
        "Absolute Privilege and Qualified Privilege",
        "Fair Use and Trade Secret"
      ],
      answer: 0,
      explanation: "Slide 6: An establishment cannot unjustifiably refuse a valid credit card if it has an agreement with the issuer (Stipulation Pour Autrui) or displays a sign like 'VISA Accepted Here' (Estoppel)."
    },
    {
      id: 81,
      topic: "ch9-liab",
      type: "mcq",
      question: "A programmer releases software without reasonable testing. Under the three types of legal liability, this is an example of:",
      choices: [
        "Ordinary Negligence (failure to exercise reasonable care)",
        "Strict Liability",
        "Estoppel",
        "Absolute Privilege"
      ],
      answer: 0,
      explanation: "Slide 8: Ordinary Negligence = failure to exercise reasonable care (e.g., releasing software without reasonable testing)."
    },
    {
      id: 82,
      topic: "ch9-liab",
      type: "mcq",
      question: "How does 'Malpractice' differ from 'Strict Liability' in hardware and software liability?",
      choices: [
        "Malpractice is failure to exercise the higher standard of care expected of a professional; Strict Liability holds a party liable for harm caused by a defective product EVEN WITHOUT proof of negligence",
        "Malpractice requires no professional status; Strict Liability applies only to doctors",
        "Malpractice applies only to hardware; Strict Liability applies only to verbal contracts",
        "There is no difference between the two"
      ],
      answer: 0,
      explanation: "Slide 8: Malpractice = failing the higher professional standard of care (e.g., IT consultant on a critical system); Strict Liability = liability for a defective product's harm even without proving negligence."
    },
    {
      id: 83,
      topic: "ch9-liab",
      type: "mcq",
      question: "Which of the following is NOT listed as a common reason for defective software?",
      choices: [
        "Pressure to release products quickly and limited time/budget",
        "Lack of uniform quality/reliability standards and impossibility of testing every scenario",
        "Difficulty complying with different international regulations",
        "Excessive time spent fixing defects before adding new features"
      ],
      answer: 3,
      explanation: "Slide 9 lists quick-release pressure, limited time/budget, lack of uniform standards, international compliance difficulty, and impossibility of testing every scenario. Prioritizing defect fixes actually REDUCES liability (Slide 11)."
    },
    {
      id: 84,
      topic: "ch9-liab",
      type: "mcq",
      question: "In the consequences of hardware and software failure, what are the THREE categories of loss?",
      choices: [
        "Immediate Loss (sales/productivity), Secondary Loss (emergency services/repairs/data recovery), and Long-Term Loss (customer trust/reputation/future profit)",
        "Direct Loss, Indirect Loss, and Criminal Loss",
        "Initial Loss, Software Loss, and Hardware Loss",
        "Legal Loss, Ethical Loss, and Academic Loss"
      ],
      answer: 0,
      explanation: "Slide 10 breaks losses into: Immediate Loss (sales & productivity), Secondary Loss (emergency services, repairs, data recovery), and Long-Term Loss (customer trust, reputation, future profit)."
    },
    {
      id: 85,
      topic: "ch9-liab",
      type: "mcq",
      question: "What is the 'Statute of Frauds', and does it generally cover a Contract for a Piece of Work (such as developing customized software)?",
      choices: [
        "A legal rule requiring certain agreements to be in writing to be enforceable; a Contract for a Piece of Work is generally NOT covered by it (though written agreements are still strongly recommended)",
        "A criminal law punishing credit card fraud; it automatically voids all verbal IT contracts",
        "A copyright rule requiring software registration; it covers all software projects",
        "An encryption standard for online banking; it applies only to B2B sales"
      ],
      answer: 0,
      explanation: "Slides 12–13: The Statute of Frauds requires certain contracts (like a 2-year lease) to be in writing, but a Contract for a Piece of Work is generally NOT covered—verbal agreements may be enforceable if proven, though written contracts are highly recommended."
    },
    {
      id: 86,
      topic: "ch9-liab",
      type: "mcq",
      question: "Under Article 1713 of the Civil Code (Contract for a Piece of Work), what is the relationship between the client and the independent ICT contractor?",
      choices: [
        "There is generally NO employer-employee relationship between the client and the independent contractor",
        "The contractor automatically becomes a permanent employee of the client",
        "The client automatically owns all patents held by the contractor",
        "The contract is invalid unless signed before a judge"
      ],
      answer: 0,
      explanation: "Slide 14: Under Article 1713, a contractor performs a specific task for payment with generally NO employer-employee relationship between the client and the contractor."
    },
    {
      id: 87,
      topic: "ch9-liab",
      type: "mcq",
      question: "Under Article 1715 of the Civil Code, if a developed software system does NOT meet the agreed standards or has defects, what THREE remedies may the client pursue?",
      choices: [
        "(1) Require the contractor to correct the defects, (2) require the contractor to redo the work, or (3) hire another contractor at the original contractor's expense if they fail/refuse to comply",
        "(1) Have the programmer jailed immediately, (2) seize their personal laptop, or (3) revoke their diploma",
        "(1) Cancel all future internet access, (2) file a cyber libel case, or (3) report to IPOPHL",
        "The client has no remedy once development begins"
      ],
      answer: 0,
      explanation: "Slide 15 lists the 3 remedies under Article 1715: require correction, require redoing the work, or hire another contractor at the original contractor's expense."
    },
    {
      id: 88,
      topic: "ch9-liab",
      type: "mcq",
      question: "Under Article 1719 of the Civil Code, accepting a finished system generally removes the developer's liability for defects—EXCEPT in which TWO situations?",
      choices: [
        "Hidden Defects (not reasonably identifiable upon acceptance) and Reservation of Rights (client expressly reserves the right to hold the developer liable)",
        "Verbal Agreements and Free Trial Periods",
        "Ordinary Negligence and B2C Sales",
        "Public-Key Encryption and Open-Source Licensing"
      ],
      answer: 0,
      explanation: "Slide 16 (Article 1719): Acceptance generally extinguishes liability EXCEPT for (1) Hidden Defects (e.g., hidden tuition-calculation bug discovered later) and (2) express Reservation of Rights."
    },
    {
      id: 89,
      topic: "ch9-liab",
      type: "mcq",
      question: "When was RA 8792 (Electronic Commerce Act of 2000) signed into law?",
      choices: [
        "June 14, 2000",
        "September 12, 2012",
        "May 4, 2000",
        "March 27, 2012"
      ],
      answer: 0,
      explanation: "RA 8792 (Electronic Commerce Act of 2000) was signed into law on June 14, 2000."
    },
    {
      id: 90,
      topic: "ch9-liab",
      type: "mcq",
      question: "A person sells their secondhand smartphone directly to another individual online. Which type of e-commerce transaction is this?",
      choices: [
        "Consumer-to-Consumer (C2C)",
        "Business-to-Business (B2B)",
        "Business-to-Consumer (B2C)",
        "Government-to-Citizen (G2C)"
      ],
      answer: 0,
      explanation: "Slide 18: B2B = business to business (supplier); B2C = business to consumer (online store); C2C = individual consumer to individual consumer (secondhand phone sale)."
    },
    {
      id: 91,
      topic: "ch9-liab",
      type: "mcq",
      question: "Which of the following are the FOUR User Authorization and Access Protection methods listed in Chapter 9?",
      choices: [
        "Password Protection, Encrypted Smart Cards, Biometrics, and Firewalls",
        "Plaintext, Ciphertext, Decryption, and Hashing",
        "B2B, B2C, C2C, and EDI",
        "Imprisonment, Fines, Suspension, and Destierro"
      ],
      answer: 0,
      explanation: "Slide 20 lists: Password Protection, Encrypted Smart Cards, Biometrics (e.g., fingerprints), and Firewalls (controls network traffic)."
    },
    {
      id: 92,
      topic: "ch9-liab",
      type: "mcq",
      question: "In the three Basic Requirements of Transaction Security, which requirement ensures that transaction data is NOT altered by illegal or unauthorized means?",
      choices: [
        "Transaction Integrity",
        "Transaction Privacy",
        "Transaction Confidentiality",
        "User Authorization"
      ],
      answer: 0,
      explanation: "Slide 21: Transaction Privacy = prevents unauthorized users from understanding/obtaining private info; Confidentiality = prevents unauthorized disclosure/access; Integrity = ensures data is not altered."
    },
    {
      id: 93,
      topic: "ch9-liab",
      type: "mcq",
      question: "In encryption terminology, what is 'Plaintext' and what is 'Ciphertext'?",
      choices: [
        "Plaintext is the original readable information; Ciphertext is the encrypted, unreadable information",
        "Plaintext is encrypted data; Ciphertext is the decryption password",
        "Plaintext is a public key; Ciphertext is a private key",
        "Plaintext is a printed contract; Ciphertext is an SMS message"
      ],
      answer: 0,
      explanation: "Slide 22: Plaintext = original readable info; Ciphertext = encrypted unreadable info; Decryption = converting back to readable form; Encryption Key = value used to encrypt/decrypt."
    },
    {
      id: 94,
      topic: "ch9-liab",
      type: "mcq",
      question: "How does Secret-Key Encryption (Symmetric Encryption) work?",
      choices: [
        "Both the sender and receiver use the SAME shared secret key to encrypt and decrypt, and both must keep it confidential",
        "The sender encrypts with a public key and the receiver decrypts with a private key",
        "No key is needed to decrypt the ciphertext",
        "Only the sender knows the key and never shares it"
      ],
      answer: 0,
      explanation: "Slides 23 & 25: Symmetric (Secret-Key) encryption uses ONE shared secret key for both encryption and decryption, which both parties must keep confidential."
    },
    {
      id: 95,
      topic: "ch9-liab",
      type: "mcq",
      question: "In Public-Key Encryption (Asymmetric Encryption), which key does the sender use to encrypt the message, and which key does the receiver use to decrypt it?",
      choices: [
        "Sender encrypts with the receiver's PUBLIC key; receiver decrypts with their own PRIVATE key",
        "Sender encrypts with the receiver's PRIVATE key; receiver decrypts with the PUBLIC key",
        "Both use the same shared secret key",
        "Sender encrypts with their own password; receiver decrypts with a firewall"
      ],
      answer: 0,
      explanation: "Slides 24–25: In asymmetric encryption, the sender encrypts using the receiver's public key, and the receiver decrypts using their confidential private key."
    },
    {
      id: 96,
      topic: "ch9-liab",
      type: "mcq",
      question: "What is a 'Digital Signature', and what are its primary functions?",
      choices: [
        "A cryptographic mechanism that verifies the sender's identity, confirms message authenticity, and helps detect whether a document has been altered or tampered with",
        "A scanned photo of a handwritten signature pasted into a Word document",
        "A username and password used to log into a Wi-Fi router",
        "A physical seal stamped by IPOPHL on utility models"
      ],
      answer: 0,
      explanation: "Slide 26: A digital signature is a cryptographic mechanism used to verify sender identity, authenticity, and integrity (detecting tampering) of electronic documents."
    },
    {
      id: 97,
      topic: "ch9-liab",
      type: "mcq",
      question: "What does Article 1356 of the Civil Code state regarding the form of contracts?",
      choices: [
        "Contracts are generally valid regardless of form, provided all essential legal requirements are present (though specific legal form requirements must be followed when prescribed)",
        "All contracts must be notarized on paper to be valid",
        "Electronic contracts are never valid under the Civil Code",
        "Verbal contracts are illegal in the Philippines"
      ],
      answer: 0,
      explanation: "Slide 27 cites Article 1356: Contracts are generally valid regardless of form when essential legal requirements are met, subject to specific legal form requirements."
    },
    {
      id: 98,
      topic: "ch9-liab",
      type: "tf",
      question: "True or False: Under the Rules on Electronic Evidence, text messages may be admissible as evidence in court.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 28 confirms text messages may be admitted as evidence under the Rules on Electronic Evidence, subject to applicable requirements."
    },
    {
      id: 99,
      topic: "ch9-liab",
      type: "mcq",
      question: "What is an 'Ephemeral Electronic Communication' (such as certain text messages or phone calls), and how may it be proven in court?",
      choices: [
        "Electronic communication whose evidence is not recorded or retained; proven by the testimony of a participant or someone with personal knowledge of the communication",
        "An encrypted government file; proven only by a firewall log",
        "A published blog post; proven only by a notary public",
        "A deleted virus; proven only by a white hat hacker"
      ],
      answer: 0,
      explanation: "Slide 28: Ephemeral electronic communications (not recorded or retained) may be proven through the testimony of a participant or a person with personal knowledge."
    },
    {
      id: 100,
      topic: "ch9-liab",
      type: "tf",
      question: "True or False: Under RA 8792, electronic documents and electronic signatures may have the same legal effect as paper documents and handwritten signatures.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 27 confirms RA 8792 gives electronic documents and signatures legal recognition equivalent to paper documents and handwritten signatures, subject to legal conditions."
    },

    // ==================== ADDITIONAL GRANULAR MCQs (Q101–Q105) ====================
    {
      id: 101,
      topic: "ch7-cyber",
      type: "mcq",
      question: "What are the penalties under RA 4200 (Anti-Wiretapping Act of 1965) for unauthorized listening, interception, or recording of private conversations?",
      choices: [
        "Imprisonment of 6 months to 6 years; perpetual absolute disqualification for public officials; possible deportation for foreign nationals",
        "Imprisonment of 1 to 30 days and a ₱5,000 fine only",
        "Imprisonment of 12 to 20 years and a ₱2,000,000 fine",
        "Fine of ₱40,000–₱1,200,000 with no imprisonment"
      ],
      answer: 0,
      explanation: "Ch. 7, Slide 25: RA 4200 imposes 6 months to 6 years imprisonment, perpetual absolute disqualification from public office for public officials, and possible deportation for foreign nationals."
    },
    {
      id: 102,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Which of the following lists ALL FIVE specific acts included under Data Interference (RA 10175)?",
      choices: [
        "Alteration, Damaging, Deletion, Deterioration, and Introducing Viruses",
        "Copying, Selling, Uploading, Streaming, and Downloading",
        "Phishing, Spamming, Stalking, Libel, and Vagrancy",
        "Encryption, Decryption, Hashing, Signing, and Filtering"
      ],
      answer: 0,
      explanation: "Ch. 7, Slide 27 lists the 5 acts of Data Interference: Alteration, Damaging, Deletion, Deterioration, and Introducing Viruses."
    },
    {
      id: 103,
      topic: "ch7-cyber",
      type: "mcq",
      question: "Under Section 15 of RA 9775 (Anti-Child Pornography Act of 2009), what is the prescribed penalty for PRODUCING or creating prohibited child sexual exploitation materials (before applying RA 10175's higher online penalty)?",
      choices: [
        "17 years, 4 months and 1 day to 20 years imprisonment and ₱1 million–₱2 million fine",
        "14 years, 8 months and 1 day to 17 years and 4 months and ₱750,000–₱1 million fine",
        "12 years and 1 day to 14 years and 8 months and ₱500,000–₱700,000 fine",
        "6 months to 3 years imprisonment and ₱100,000 fine"
      ],
      answer: 0,
      explanation: "Ch. 7, Slide 43: Producing = 17y4m1d–20y + ₱1M–₱2M; Distributing/selling = 14y8m1d–17y4m + ₱750k–₱1M; Possessing w/ intent to distribute = 12y1d–14y8m + ₱500k–₱700k; Syndicated = reclusion perpetua + ₱2M–₱5M."
    },
    {
      id: 104,
      topic: "ch9-liab",
      type: "mcq",
      question: "Which of the following is recommended in Chapter 9 as a way to REDUCE hardware and software liability?",
      choices: [
        "Conduct reasonable testing, establish quality standards, prioritize fixing defects over adding new features, and provide better support",
        "Release products as quickly as possible before testing to beat competitors",
        "Avoid written contracts and rely purely on verbal agreements",
        "Disable firewalls and password protection to simplify user access"
      ],
      answer: 0,
      explanation: "Ch. 9, Slide 11 lists 5 ways to reduce liability: conduct reasonable/adequate testing, establish quality standards, prioritize fixing defects over adding new features, provide better technical/customer support, and exercise reasonable care."
    },
    {
      id: 105,
      topic: "ch9-liab",
      type: "mcq",
      question: "In E-Commerce Security, what are the TWO major security concerns, and how does Transaction Privacy differ from Transaction Confidentiality?",
      choices: [
        "User Authorization & Data/Transaction Security; Privacy prevents unauthorized users from understanding/obtaining private info, while Confidentiality prevents unauthorized disclosure or access",
        "Speed & Cost; Privacy and Confidentiality are unrelated to e-commerce",
        "Hardware & Software; Privacy applies only to B2B and Confidentiality only to C2C",
        "Legal Tender & Estoppel; Privacy prevents alteration while Confidentiality encrypts passwords"
      ],
      answer: 0,
      explanation: "Ch. 9, Slides 19 & 21: Two major concerns are User Authorization and Data/Transaction Security. Privacy prevents unauthorized users from understanding/obtaining private info; Confidentiality prevents unauthorized disclosure/access; Integrity prevents alteration."
    },

    // ==================== MODIFIED TRUE OR FALSE (Q106–Q115) ====================
    {
      id: 106,
      topic: "ch5-ip",
      type: "mtf",
      question: "Plagiarism can still occur even when <u>permission</u> to use the material has been granted by the original author.",
      underlined: "permission",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Ch. 5, Slide 24–25: Permission does not replace proper attribution—failing to credit the source is still plagiarism even if permission was granted."
    },
    {
      id: 107,
      topic: "ch5-ip",
      type: "mtf",
      question: "A student uses a short quotation from a research article, properly cites the author, and uses it within fair use. This scenario is an example of <u>copyright infringement</u>.",
      underlined: "copyright infringement",
      isTrue: false,
      acceptedAnswers: ["neither", "neither copyright infringement nor plagiarism", "no violation", "neither violation", "fair use"],
      correctReplacement: "neither copyright infringement nor plagiarism",
      explanation: "FALSE — Replace with 'neither copyright infringement nor plagiarism'. Ch. 5, Slide 28 (Scenario 4): Proper citation prevents plagiarism and fair use provides a legal exception."
    },
    {
      id: 108,
      topic: "ch5-ip",
      type: "mtf",
      question: "In the Philippines, a Utility Model registered with IPOPHL is protected for <u>20 years</u> from the filing date with no renewal.",
      underlined: "20 years",
      isTrue: false,
      acceptedAnswers: ["7 years", "seven years", "7"],
      correctReplacement: "7 years",
      explanation: "FALSE — Replace with '7 years'. Ch. 5, Slide 33: A Utility Model is protected for 7 years from the filing date, with no renewal."
    },
    {
      id: 109,
      topic: "ch5-ip",
      type: "mtf",
      question: "Under the Research Publication Code of Ethics, researchers should avoid presenting the same research at multiple major conferences without properly <u>disclosing</u> previous presentations.",
      underlined: "disclosing",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Ch. 5, Slide 35 (Guideline #6): Researchers must avoid presenting the same research at multiple major conferences without properly disclosing previous presentations."
    },
    {
      id: 110,
      topic: "ch6-libel",
      type: "mtf",
      question: "Ordinary libel cases are generally filed in the proper Regional Trial Court (RTC) based on the <u>place of first publication or the offended party's residence</u>.",
      underlined: "place of first publication or the offended party's residence",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Ch. 6, Slide 25: Ordinary libel is filed in the RTC of the place of first publication or offended party's residence (while cyber libel is filed in the RTC of the offended party's residence)."
    },
    {
      id: 111,
      topic: "ch6-libel",
      type: "mtf",
      question: "Under RA 10951, the fine for libel was increased from ₱200–₱6,000 to <u>₱100,000–₱500,000</u>.",
      underlined: "₱100,000–₱500,000",
      isTrue: false,
      acceptedAnswers: ["40000 to 1200000", "40000 - 1200000", "p40000 - p1200000", "40,000 - 1,200,000", "₱40,000 - ₱1,200,000", "₱40,000–₱1,200,000", "40000-1200000"],
      correctReplacement: "₱40,000 – ₱1,200,000",
      explanation: "FALSE — Replace with '₱40,000 – ₱1,200,000'. (₱100,000–₱500,000 is the fine range under RA 9995 Anti-Photo/Video Voyeurism Act.)"
    },
    {
      id: 112,
      topic: "ch7-cyber",
      type: "mtf",
      question: "In the Revised Penal Code penalty scale, <u>Arresto Mayor</u> carries a duration of 1 day to 30 days.",
      underlined: "Arresto Mayor",
      isTrue: false,
      acceptedAnswers: ["arresto menor"],
      correctReplacement: "Arresto Menor",
      explanation: "FALSE — Replace with 'Arresto Menor'. Ch. 7, Slide 47: Arresto Menor = 1 day to 30 days; Arresto Mayor = 1 month and 1 day to 6 months."
    },
    {
      id: 113,
      topic: "ch7-cyber",
      type: "mtf",
      question: "Under the Revised Penal Code, <u>Prision Correccional</u> carries a duration of 6 months and 1 day to 6 years.",
      underlined: "Prision Correccional",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Ch. 7, Slide 47: Prision Correccional (as well as Suspension and Destierro) has a duration of 6 months and 1 day to 6 years."
    },
    {
      id: 114,
      topic: "ch9-liab",
      type: "mtf",
      question: "In <u>Symmetric Encryption</u>, the sender encrypts a message using the receiver's public key and the receiver decrypts it using their private key.",
      underlined: "Symmetric Encryption",
      isTrue: false,
      acceptedAnswers: ["asymmetric encryption", "public-key encryption", "public key encryption", "asymmetric"],
      correctReplacement: "Asymmetric Encryption (Public-Key Encryption)",
      explanation: "FALSE — Replace with 'Asymmetric Encryption' (or 'Public-Key Encryption'). Symmetric encryption uses one shared secret key for both encryption and decryption."
    },
    {
      id: 115,
      topic: "ch9-liab",
      type: "mtf",
      question: "Under Article 1719 of the Civil Code, a developer may still be held liable even after the client accepts the finished system if there are <u>hidden defects</u>.",
      underlined: "hidden defects",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Ch. 9, Slide 16: Acceptance generally removes developer liability EXCEPT for (1) Hidden Defects and (2) express Reservation of Rights."
    },

    // ==================== IDENTIFICATION (Q116–Q130) ====================
    {
      id: 116,
      topic: "ch5-ip",
      type: "id",
      question: "Identify the Republic Act number (or full title) of the Intellectual Property Code of the Philippines.",
      acceptedAnswers: ["ra 8293", "republic act 8293", "republic act no 8293", "8293", "intellectual property code of the philippines"],
      correctDisplay: "RA 8293 (Intellectual Property Code of the Philippines)",
      explanation: "Ch. 5, Slide 2 & 19: Republic Act No. 8293 is the Intellectual Property Code of the Philippines."
    },
    {
      id: 117,
      topic: "ch5-ip",
      type: "id",
      question: "Identify the process of converting a compiled computer program into human-readable code to understand how it works (may be fair use for interoperability).",
      acceptedAnswers: ["decompilation"],
      correctDisplay: "Decompilation",
      explanation: "Ch. 5, Slide 10: Decompilation converts compiled code into human-readable code and may qualify as fair use for interoperability."
    },
    {
      id: 118,
      topic: "ch5-ip",
      type: "id",
      question: "Identify the Supreme Court Justice who defined plagiarism as 'passing off as your own somebody else's ideas or words.'",
      acceptedAnswers: ["isagani cruz", "justice isagani cruz", "supreme court justice isagani cruz"],
      correctDisplay: "Justice Isagani Cruz",
      explanation: "Ch. 5, Slide 22 quotes Supreme Court Justice Isagani Cruz."
    },
    {
      id: 119,
      topic: "ch5-ip",
      type: "id",
      question: "Identify the unethical research practice of unnecessarily dividing one research study into several publications just to increase publication count.",
      acceptedAnswers: ["piecemeal publication", "piecemeal"],
      correctDisplay: "Piecemeal Publication",
      explanation: "Ch. 5, Slide 35 (Guideline #3): Piecemeal publication is unnecessarily splitting one study into multiple papers to inflate publication numbers."
    },
    {
      id: 120,
      topic: "ch6-libel",
      type: "id",
      question: "Identify the Latin legal maxim cited in Chapter 6 that means 'ignorance of the law excuses no one.'",
      acceptedAnswers: ["ignorantia legis neminem excusat"],
      correctDisplay: "Ignorantia legis neminem excusat",
      explanation: "Ch. 6, Slide 2: 'Ignorantia legis neminem excusat' — ignorance of the law excuses no one."
    },
    {
      id: 121,
      topic: "ch6-libel",
      type: "id",
      question: "Identify the form of defamation made through spoken or oral statements (also legally known as Oral Defamation).",
      acceptedAnswers: ["slander", "oral defamation"],
      correctDisplay: "Slander (Oral Defamation)",
      explanation: "Ch. 6, Slide 13: Slander is defamation committed through spoken or oral statements."
    },
    {
      id: 122,
      topic: "ch6-libel",
      type: "id",
      question: "Identify the term for the effect where people become afraid to express their opinions online because they fear legal punishment (such as for merely liking or sharing posts).",
      acceptedAnswers: ["chilling effect"],
      correctDisplay: "Chilling Effect",
      explanation: "Ch. 6, Slide 26: Automatically punishing reactions (liking/sharing/commenting) causes a 'Chilling Effect' on freedom of expression."
    },
    {
      id: 123,
      topic: "ch7-cyber",
      type: "id",
      question: "Identify the Philippine law (RA number or title) enacted in 2009 that criminalizes unauthorized recording, sharing, or uploading of intimate photos or videos without consent.",
      acceptedAnswers: ["ra 9995", "republic act 9995", "9995", "anti-photo or video voyeurism act of 2009", "anti photo or video voyeurism act of 2009", "anti-photo and video voyeurism act of 2009", "anti photo or video voyeurism act"],
      correctDisplay: "RA 9995 (Anti-Photo or Video Voyeurism Act of 2009)",
      explanation: "Ch. 7, Slide 16: RA 9995 is the Anti-Photo or Video Voyeurism Act of 2009."
    },
    {
      id: 124,
      topic: "ch7-cyber",
      type: "id",
      question: "Identify the RA 10175 offense of repeatedly using online platforms to monitor, threaten, harass, or intimidate another person.",
      acceptedAnswers: ["cyberstalking", "cyber stalking"],
      correctDisplay: "Cyberstalking",
      explanation: "Ch. 7, Slide 7 defines Cyberstalking as repeatedly using online platforms to monitor, threaten, harass, or intimidate another person."
    },
    {
      id: 125,
      topic: "ch7-cyber",
      type: "id",
      question: "Identify the RA 10175 offense of dishonestly registering or acquiring a domain name in bad faith similar to another person's name or trademark.",
      acceptedAnswers: ["cyber-squatting", "cybersquatting", "cyber squatting"],
      correctDisplay: "Cyber-squatting",
      explanation: "Ch. 7, Slides 30–32 define Cyber-squatting as bad-faith registration/acquisition of a domain name similar to a protected name or trademark."
    },
    {
      id: 126,
      topic: "ch7-cyber",
      type: "id",
      question: "Identify the constitutional protection that prevents a person from being tried again for the same offense after a valid acquittal or conviction.",
      acceptedAnswers: ["double jeopardy"],
      correctDisplay: "Double Jeopardy",
      explanation: "Ch. 7, Slide 46: Double jeopardy protects a person against being placed in jeopardy of punishment again for the same offense."
    },
    {
      id: 127,
      topic: "ch7-cyber",
      type: "id",
      question: "Identify the severe, long-term imprisonment penalty in the Revised Penal Code where a convict may be considered for pardon after 30 years (not automatically).",
      acceptedAnswers: ["reclusion perpetua"],
      correctDisplay: "Reclusion Perpetua",
      explanation: "Ch. 7, Slide 47: Reclusion Perpetua is severe, long-term imprisonment eligible for consideration for pardon after 30 years."
    },
    {
      id: 128,
      topic: "ch9-liab",
      type: "id",
      question: "Identify the Philippine law (RA number or title) known as the Access Devices Regulation Act of 1998.",
      acceptedAnswers: ["ra 8484", "republic act 8484", "8484", "access devices regulation act of 1998", "access devices regulation act"],
      correctDisplay: "RA 8484 (Access Devices Regulation Act of 1998)",
      explanation: "Ch. 9, Slide 2: RA 8484 is the Access Devices Regulation Act of 1998."
    },
    {
      id: 129,
      topic: "ch9-liab",
      type: "id",
      question: "Identify the legal doctrine preventing an establishment from unjustifiably refusing a valid credit card after it advertises or displays a 'VISA Accepted Here' sign.",
      acceptedAnswers: ["estoppel"],
      correctDisplay: "Estoppel",
      explanation: "Ch. 9, Slide 6: Displaying a sign stating it accepts such credit cards binds the establishment under Estoppel (while an issuer agreement binds it under Stipulation Pour Autrui)."
    },
    {
      id: 130,
      topic: "ch9-liab",
      type: "id",
      question: "Identify the type of electronic communication (such as certain text messages or phone calls) whose evidence is not recorded or retained, and is proven through testimony of a participant or someone with personal knowledge.",
      acceptedAnswers: ["ephemeral electronic communication", "ephemeral electronic communications", "ephemeral communication"],
      correctDisplay: "Ephemeral Electronic Communication",
      explanation: "Ch. 9, Slide 28: Ephemeral Electronic Communication refers to unrecorded/unretained electronic communications proven by testimony of a participant or person with personal knowledge."
    }
  ],

  flashcards: [
    // Ch. 5 (9 cards)
    { topic: "ch5-ip", front: "RA 8293 Sec. 178 — Copyright Ownership Rules", back: "• 178.1 Individual: Original author automatically owns copyright.\n• 178.2 Joint: Co-owners share copyright (or own separable parts individually).\n• 178.3(a) Employment: Employee owns copyright if created OUTSIDE regular job duties, even using employer's equipment." },
    { topic: "ch5-ip", front: "Commissioned Work vs. Employer-Employee", back: "• With Employer-Employee: Employer owns work & copyright (if within regular duties).\n• Commissioned (NO employer-employee): Client owns the commissioned work, but PROGRAMMER retains copyright unless a written agreement transfers it." },
    { topic: "ch5-ip", front: "Backup Copy Rule for Computer Programs (RA 8293)", back: "Lawful owner may make ONE (1) backup copy without permission when necessary for:\n1. Program Use\n2. Backup & Archival\n(Not allowed to distribute/sell copies.)" },
    { topic: "ch5-ip", front: "Trade Secret — 4 Elements & Conditions", back: "1. Confidentiality (not public)\n2. Competitive Advantage / commercial value from secrecy\n3. Protection (reasonable efforts to keep secret)\n4. Proprietary source codes may qualify if all conditions are met." },
    { topic: "ch5-ip", front: "Decompilation & Fair Use (RA 8293)", back: "Converting compiled code into human-readable code. May qualify as fair use when necessary for INTEROPERABILITY with an independently developed program—does NOT allow copying/stealing code." },
    { topic: "ch5-ip", front: "4 Factors of Fair Use (Sec. 185, RA 8293)", back: "1. Purpose & character of use (education, research vs. commercial)\n2. Nature of copyrighted work (factual > creative)\n3. Amount & substantiality used\n4. Effect on market value" },
    { topic: "ch5-ip", front: "Copyright Infringement vs. Plagiarism", back: "• Copyright Infringement = LEGAL violation (unauthorized use of protected expression; credit alone doesn't make it legal).\n• Plagiarism = ETHICAL/academic violation (Justice Isagani Cruz: 'passing off as your own somebody else's ideas or words'; permission doesn't replace attribution; good faith doesn't automatically excuse it)." },
    { topic: "ch5-ip", front: "Utility Model (IPOPHL)", back: "• Protects new & useful inventions/improvements (less inventiveness than a patent)\n• Requirements: New (novel) + Industrially applicable\n• Duration: 7 years from filing date, NO renewal\n• Cheaper, faster, easier to register with IPOPHL." },
    { topic: "ch5-ip", front: "Research Publication Code of Ethics (7 Guidelines)", back: "1. No Multiple Submissions (same manuscript to multiple journals at once)\n2. No Duplicate Publication\n3. No Piecemeal Publication (splitting 1 study to inflate count)\n4. Proper Authorship (significant contributors only)\n5. Respect Copyright\n6. Disclose prior Conference Presentations\n7. Ethical Conduct & IRB compliance" },

    // Ch. 6 (9 cards)
    { topic: "ch6-libel", front: "Cyber Libel Legal Basis & Latin Maxim", back: "• RA 10175, Section 4(c)(4) referencing Article 355 of the Revised Penal Code, committed via a computer system.\n• Maxim: 'Ignorantia legis neminem excusat' (Ignorance of the law excuses no one)." },
    { topic: "ch6-libel", front: "Blog (Weblog) vs. Website", back: "• Blog: Reverse chronological order (latest first), frequent updates, views on a subject.\n• Website: Collection of related pages under one domain, updated LESS frequently, may contain a blog section." },
    { topic: "ch6-libel", front: "Scope & Bases of Freedom of Expression", back: "• 2 Scopes: (1) Freedom from Prior Restraint/Censorship (government only—not FB group admins), (2) Freedom from Punishment.\n• 2 Bases: (1) Discovery of Truth (free market of ideas), (2) For Self-Government.\n• NOT absolute (e.g., shouting 'FIRE!' in a crowded theater)." },
    { topic: "ch6-libel", front: "Libel vs. Slander", back: "• Libel: Defamation in lasting/published form (writing, print, radio, movies, online).\n• Slander: Oral Defamation (spoken statements)." },
    { topic: "ch6-libel", front: "6 Elements of Defamation", back: "1. Defamatory Statement (Imputation)\n2. Publicity\n3. Malice\n4. Identifiable Person (incl. org or deceased)\n5. Damage to Reputation\n6. Written or Online Communication" },
    { topic: "ch6-libel", front: "Article 354 Exceptions (Presumption of Malice)", back: "1. Private Communication (made in performance of a duty, e.g., teacher reporting to principal)\n2. Fair and True Reporting (e.g., journalist honestly reporting a public court hearing)" },
    { topic: "ch6-libel", front: "Absolute Privilege vs. Qualified Privilege", back: "• Absolute Privilege: Protected EVEN WITH malice (e.g., senator during Senate debate).\n• Qualified Privilege: Protected when made in good faith WITHOUT actual malice (lost if malice/bad faith is proven)." },
    { topic: "ch6-libel", front: "Libel Fines (Art. 355 vs. RA 10951) & Cyber Libel Penalty", back: "• Original Art. 355 fine: ₱200 – ₱6,000\n• RA 10951 fine: ₱40,000 – ₱1,200,000\n• Cyber Libel penalty: ONE DEGREE HIGHER than ordinary libel (filed in RTC of offended party's residence; SC allows fine instead of jail in appropriate cases)." },
    { topic: "ch6-libel", front: "Liking/Sharing/Commenting & Chilling Effect", back: "Simply liking, sharing, or commenting does NOT automatically make someone guilty of cyber libel (law distinguishes original author from reactors). Punishing reactors causes a CHILLING EFFECT (fear of expressing opinions online)." },

    // Ch. 7 (9 cards)
    { topic: "ch7-cyber", front: "ILOVEYOU Worm (May 2000) & Legislative Result", back: "• May 4–5, 2000 (`LOVE-LETTER-FOR-YOU.TXT.vbs` via Microsoft Outlook)\n• Infected ~45M computers; shut down Pentagon & British Parliament email\n• Creator NOT prosecuted due to legal gap → led to RA 8792 (E-Commerce Act, June 14, 2000)." },
    { topic: "ch7-cyber", front: "RA 8792 Section 33 Penalties & Covered Acts", back: "• Penalties: Min ₱100,000 fine (up to damage) + 6 months to 3 years imprisonment.\n• Acts: Hacking, Data Theft, Data Alteration, Data Destruction, Spreading Computer Viruses." },
    { topic: "ch7-cyber", front: "RA 9995 — Anti-Photo or Video Voyeurism Act of 2009", back: "• Prompted by 2009 Katrina Halili–Hayden Kho case (PRC revoked license 2009, restored 2014).\n• Penalties: 3–7 years jail + ₱100,000–₱500,000 fine.\n• Sec. 4(a) conditions: (1) Without Consent, (2) Reasonable Expectation of Privacy.\n• Sharing without written consent is illegal EVEN IF recorded with permission; illegal recordings are inadmissible." },
    { topic: "ch7-cyber", front: "3 Types of Hackers", back: "• Black Hat: Malicious, NO permission (steal/damage).\n• White Hat: Ethical, WITH permission (improve security).\n• Gray Hat: NO permission, but no malicious intent (finds & reports flaws)." },
    { topic: "ch7-cyber", front: "6 Constitutional CIA Cybercrime Offenses (RA 10175)", back: "1. Illegal Access (Hacking)\n2. Illegal Interception (4 elements; cf. RA 4200 Anti-Wiretapping 1965)\n3. Data Interference (alter/damage/delete files)\n4. System Interference (disrupt system operation)\n5. Misuse of Device (hacking tools/passwords)\n6. Cyber-squatting (bad-faith domain registration)" },
    { topic: "ch7-cyber", front: "3 Computer-Related Offenses (Sec. 4(b), RA 10175)", back: "1. Computer-Related Fraud (6y1d–12y &/or ≥₱200k if damage; 1 degree lower if no damage)\n2. Computer-Related Forgery (Active = creating/altering; Passive = knowingly using)\n3. Computer-Related Identity Theft (same penalty scale as fraud)" },
    { topic: "ch7-cyber", front: "Content-Related Offenses (Cybersex, Child Porn, Spam)", back: "• Cybersex: 3 elements—intentional sexual activity, computer system, FOR FAVOR OR CONSIDERATION.\n• Child Pornography: RA 9775 (syndicated = reclusion perpetua + ₱2M–₱5M); 1 degree higher online.\n• Spam (Unsolicited Commercial Comm.): Declared UNCONSTITUTIONAL by SC (freedom of expression)." },
    { topic: "ch7-cyber", front: "Vagrancy (RA 10158) & Double Jeopardy", back: "• RA 10158 (March 27, 2012): Decriminalized vagrancy under Art. 202 RPC, but did NOT repeal prostitution.\n• Double Jeopardy: Constitutional protection against being tried again for the same offense after valid acquittal/conviction." },
    { topic: "ch7-cyber", front: "Revised Penal Code Penalty Scale & Accessory Penalty", back: "• Reclusion Perpetua (severe; pardon after 30y possible)\n• Reclusion Temporal: 12y1d–20y\n• Prision Mayor / Temp. Disq.: 6y1d–12y\n• Prision Correccional / Suspension / Destierro: 6m1d–6y\n• Arresto Mayor: 1m1d–6m | Arresto Menor: 1–30d\n• Accessory penalty duration generally follows principal penalty." },

    // Ch. 9 (9 cards)
    { topic: "ch9-liab", front: "RA 8484 — Access Devices Regulation Act of 1998", back: "• Regulates access devices (card, code, account #, PIN) & protects bona fide credit card holders.\n• Lost/stolen card: Immediately report to issuer with details → protects holder from liability for later fraudulent charges.\n• Section 9 lists 16 prohibited acts of access device fraud." },
    { topic: "ch9-liab", front: "Legal Tender & Refusing Credit Cards", back: "• Bills & coins = legal tender. Checks & credit cards = NOT legal tender.\n• Establishments may refuse a valid credit card EXCEPT under:\n  1. Stipulation Pour Autrui (agreement with card issuer)\n  2. Estoppel (displays 'VISA Accepted Here' sign)" },
    { topic: "ch9-liab", front: "3 Types of Hardware/Software Legal Liability", back: "1. Ordinary Negligence: Failure to exercise reasonable care (e.g., no testing).\n2. Malpractice: Failure to meet higher professional standard of care.\n3. Strict Liability: Liable for defective product harm EVEN WITHOUT proof of negligence." },
    { topic: "ch9-liab", front: "3 Consequences of Hardware/Software Failure", back: "1. Immediate Loss: Lost sales & productivity.\n2. Secondary Loss: Emergency services, repairs, data recovery.\n3. Long-Term Loss: Lost customer trust, reputation, future profit." },
    { topic: "ch9-liab", front: "Statute of Frauds & Civil Code Arts. 1713, 1715, 1719", back: "• Statute of Frauds: Certain contracts must be in writing (Contract for a Piece of Work is generally NOT covered, though writing is recommended).\n• Art. 1713: Piece of Work (no employer-employee relationship).\n• Art. 1715: Defective work → correct, redo, or hire another at contractor's expense.\n• Art. 1719: Acceptance removes liability EXCEPT Hidden Defects & Reservation of Rights." },
    { topic: "ch9-liab", front: "3 Types of E-Commerce Transactions (RA 8792)", back: "• B2B (Business-to-Business): Company buys from supplier.\n• B2C (Business-to-Consumer): Customer buys from online store.\n• C2C (Consumer-to-Consumer): Individual sells secondhand phone to another individual." },
    { topic: "ch9-liab", front: "E-Commerce Security: Authorization & Transaction Security", back: "• 4 User Authorization methods: Password Protection, Encrypted Smart Cards, Biometrics, Firewalls.\n• 3 Transaction Security requirements: Privacy (prevent understanding), Confidentiality (prevent disclosure/access), Integrity (prevent alteration)." },
    { topic: "ch9-liab", front: "Symmetric vs. Asymmetric Encryption", back: "• Symmetric (Secret-Key): 1 shared secret key for encrypt & decrypt (both keep secret).\n• Asymmetric (Public-Key): 2 related keys—sender encrypts with receiver's PUBLIC key, receiver decrypts with own PRIVATE key (only private key stays secret)." },
    { topic: "ch9-liab", front: "Digital Signature, Art. 1356 & Ephemeral Electronic Evidence", back: "• Digital Signature: Cryptographic check of sender identity, authenticity, and integrity.\n• Art. 1356 Civil Code: Contracts valid regardless of form if essential elements present.\n• Text messages admissible under Rules on Electronic Evidence; Ephemeral communications proven by testimony of a participant or person with personal knowledge." }
  ],

  reviewer: [
    {
      topic: "ch5-ip",
      title: "Ch. 5 (Part 2A): Copyright Ownership, Trade Secrets & Fair Use (Slides 1–17)",
      bullets: [
        "<strong>RA 8293 Sec. 178:</strong> 178.1 Individual = original author owns; 178.2 Joint = co-owners share (or own separable parts); 178.3(a) Employment = employee owns if outside regular duties (even using employer equipment).",
        "<strong>Commissioned Work (no employer-employee):</strong> Client owns the commissioned work; <em>programmer retains copyright</em> unless transferred in writing.",
        "<strong>Computer Program Backup:</strong> Lawful owner may make <strong>1 backup copy</strong> for Program Use or Backup/Archival.",
        "<strong>Trade Secret:</strong> Confidential, commercially valuable/competitive advantage, reasonable secrecy efforts. Proprietary source code can qualify.",
        "<strong>Decompilation:</strong> Converting compiled code to readable code; may be <em>fair use</em> for interoperability with independently developed software.",
        "<strong>Fair Use (Sec. 185 — 4 Factors):</strong> (1) Purpose &amp; character, (2) Nature of work (factual &gt; creative), (3) Amount &amp; substantiality, (4) Effect on market value.",
        "<strong>Limitations on Copyright:</strong> Private/charitable use, quotations with citation, news reporting, current events, educational use, school recordings, temporary broadcast recordings, public interest, nonprofit performances, public display, legal proceedings."
      ]
    },
    {
      topic: "ch5-ip",
      title: "Ch. 5 (Part 2B): Infringement vs. Plagiarism, Utility Model & Research Ethics (Slides 18–36)",
      bullets: [
        "<strong>Copyright Infringement (LEGAL) vs. Plagiarism (ETHICAL):</strong> Copyright protects <em>expression of ideas</em> (not ideas). Justice Isagani Cruz: <em>'Plagiarism is passing off as your own somebody else's ideas or words.'</em>",
        "<strong>4 Scenarios:</strong> (1) Upload copyrighted textbook with author's name = Infringement only; (2) Copy public domain without citation = Plagiarism only; (3) Copy copyrighted code &amp; claim as own = Both; (4) Short cited quote under fair use = Neither.",
        "<strong>Good Faith Defense:</strong> Does <em>not</em> automatically excuse plagiarism, though it may mitigate the penalty.",
        "<strong>Utility Model (IPOPHL):</strong> New (novel) + industrially applicable; <strong>7 years</strong> from filing date, <strong>no renewal</strong>; cheaper/faster than a patent.",
        "<strong>Research Ethics (7 Rules):</strong> No Multiple Submissions, No Duplicate Publication, No Piecemeal Publication, proper Authorship (significant contributors only), respect Copyright, disclose prior Conference Presentations, follow IRB/ethical conduct."
      ]
    },
    {
      topic: "ch6-libel",
      title: "Ch. 6A: Freedom of Expression, Blogs & Defamation Basics (Slides 1–18)",
      bullets: [
        "<strong>Cyber Libel Basis:</strong> RA 10175 Sec. 4(c)(4) + Art. 355 RPC via computer system. Maxim: <em>Ignorantia legis neminem excusat</em>.",
        "<strong>Blog vs. Website:</strong> Blog ('weblog') = reverse chronological order, frequent updates; Website = related pages under one domain, less frequent updates.",
        "<strong>Scope of Freedom of Expression:</strong> (1) Freedom from Prior Restraint/Censorship (applies to <em>government</em>, not private FB group admins); (2) Freedom from Punishment.",
        "<strong>Bases:</strong> (1) Discovery of Truth (free market of ideas); (2) For Self-Government. <strong>Not absolute</strong> (e.g., shouting 'FIRE!' in a crowded theater).",
        "<strong>Libel vs. Slander:</strong> Libel = lasting/published form (print, radio, movies, online); Slander = Oral Defamation (spoken).",
        "<strong>Art. 354 Exceptions (Presumption of Malice):</strong> Private Communication (duty) &amp; Fair and True Reporting (official proceedings)."
      ]
    },
    {
      topic: "ch6-libel",
      title: "Ch. 6B: Elements of Defamation, Privilege, Penalties & Chilling Effect (Slides 19–27)",
      bullets: [
        "<strong>6 Elements of Defamation:</strong> (1) Imputation, (2) Publicity, (3) Malice, (4) Identifiable Person, (5) Damage to Reputation, (6) Written/Online Communication.",
        "<strong>Privileged Communication:</strong> <em>Absolute Privilege</em> (protected even with malice, e.g., Senate debate) vs. <em>Qualified Privilege</em> (good faith without actual malice, e.g., teacher reporting to principal).",
        "<strong>Fines &amp; Penalties:</strong> Art. 355 original fine (₱200–₱6,000) raised by <strong>RA 10951</strong> to <strong>₱40,000–₱1,200,000</strong>. SC allows fine instead of jail in appropriate cases.",
        "<strong>Ordinary vs. Cyber Libel:</strong> Cyber libel is filed in RTC of offended party's residence and carries a penalty <strong>one degree higher</strong>.",
        "<strong>Liking/Sharing/Commenting:</strong> Does <em>not</em> automatically make you guilty; law distinguishes original author from reactors to prevent a <strong>Chilling Effect</strong>."
      ]
    },
    {
      topic: "ch7-cyber",
      title: "Ch. 7A: ILOVEYOU Worm, RA 8792, RA 9995 & CIA Offenses (Slides 1–32)",
      bullets: [
        "<strong>RA 10175:</strong> Enacted <strong>Sept 12, 2012</strong>. <strong>ILOVEYOU worm:</strong> May 4–5, 2000, ~45M computers via Outlook (`LOVE-LETTER-FOR-YOU.TXT.vbs`), Pentagon &amp; British Parliament shut down; creator not prosecuted due to legal gap → <strong>RA 8792 (June 14, 2000)</strong>.",
        "<strong>RA 8792 Sec. 33:</strong> Min ₱100,000 fine + 6 mos–3 yrs jail for hacking, data theft/alteration/destruction, spreading viruses.",
        "<strong>RA 9995 (Anti-Photo/Video Voyeurism, 2009):</strong> Prompted by Katrina Halili–Hayden Kho case (RA 9262; PRC revoked 2009, restored 2014). Penalty: <strong>3–7 yrs + ₱100k–₱500k</strong>. Sec. 4(a): Without Consent + Reasonable Expectation of Privacy. Sharing without written consent is illegal even if recorded consensually; illegal recordings inadmissible.",
        "<strong>Hackers:</strong> Black Hat (malicious, no permission), White Hat (ethical, with permission), Gray Hat (no permission, no malicious intent).",
        "<strong>6 CIA Offenses:</strong> (1) Illegal Access, (2) Illegal Interception (4 elements; cf. RA 4200 Anti-Wiretapping 1965, 6 mos–6 yrs), (3) Data Interference (files), (4) System Interference (system operation), (5) Misuse of Device, (6) Cyber-squatting (bad-faith domain)."
      ]
    },
    {
      topic: "ch7-cyber",
      title: "Ch. 7B: Computer-Related & Content Offenses, Double Jeopardy & RPC Scale (Slides 33–49)",
      bullets: [
        "<strong>Sec. 4(b) Computer-Related Offenses (3):</strong> (1) Fraud (6y1d–12y &amp;/or ≥₱200k if damage; 1 degree lower if no damage), (2) Forgery (<em>Active</em> = alter/create; <em>Passive</em> = knowingly use), (3) Identity Theft (same penalty scale).",
        "<strong>Content Offenses:</strong> <em>Cybersex</em> (3 elements incl. favor/consideration); <em>Child Pornography</em> (RA 9775; syndicated = reclusion perpetua + ₱2M–₱5M; 1 degree higher online due to rapid spread, wide access, hard removal); <em>Spam</em> (Unsolicited Commercial Comm. declared <strong>UNCONSTITUTIONAL</strong>).",
        "<strong>Vagrancy:</strong> <strong>RA 10158 (March 27, 2012)</strong> decriminalized vagrancy under Art. 202 RPC but kept prostitution.",
        "<strong>Double Jeopardy:</strong> Constitutional protection against being retried for the same offense after valid acquittal/conviction.",
        "<strong>RPC Penalty Scale:</strong> Reclusion Perpetua (severe, 30y pardon) • Reclusion Temporal (12y1d–20y) • Prision Mayor / Temp. Disq. (6y1d–12y) • Prision Correccional / Suspension / Destierro (6m1d–6y) • Arresto Mayor (1m1d–6m) • Arresto Menor (1–30d). Accessory penalty duration follows principal penalty."
      ]
    },
    {
      topic: "ch9-liab",
      title: "Ch. 9A: RA 8484, Legal Tender, ICT Liability & Civil Code Contracts (Slides 1–16)",
      bullets: [
        "<strong>RA 8484 (Access Devices Regulation Act of 1998):</strong> Protects bona fide credit card holders; report lost/stolen card immediately to avoid liability for later fraud. Section 9 lists 16 prohibited acts.",
        "<strong>Legal Tender:</strong> Bills &amp; coins = yes; Checks &amp; credit cards = <em>no</em>. Establishments may refuse a credit card EXCEPT under <strong>Stipulation Pour Autrui</strong> (issuer agreement) or <strong>Estoppel</strong> ('VISA Accepted Here' sign).",
        "<strong>3 Liability Types:</strong> <em>Ordinary Negligence</em> (lack of reasonable care), <em>Malpractice</em> (failing higher professional care), <em>Strict Liability</em> (defective product harm even without negligence).",
        "<strong>3 Failure Losses:</strong> Immediate (sales/productivity), Secondary (repairs/data recovery), Long-Term (trust/reputation/future profit).",
        "<strong>Civil Code &amp; Statute of Frauds:</strong> Piece of Work (Art. 1713, no employer-employee) is generally NOT under Statute of Frauds. <strong>Art. 1715:</strong> Defective work → correct, redo, or hire another at contractor's expense. <strong>Art. 1719:</strong> Acceptance removes liability EXCEPT <em>Hidden Defects</em> &amp; <em>Reservation of Rights</em>."
      ]
    },
    {
      topic: "ch9-liab",
      title: "Ch. 9B: RA 8792 E-Commerce, Encryption, Digital Signatures & Evidence (Slides 17–29)",
      bullets: [
        "<strong>RA 8792 (June 14, 2000):</strong> Recognizes e-documents, e-signatures, e-contracts, e-evidence; penalizes hacking, viruses, piracy.",
        "<strong>3 E-Commerce Types:</strong> B2B (business–business), B2C (business–consumer), C2C (consumer–consumer, e.g., secondhand phone).",
        "<strong>Security:</strong> 4 Authorization methods (Passwords, Encrypted Smart Cards, Biometrics, Firewalls); 3 Transaction Security requirements (Privacy, Confidentiality, Integrity).",
        "<strong>Encryption:</strong> Plaintext → Ciphertext (via key) → Decryption. <em>Symmetric (Secret-Key)</em> = 1 shared secret key; <em>Asymmetric (Public-Key)</em> = encrypt with receiver's public key, decrypt with receiver's private key.",
        "<strong>Digital Signature &amp; Evidence:</strong> Verifies sender identity, authenticity, and integrity. Art. 1356 = contracts valid regardless of form. Text messages admissible under Rules on Electronic Evidence; <em>Ephemeral Electronic Communications</em> proven by participant or person with personal knowledge."
      ]
    }
  ]
};

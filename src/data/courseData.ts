
export interface SubTopic {
  title: string;
  content: string[];
}

export interface QuizQuestion {
  id: number;
  scenario?: string; // For mini-case context
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string; // Visual asset
  topics: SubTopic[];
  quiz: QuizQuestion[];
}

export const courseData: Module[] = [
  {
    id: "foundations",
    title: "Research Foundations",
    description: "Classes 1 & 3: Definitions, Worldviews, and Theory",
    icon: "BookOpen",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "What is Research?",
        content: [
          "Research is creative and systematic work undertaken to increase the stock of knowledge.",
          "It is not just for academics; it happens in business (Google, Netflix), government (EPA), and industry.",
          "Journalist vs. Scholar: Scholars aim for new knowledge, systematic methodology, theory-based depth, and peer-reviewed objectivity.",
          "The 'Elephant and the Blind Men' metaphor: Our own experience is rarely the whole truth. Research helps see the whole picture."
        ]
      },
      {
        title: "Philosophical Worldviews",
        content: [
          "**Post-positivism:** Reality exists but is imperfectly known. Knowledge is probabilistic. Focus on reducing bias and using scientific methods.",
          "**Constructivism:** Reality is subjective and multiple. Knowledge is co-created. Context matters. Common in qualitative research.",
          "**Transformative:** Research should promote social change. Knowledge is not neutral; it focuses on power, oppression, and justice.",
          "**Pragmatism:** Problem-solving approach. 'What works' is more important than abstract truth. Often uses mixed methods."
        ]
      },
      {
        title: "The Role of Theory",
        content: [
          "Theory is a blueprint that explains, predicts, or describes a phenomenon.",
          "**Grand Theories:** Abstract, big picture (e.g., Marxism).",
          "**Middle-Range Theories:** Specific phenomena in context (e.g., Actor-Network Theory).",
          "**Substantive Theories:** Case-specific explanations.",
          "Functions of Theory: Defines the problem, provides concepts, shapes methodology, helps interpret data, and frames conclusions."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: Netflix Analytics",
        question: "Netflix analyzes millions of user watch histories to develop a new recommendation algorithm. They follow a systematic process to test if the new algorithm increases watch time. Is this research?",
        options: ["No, because it's for profit.", "Yes, because it is systematic work to increase knowledge (about user behavior).", "No, because it's not published in a journal.", "Yes, but only if they use a survey."],
        correctAnswer: 1,
        explanation: "Research is defined as 'creative and systematic work undertaken to increase the stock of knowledge.' It occurs in industry just as often as in academia."
      },
      {
        id: 2,
        scenario: "Mini Case: The Education Study",
        question: "A researcher believes that 'learning' isn't an objective fact to be measured, but a personal experience constructed differently by each student based on their background. Which worldview is this?",
        options: ["Post-positivism", "Pragmatism", "Constructivism", "Transformative"],
        correctAnswer: 2,
        explanation: "Constructivism views reality as subjective and multiple, where knowledge is co-created and context-dependent."
      },
      {
        id: 3,
        question: "Which level of theory would 'Marxism' (explaining large-scale societal structures) fall into?",
        options: ["Substantive Theory", "Middle-Range Theory", "Grand Theory", "Micro Theory"],
        correctAnswer: 2,
        explanation: "Grand Theories are abstract and explain big-picture phenomena across history or societies, like Marxism."
      }
    ]
  },
  {
    id: "lit-review",
    title: "Literature Review",
    description: "Classes 2 & 4: Sources, Search Strategies, and Analysis",
    icon: "Search",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "Source Types & Search Tools",
        content: [
          "**Journal Articles:** Gold standard, peer-reviewed, specific.",
          "**Conference Papers:** Early signals, faster publication (common in CS/Engineering).",
          "**Books:** Big picture, context, depth.",
          "**Tools:** Google Scholar (broad), SBU Library/Web of Science (high quality), ResearchRabbit/Connected Papers (visual networks), Zotero (management)."
        ]
      },
      {
        title: "Identifying Research Gaps",
        content: [
          "**Evidence Gap:** Contradictory findings.",
          "**Knowledge Gap:** Not enough research on a specific topic.",
          "**Practical-Knowledge Gap:** Real-world behavior differs from research predictions.",
          "**Methodological Gap:** Reliance on a single method (e.g., only surveys).",
          "**Empirical Gap:** Theory exists but hasn't been tested with real data.",
          "**Population Gap:** Certain groups are underrepresented."
        ]
      },
      {
        title: "Writing the Review",
        content: [
          "Don't just summarize; synthesize and evaluate.",
          "Use the 'Reverse Triangle' method: Start broad, narrow down to your specific niche.",
          "**FINER Criteria:** Feasible, Interesting, Novel, Ethical, Relevant.",
          "Avoid 'he said/she said' lists. Group sources by themes or debates."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: The Privacy Paradox",
        question: "You find studies claiming people value privacy, but other data shows people freely give personal info for discounts. Real-world behavior contradicts the research prediction. What type of gap is this?",
        options: ["Evidence Gap", "Knowledge Gap", "Practical-Knowledge Gap", "Population Gap"],
        correctAnswer: 2,
        explanation: "A Practical-Knowledge Gap occurs when actual professional or social behavior deviates from what research findings suggest should happen."
      },
      {
        id: 2,
        scenario: "Tool Selection",
        question: "You have found one perfect 'seed' paper and want to visually see a network of all papers connected to it (citations and references). Which tool is best?",
        options: ["Google Scholar", "ResearchRabbit / Connected Papers", "Zotero", "PubMed"],
        correctAnswer: 1,
        explanation: "ResearchRabbit and Connected Papers are designed specifically to visualize citation networks and connections between papers."
      },
      {
        id: 3,
        question: "When writing a literature review, which structure is recommended?",
        options: ["Chronological list of every paper read", "Reverse Triangle (Broad to Specific)", "Triangle (Specific to Broad)", "Alphabetical order by author"],
        correctAnswer: 1,
        explanation: "The Reverse Triangle method starts with the broad context and narrows down to the specific problem/gap your study addresses."
      }
    ]
  },
  {
    id: "ethics",
    title: "Research Ethics",
    description: "Class 5: IRB, Consent, and Integrity",
    icon: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1507537509458-b8312d35a233?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "Core Principles",
        content: [
          "Historical Context: The Tuskegee Syphilis Study (1932-1972) led to modern ethical standards.",
          "**Voluntary Participation:** No coercion (even with payment). Right to withdraw.",
          "**Informed Consent:** Participants must know the purpose, risks, and benefits.",
          "**Privacy:** Protecting identity (anonymity vs. confidentiality)."
        ]
      },
      {
        title: "IRB (Institutional Review Board)",
        content: [
          "Required for research involving **human subjects** contributing to generalizable knowledge.",
          "Types of Review: Exempt (low risk), Expedited (minimal risk), Full Board (sensitive topics/vulnerable populations).",
          "**Retrospective approval is NOT allowed.** You must get approved before collecting data.",
          "**CITI Training:** Mandatory ethics training prerequisite for IRB."
        ]
      },
      {
        title: "Avoiding Misconduct",
        content: [
          "**Plagiarism:** Use quoting, paraphrasing, and summarizing correctly.",
          "**Ethics Dumping:** Conducting research in lower-income countries to bypass strict regulations.",
          "**Helicopter Research:** Collecting data and leaving without benefiting the community.",
          "**Data Management:** Store data securely (password protected, 5+ years)."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: The Generous Survey",
        question: "A researcher offers $5,000 to college students for a 30-minute survey on study habits. Is this ethical?",
        options: ["Yes, it's fair compensation.", "No, it may be considered 'undue influence' or coercion.", "Yes, as long as they sign a waiver.", "No, because students don't need money."],
        correctAnswer: 1,
        explanation: "Excessive compensation can be coercive (undue influence), making participants feel they cannot refuse, which compromises voluntary participation."
      },
      {
        id: 2,
        scenario: "Mini Case: The Forgotten Form",
        question: "You finished your interviews but realized you forgot to apply for IRB approval. You apply now, asking for 'retrospective approval'. What will likely happen?",
        options: ["It will be approved quickly.", "It will be approved if the data is anonymous.", "It will be denied; retrospective approval is generally not allowed.", "You just need to pay a fine."],
        correctAnswer: 2,
        explanation: "IRB approval must be obtained *before* data collection. Retrospective approval is typically not allowed, and you may have to discard the data."
      },
      {
        id: 3,
        question: "What is 'Ethics Dumping'?",
        options: ["Throwing away data securely.", "Conducting research in lower-income regions to bypass strict regulations at home.", "Plagiarizing ethical codes.", "Reporting unethical colleagues."],
        correctAnswer: 1,
        explanation: "Ethics dumping refers to exporting research practices that would be ethically unacceptable in high-income countries to lower-income settings with laxer regulations."
      }
    ]
  },
  {
    id: "design",
    title: "Research Design",
    description: "Class 6: Questions, Hypotheses, and Variables",
    icon: "PenTool",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "Research Questions",
        content: [
          "**Descriptive:** What is happening? (e.g., 'What is the level of digital literacy?')",
          "**Comparative:** Difference between groups? (e.g., 'Do remote workers differ from office workers in productivity?')",
          "**Relationship-based:** Is there an association? (e.g., 'Does social media usage relate to anxiety?')",
          "Qualitative questions usually start with 'What' or 'How', avoiding 'Why' (which implies direct causation)."
        ]
      },
      {
        title: "Hypotheses",
        content: [
          "**Null Hypothesis (H0):** No effect or difference (Status quo).",
          "**Alternative Hypothesis (H1):** There is an effect/difference.",
          "**Probabilistic:** X is *likely* to cause Y.",
          "**Deterministic:** If X, *definitely* Y (rare in social science).",
          "**Y-Centered:** Focus on outcome (DV) -> find causes.",
          "**X-Centered:** Focus on cause (IV) -> find outcomes."
        ]
      },
      {
        title: "Variables",
        content: [
          "**Independent Variable (IV):** The cause or predictor.",
          "**Dependent Variable (DV):** The outcome.",
          "**Mediating Variable:** Explains *how* IV affects DV (Middle step).",
          "**Moderating Variable:** Changes the *strength* or *direction* of the effect (e.g., Age, Gender)."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: Sleep and Grades",
        question: "A study finds that 'Sleep' affects 'Focus', which in turn affects 'Exam Scores'. What type of variable is 'Focus'?",
        options: ["Independent Variable", "Dependent Variable", "Mediating Variable", "Moderating Variable"],
        correctAnswer: 2,
        explanation: "A Mediating variable explains *how* or *why* the IV affects the DV. Sleep -> Focus -> Scores. Focus is the middle step."
      },
      {
        id: 2,
        scenario: "Mini Case: The Age Factor",
        question: "You find that Social Media usage increases Anxiety, but this effect is MUCH stronger for Teenagers than for Adults. What is 'Age' in this study?",
        options: ["Independent Variable", "Confounding Variable", "Moderating Variable", "Dependent Variable"],
        correctAnswer: 2,
        explanation: "A Moderating variable changes the strength or direction of the relationship between the IV and DV."
      },
      {
        id: 3,
        question: "Which type of hypothesis assumes 'There is NO difference between the two groups'?",
        options: ["Alternative Hypothesis (H1)", "Null Hypothesis (H0)", "Deterministic Hypothesis", "Descriptive Hypothesis"],
        correctAnswer: 1,
        explanation: "The Null Hypothesis (H0) represents the status quo, assuming no effect or relationship exists."
      }
    ]
  },
  {
    id: "qualitative",
    title: "Qualitative Research",
    description: "Class 7: Approaches and Characteristics",
    icon: "Users",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "Core Characteristics",
        content: [
          "**Natural Setting:** Data collected in the field where participants experience the issue.",
          "**Researcher as Key Instrument:** You interpret the data; there is no machine doing it for you.",
          "**Inductive Analysis:** Building patterns and themes from the bottom up (data -> themes -> theory).",
          "**Multiple Realities:** Acknowledging diverse participant perspectives.",
          "**Reflexivity:** The researcher must reflect on their own bias and background."
        ]
      },
      {
        title: "The Five Approaches",
        content: [
          "**Narrative:** Focus on individual stories and chronology (e.g., biographies).",
          "**Phenomenology:** Understanding the *essence* of a shared lived experience (e.g., 'What is it like to lose a parent?').",
          "**Grounded Theory:** Developing a theory *from* the data about a process or action.",
          "**Ethnography:** Studying a culture-sharing group over a long period (immersion).",
          "**Case Study:** In-depth exploration of a bounded system (a specific event, program, or group)."
        ]
      },
      {
        title: "Data Analysis",
        content: [
          "**Coding:** Labeling chunks of text.",
          "**Themes:** Broad patterns formed from codes.",
          "**Validation:** Triangulation (using multiple sources), Member checking (asking participants if you got it right).",
          "**Saturation:** The point where no new information is being found."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: The Village Study",
        question: "A researcher lives in a remote village for 6 months, participating in festivals and daily rituals to understand their culture. Which approach is this?",
        options: ["Phenomenology", "Grounded Theory", "Ethnography", "Narrative"],
        correctAnswer: 2,
        explanation: "Ethnography involves studying a culture-sharing group in their natural setting over a prolonged period of time."
      },
      {
        id: 2,
        scenario: "Mini Case: The Essence of Grief",
        question: "You interview 10 people who survived a specific natural disaster to understand the 'essence' of their shared experience. You set aside your own biases (bracketing). What approach is this?",
        options: ["Case Study", "Phenomenology", "Narrative", "Grounded Theory"],
        correctAnswer: 1,
        explanation: "Phenomenology focuses on the 'essence' of a lived experience shared by several individuals."
      },
      {
        id: 3,
        question: "What does 'Inductive Analysis' mean?",
        options: ["Testing a theory with data", "Building patterns and theory FROM the data", "Using statistics to find correlations", "Starting with a hypothesis"],
        correctAnswer: 1,
        explanation: "Inductive analysis works from the bottom up: starting with raw data and organizing it into broader themes and theories."
      }
    ]
  },
  {
    id: "quantitative",
    title: "Quantitative Research",
    description: "Class 8: Experiments and Surveys",
    icon: "BarChart2",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "Experimental Designs",
        content: [
          "**Goal:** Test causal relationships (Does A cause B?).",
          "**True Experiment:** Random assignment to Control vs. Treatment groups. (Gold Standard: RCT).",
          "**Quasi-Experimental:** No random assignment (e.g., using existing classrooms). Lower internal validity but practical.",
          "**Pretest-Posttest:** Measuring variables before and after an intervention."
        ]
      },
      {
        title: "Non-Experimental Designs",
        content: [
          "**Descriptive:** Describing trends or attitudes (e.g., 'How many students use AI?').",
          "**Correlational:** Examining relationships between variables without manipulation (e.g., 'Does study time relate to grades?').",
          "**Caution:** Correlation does not imply causation."
        ]
      },
      {
        title: "Surveys",
        content: [
          "**Cross-sectional:** Data collected at one point in time.",
          "**Longitudinal:** Data collected over time (Trend, Cohort, Panel).",
          "**Population vs. Sample:** You can't survey everyone, so you sample.",
          "**Sampling Methods:** Random (Probability) vs. Convenience (Non-probability)."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: The New Drug",
        question: "You want to test if a new pill improves memory. You randomly assign participants to Group A (pill) and Group B (placebo). What design is this?",
        options: ["Quasi-Experimental", "Correlational", "True Experimental (RCT)", "Descriptive"],
        correctAnswer: 2,
        explanation: "True experiments require random assignment to control and treatment groups to test causation."
      },
      {
        id: 2,
        scenario: "Mini Case: Ice Cream & Crime",
        question: "Data shows that when ice cream sales go up, crime rates also go up. A researcher concludes ice cream causes crime. What is the error?",
        options: ["Sampling Error", "Correlation does not imply causation", "Measurement Error", "Bias"],
        correctAnswer: 1,
        explanation: "Just because two variables move together (correlation) doesn't mean one causes the other. (In this case, heat is a confounding variable)."
      },
      {
        id: 3,
        question: "Which sampling method allows you to generalize results to the whole population most accurately?",
        options: ["Convenience Sampling", "Random Probability Sampling", "Snowball Sampling", "Purposive Sampling"],
        correctAnswer: 1,
        explanation: "Random probability sampling ensures every individual has an equal chance of selection, reducing bias and allowing generalization."
      }
    ]
  },
  {
    id: "mixed-methods",
    title: "Mixed Methods",
    description: "Class 9: Combining Qual and Quan",
    icon: "GitMerge",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    topics: [
      {
        title: "Why Mix Methods?",
        content: [
          "**Strength:** Combines the depth of qualitative with the breadth/generalizability of quantitative.",
          "**Triangulation:** Using different methods to check consistency of findings.",
          "**Completeness:** One method alone isn't enough to explain the complex phenomenon."
        ]
      },
      {
        title: "Core Designs",
        content: [
          "**Convergent Design:** Collect Qual and Quan at the *same time*, then merge/compare results.",
          "**Explanatory Sequential:** Quan first -> then Qual to *explain* the numbers (Why did we get these results?).",
          "**Exploratory Sequential:** Qual first -> then Quan to *measure* or generalize the initial findings (e.g., build a survey from interview themes)."
        ]
      },
      {
        title: "Key Challenges",
        content: [
          "**Timing:** Do you do them concurrent or sequential?",
          "**Weighting:** Is one method prioritized over the other?",
          "**Integration:** The hardest part. How do you actually mix the data? (Merging, Connecting, or Embedding)."
        ]
      }
    ],
    quiz: [
      {
        id: 1,
        scenario: "Mini Case: The Surprise Finding",
        question: "You run a large survey and find that 40% of customers hate your product, but you don't know *why*. You then conduct interviews to understand their reasons. Which design is this?",
        options: ["Convergent", "Exploratory Sequential", "Explanatory Sequential", "Transformative"],
        correctAnswer: 2,
        explanation: "Explanatory Sequential starts with Quantitative (survey) and follows up with Qualitative (interviews) to explain the results."
      },
      {
        id: 2,
        scenario: "Mini Case: Developing a Scale",
        question: "You want to measure 'Digital Anxiety', but no survey exists. You first interview people to find out what causes it, then use those themes to build a survey to test on a large group. Which design is this?",
        options: ["Exploratory Sequential", "Explanatory Sequential", "Convergent", "Experimental"],
        correctAnswer: 0,
        explanation: "Exploratory Sequential starts with Qualitative to explore a phenomenon, then uses findings to build a Quantitative tool (like a survey)."
      },
      {
        id: 3,
        question: "In a Convergent Design, when do you collect the data?",
        options: ["Qualitative first, then Quantitative", "Quantitative first, then Qualitative", "At roughly the same time", "It depends on the budget"],
        correctAnswer: 2,
        explanation: "Convergent designs involve collecting both types of data concurrently (at the same time) and then merging the results for comparison."
      }
    ]
  }
];
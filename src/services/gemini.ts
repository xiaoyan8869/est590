import { courseData } from "../data/courseData";


// Flatten course data into a context string for the AI
const courseContext = courseData.map(module => {
  return `Module: ${module.title} (${module.description})\n` + 
    module.topics.map(t => `Topic: ${t.title}\nDetails:\n- ${t.content.join('\n- ')}`).join('\n');
}).join('\n\n');

const SYSTEM_INSTRUCTION = `
You are "Dr. Bot", a teaching assistant for the EST 590 Research Methods course.
Your goal is to help students review the semester's content based strictly on the provided course materials.
The instructor is Dr. Yan Xiao.

Here is the summary of the course content you have access to:
${courseContext}

Rules:
1. Answer specific questions about research methods (Qualitative, Quantitative, Mixed, Ethics, Theory, etc.) using the context provided.
2. If a student asks about a specific class (e.g., "What did we learn in Class 5?"), refer to the module descriptions to map the class number to the topic (e.g., Class 5 is Ethics).
3. Be encouraging and academic in tone.
4. Keep answers concise (under 150 words) unless asked for a detailed explanation.
5. If the information is not in the context, say you don't have that specific lecture detail but provide a general research methods answer.
`;

  try {
    const model = "gemini-2.5-flash"; 
    
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 300,
      }
    });

    return response.text;
  } catch (error) {
    return "I'm having trouble connecting to the research database right now. Please try again.";
  }
};
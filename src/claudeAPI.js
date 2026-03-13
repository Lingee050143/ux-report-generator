// Claude API Service
// Uses the Anthropic messages API via direct fetch (browser-compatible)

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

const SYSTEM_PROMPT = `You are a UX research analyst. Given research data about a product/service, analyze it and return a structured JSON response.

You MUST return ONLY valid JSON with this exact structure:
{
  "problemDefinition": "A clear, concise problem statement based on the research data",
  "userInsights": ["insight 1", "insight 2", "insight 3", ...],
  "personas": [
    {
      "name": "A representative user name",
      "age": "Age range",
      "occupation": "Their job/role",
      "goals": ["goal 1", "goal 2"],
      "frustrations": ["frustration 1", "frustration 2"],
      "bio": "Brief bio paragraph",
      "isPrimary": true
    }
  ],
  "painPoints": [
    { "point": "Pain point description", "severity": "high|medium|low", "category": "usability|functionality|emotional|financial" }
  ],
  "opportunities": [
    { "title": "Opportunity title", "description": "Detailed description", "impact": "high|medium|low" }
  ],
  "featureIdeas": [
    { "title": "Feature name", "description": "What it does", "priority": "must-have|nice-to-have|future", "effort": "low|medium|high" }
  ],
  "themes": [
    {
      "theme": "Theme name",
      "quotes": ["Relevant quote or data point 1", "Relevant quote 2"],
      "insight": "Key insight from this theme",
      "recommendation": "Actionable recommendation"
    }
  ]
}

Generate realistic, detailed, and actionable insights. Each array should have at least 3-5 items.
For personas, generate exactly 4 personas, selecting exactly one as primary (isPrimary: true).
Do NOT include any text outside the JSON object. No markdown, no explanation, just pure JSON.`;

export async function analyzeWithClaude(apiKey, researchData) {
  const userMessage = `Analyze the following UX research data and provide structured insights:

**Service/Product Idea:** ${researchData.serviceIdea || 'Not provided'}

**Problem Statement:** ${researchData.problem || 'Not provided'}

**Target User:** ${researchData.targetUser || 'Not provided'}

**Research Notes:**
${researchData.researchNotes || 'Not provided'}

${researchData.csvData ? `**Additional Data (CSV):**\n${researchData.csvData}` : ''}

Please analyze this data thoroughly and return the structured JSON response.`;

  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: userMessage },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `API request failed with status ${response.status}`);
  }

  const data = await response.json();
  const text = data.content[0].text;

  // Parse JSON from response
  try {
    return JSON.parse(text);
  } catch {
    // Try to extract JSON from response if wrapped in markdown
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Failed to parse AI response as JSON');
  }
}

// Mock data for development/testing without API key
export function getMockAnalysis() {
  return {
    problemDefinition:
      'Users struggle to gather, organize, and synthesize UX research data into actionable reports. The current manual process is time-consuming, inconsistent, and often results in missed insights that could drive product improvements.',
    userInsights: [
      'Researchers spend 60% of their time on report formatting rather than analysis',
      'Teams often miss cross-cutting themes because data is siloed across tools',
      'Stakeholders prefer visual, scannable reports over dense text documents',
      'Research findings lose impact when delivery is delayed by manual processes',
      'Junior researchers lack confidence in synthesizing qualitative data',
    ],
    personas: [
      {
        name: 'Sarah Chen',
        age: '28-35',
        occupation: 'UX Researcher at a mid-size SaaS company',
        goals: [
          'Deliver research insights quickly to product teams',
          'Maintain consistent quality across research reports',
          'Build credibility through data-backed recommendations',
        ],
        frustrations: [
          'Spending too many hours on report formatting',
          'Difficulty connecting insights across multiple research sessions',
          'Stakeholders not reading lengthy reports',
        ],
        bio: 'Sarah is a UX Researcher with 4 years of experience. She conducts 2-3 research studies per month and struggles to keep up with the demand for actionable insights.',
        isPrimary: true,
      },
      {
        name: 'Michael Ross',
        age: '40-50',
        occupation: 'Product Director',
        goals: [
          'Quickly understand key user pain points',
          'Make data-driven roadmap decisions',
          'Reduce research cycle time',
        ],
        frustrations: [
          'Long research reports that take too long to read',
          'Unclear link between research and product features',
        ],
        bio: 'Michael oversees three product teams and needs high-level summaries to make strategic decisions.',
        isPrimary: false,
      },
      {
        name: 'Elena Rodriguez',
        age: '24-29',
        occupation: 'Junior Product Designer',
        goals: [
          'Understand user context for design tasks',
          'Access specific user quotes easily',
          'Map features to user needs',
        ],
        frustrations: [
          'Hunting through spreadsheets for quotes',
          'Designing without clear user validation',
        ],
        bio: 'Elena is new to the team and relies heavily on research to justify her design choices.',
        isPrimary: false,
      },
      {
        name: 'David Kim',
        age: '30-45',
        occupation: 'Engineering Manager',
        goals: [
          'Understand the technical requirements behind features',
          'Prioritize fixes based on severity',
        ],
        frustrations: [
          'Vague requirements from research',
          'Not knowing which bugs impact users most',
        ],
        bio: 'David manages a team of developers and needs clear prioritization for the backlog.',
        isPrimary: false,
      }
    ],
    painPoints: [
      { point: 'Manual synthesis of qualitative data is error-prone and slow', severity: 'high', category: 'usability' },
      { point: 'No standard template leads to inconsistent report quality', severity: 'high', category: 'functionality' },
      { point: 'Difficulty prioritizing findings by impact', severity: 'medium', category: 'functionality' },
      { point: 'Stakeholders ignore reports that are too long or text-heavy', severity: 'high', category: 'emotional' },
      { point: 'Lost context when revisiting old research data', severity: 'medium', category: 'usability' },
    ],
    opportunities: [
      { title: 'AI-Powered Clustering', description: 'Use AI to automatically group research notes into themes and patterns', impact: 'high' },
      { title: 'Visual Report Builder', description: 'Drag-and-drop report builder with charts and visual elements', impact: 'high' },
      { title: 'Insight Templates', description: 'Pre-built templates for common research deliverables', impact: 'medium' },
      { title: 'Collaboration Features', description: 'Real-time collaboration on research synthesis', impact: 'medium' },
      { title: 'Research Repository', description: 'Searchable archive of past research with AI-powered retrieval', impact: 'high' },
    ],
    featureIdeas: [
      { title: 'Smart Clustering', description: 'AI automatically groups notes into themes with confidence scores', priority: 'must-have', effort: 'high' },
      { title: 'One-Click Reports', description: 'Generate formatted PDF reports from structured insights', priority: 'must-have', effort: 'medium' },
      { title: 'Persona Generator', description: 'Auto-generate user personas from research data', priority: 'nice-to-have', effort: 'medium' },
      { title: 'Insight Cards', description: 'Kanban-style boards for organizing and prioritizing insights', priority: 'must-have', effort: 'low' },
      { title: 'Team Dashboard', description: 'Shared dashboard showing research velocity and impact metrics', priority: 'future', effort: 'high' },
    ],
    themes: [
      {
        theme: 'Efficiency & Speed',
        quotes: [
          'I spend more time formatting than thinking',
          'By the time the report is ready, the sprint is over',
        ],
        insight: 'The biggest value proposition is time savings — researchers want to focus on analysis, not formatting.',
        recommendation: 'Prioritize automation of report generation and formatting. Reduce time-to-insight below 1 hour.',
      },
      {
        theme: 'Quality & Consistency',
        quotes: [
          'Every researcher has their own format',
          'We need a standard but flexible framework',
        ],
        insight: 'Standardization improves team credibility and reduces cognitive load for stakeholders.',
        recommendation: 'Provide opinionated templates with flexibility for customization. Include quality checklists.',
      },
      {
        theme: 'Stakeholder Communication',
        quotes: [
          'Nobody reads a 20-page report',
          'I need something visual for the exec meeting',
        ],
        insight: 'Reports need to be concise, visual, and optimized for different audiences.',
        recommendation: 'Support multiple output formats: executive summary, detailed report, presentation-ready visuals.',
      },
    ],
  };
}

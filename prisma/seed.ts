import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create categories
  const categories = [
    {
      name: 'Writing & Creative',
      description: 'Prompts for creative writing, storytelling, and content creation',
      color: '#8B5CF6',
      icon: 'PenTool',
    },
    {
      name: 'Marketing & Business',
      description: 'Business strategy, marketing campaigns, and professional communication',
      color: '#10B981',
      icon: 'Briefcase',
    },
    {
      name: 'Development & Technical',
      description: 'Code generation, debugging, and technical documentation',
      color: '#3B82F6',
      icon: 'Code',
    },
    {
      name: 'Education & Learning',
      description: 'Educational content, lesson plans, and learning materials',
      color: '#F59E0B',
      icon: 'BookOpen',
    },
    {
      name: 'Data Analysis',
      description: 'Data processing, analysis, and visualization prompts',
      color: '#EF4444',
      icon: 'BarChart3',
    },
    {
      name: 'Design & Art',
      description: 'Creative design, art direction, and visual concepts',
      color: '#EC4899',
      icon: 'Palette',
    },
  ]

  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: category,
    })
  }

  // Create sample user
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@example.com',
      image: 'https://avatars.githubusercontent.com/u/1?v=4',
    },
  })

  // Get categories for reference
  const writingCategory = await prisma.category.findUnique({ where: { name: 'Writing & Creative' } })
  const marketingCategory = await prisma.category.findUnique({ where: { name: 'Marketing & Business' } })
  const techCategory = await prisma.category.findUnique({ where: { name: 'Development & Technical' } })
  const educationCategory = await prisma.category.findUnique({ where: { name: 'Education & Learning' } })
  const dataCategory = await prisma.category.findUnique({ where: { name: 'Data Analysis' } })
  const designCategory = await prisma.category.findUnique({ where: { name: 'Design & Art' } })

  // Sample prompts
  const prompts = [
    {
      title: 'Blog Post Writer',
      description: 'Generate engaging blog posts on any topic with proper structure and SEO optimization',
      content: `Write a comprehensive blog post about [TOPIC]. Include:

1. An attention-grabbing headline
2. An engaging introduction that hooks the reader
3. 3-5 main sections with subheadings
4. Practical examples and actionable tips
5. A compelling conclusion with a call-to-action

Target audience: [TARGET_AUDIENCE]
Tone: [TONE] (professional, casual, friendly, etc.)
Word count: [WORD_COUNT] words
SEO keywords to include: [KEYWORDS]`,
      tags: '["writing", "blog", "content", "seo"]',
      categoryId: writingCategory?.id!,
      userId: user.id,
    },
    {
      title: 'Email Marketing Campaign',
      description: 'Create persuasive email marketing campaigns that convert',
      content: `Create an email marketing campaign for [PRODUCT/SERVICE]. Include:

Subject Lines (5 variations):
- [Subject line 1]
- [Subject line 2]
- [Subject line 3]
- [Subject line 4]
- [Subject line 5]

Email Body:
1. Compelling opening
2. Value proposition
3. Social proof or testimonials
4. Clear call-to-action
5. Professional closing

Campaign details:
- Product/Service: [PRODUCT_NAME]
- Target audience: [AUDIENCE]
- Goal: [GOAL] (sales, sign-ups, engagement)
- Tone: [TONE]`,
      tags: '["marketing", "email", "campaign", "conversion"]',
      categoryId: marketingCategory?.id!,
      userId: user.id,
    },
    {
      title: 'React Component Generator',
      description: 'Generate React components with TypeScript and modern best practices',
      content: `Create a React component with the following specifications:

Component Name: [COMPONENT_NAME]
Props Interface: [PROPS_DESCRIPTION]
Functionality: [FUNCTIONALITY_DESCRIPTION]

Requirements:
- Use TypeScript with proper type definitions
- Follow React best practices and hooks patterns
- Include proper prop validation
- Add JSDoc comments for documentation
- Implement responsive design with Tailwind CSS
- Include accessibility features (ARIA labels, keyboard navigation)
- Add error boundaries if needed
- Include unit tests using Jest and React Testing Library

Additional features:
- [FEATURE_1]
- [FEATURE_2]
- [FEATURE_3]`,
      tags: '["react", "typescript", "component", "frontend"]',
      categoryId: techCategory?.id!,
      userId: user.id,
    },
    {
      title: 'Lesson Plan Creator',
      description: 'Design comprehensive lesson plans for any subject and grade level',
      content: `Create a detailed lesson plan for:

Subject: [SUBJECT]
Grade Level: [GRADE_LEVEL]
Duration: [DURATION]
Topic: [TOPIC]

Lesson Structure:
1. Learning Objectives (3-5 specific, measurable goals)
2. Materials Needed
3. Warm-up Activity (5-10 minutes)
4. Main Instruction (20-30 minutes)
5. Guided Practice (15-20 minutes)
6. Independent Practice/Assessment
7. Closure and Review
8. Homework/Extension Activities

Include:
- Differentiation strategies for various learning styles
- Assessment rubric
- Technology integration opportunities
- Cross-curricular connections
- Accommodation suggestions for special needs students`,
      tags: '["education", "lesson-plan", "teaching", "curriculum"]',
      categoryId: educationCategory?.id!,
      userId: user.id,
    },
    {
      title: 'Data Analysis Report',
      description: 'Generate comprehensive data analysis reports with insights and recommendations',
      content: `Analyze the provided dataset and create a comprehensive report:

Dataset: [DATASET_DESCRIPTION]
Analysis Goal: [ANALYSIS_OBJECTIVE]

Report Structure:
1. Executive Summary
2. Data Overview and Quality Assessment
3. Key Findings and Insights
4. Statistical Analysis
   - Descriptive statistics
   - Correlation analysis
   - Trend identification
5. Visualizations (charts, graphs, tables)
6. Business Implications
7. Recommendations
8. Limitations and Future Work

Include:
- Data cleaning and preprocessing steps
- Statistical significance testing
- Confidence intervals where applicable
- Clear, non-technical explanations for stakeholders
- Actionable recommendations based on findings`,
      tags: '["data-analysis", "statistics", "reporting", "insights"]',
      categoryId: dataCategory?.id!,
      userId: user.id,
    },
    {
      title: 'UI/UX Design Brief',
      description: 'Create detailed design briefs for UI/UX projects',
      content: `Design Brief for [PROJECT_NAME]

Project Overview:
- Product/Service: [DESCRIPTION]
- Target Users: [USER_PERSONAS]
- Business Goals: [OBJECTIVES]

Design Requirements:
1. User Experience Goals
   - Primary user tasks
   - Success metrics
   - Pain points to address

2. Visual Design Direction
   - Brand alignment
   - Color palette preferences
   - Typography guidelines
   - Imagery style

3. Technical Constraints
   - Platform requirements (web, mobile, etc.)
   - Browser/device compatibility
   - Performance considerations
   - Accessibility standards (WCAG 2.1)

4. Deliverables
   - Wireframes and user flows
   - High-fidelity mockups
   - Interactive prototypes
   - Design system components
   - Implementation guidelines

Timeline: [PROJECT_TIMELINE]
Budget: [BUDGET_RANGE]`,
      tags: '["design", "ui", "ux", "brief", "wireframes"]',
      categoryId: designCategory?.id!,
      userId: user.id,
    },
  ]

  for (const prompt of prompts) {
    await prisma.prompt.create({
      data: prompt,
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

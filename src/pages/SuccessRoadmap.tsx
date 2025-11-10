import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Brain, 
  Target, 
  TrendingUp, 
  Lightbulb, 
  BookOpen,
  Users,
  Award,
  Clock,
  CheckCircle2,
  Sparkles,
  Star,
  Zap,
  Rocket,
  Heart,
  Eye,
  Shield,
  Crown
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SuccessRoadmap = () => {
  const principles = [
    {
      title: "Self-Awareness",
      description: "Understanding your strengths, weaknesses, values, and motivations to make informed decisions",
      icon: Brain,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Growth Mindset",
      description: "Believing in your limitless ability to develop and improve through consistent effort and learning",
      icon: TrendingUp,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      title: "Emotional Intelligence",
      description: "Recognizing, understanding, and managing your emotions while empathizing with others",
      icon: Heart,
      color: "from-blue-400 to-cyan-500"
    },
    {
      title: "Deliberate Practice",
      description: "Focused, structured practice with clear goals aimed at continuous improvement",
      icon: Target,
      color: "from-cyan-600 to-blue-500"
    },
    {
      title: "Resilience",
      description: "Bouncing back from setbacks and maintaining motivation through challenges",
      icon: Shield,
      color: "from-blue-600 to-blue-700"
    },
    {
      title: "Vision & Purpose",
      description: "Having clear goals and understanding the 'why' behind your actions",
      icon: Eye,
      color: "from-cyan-500 to-blue-600"
    },
  ];

  const roadmapSteps = [
    {
      phase: "Phase 1: Foundation & Self-Discovery",
      duration: "Weeks 1-6",
      icon: Brain,
      steps: [
        "Begin with self-reflection: Journal daily about your thoughts, feelings, and reactions",
        "Read 'Thinking, Fast and Slow' by Daniel Kahneman to understand your cognitive biases",
        "Practice mindfulness meditation for 10 minutes daily",
        "Identify your core values and create a personal mission statement",
        "Complete a personality assessment (Myers-Briggs or Big Five)",
      ],
    },
    {
      phase: "Phase 2: Goal Setting & Skill Selection",
      duration: "Weeks 7-12",
      icon: Target,
      steps: [
        "Research and list skills aligned with your goals and values",
        "Choose ONE skill to master - resist the temptation to multitask",
        "Break down the skill into sub-components and learning milestones",
        "Find mentors or experts in your chosen field",
        "Create a detailed 90-day learning plan with measurable goals",
      ],
    },
    {
      phase: "Phase 3: Deep Practice & Skill Building",
      duration: "Months 4-9",
      icon: Zap,
      steps: [
        "Practice deliberately for 1-2 hours daily with full concentration",
        "Apply the '80/20 rule': Focus on the 20% of activities that yield 80% of results",
        "Seek immediate feedback and adjust your approach continuously",
        "Study works by Cal Newport ('Deep Work') and Anders Ericsson ('Peak')",
        "Track your progress weekly and celebrate small wins",
      ],
    },
    {
      phase: "Phase 4: Integration & Real-World Application",
      duration: "Months 10-12",
      icon: Rocket,
      steps: [
        "Apply your skill in real-world projects or challenges",
        "Teach others what you've learned to deepen your understanding",
        "Join communities of practitioners for peer learning",
        "Read 'Atomic Habits' by James Clear to maintain consistency",
        "Reflect on your journey and plan for continuous improvement",
      ],
    },
    {
      phase: "Phase 5: Mastery & Leadership",
      duration: "Year 2+",
      icon: Crown,
      steps: [
        "Continue deliberate practice to achieve true mastery (10,000+ hours)",
        "Position yourself as an expert through content creation, speaking, or consulting",
        "Develop complementary skills that enhance your primary expertise",
        "Build systems and frameworks that scale your knowledge",
        "Give back to your community by mentoring and teaching others",
        "Pursue advanced education, certifications, or credentials if relevant",
      ],
    },
  ];

  const recommendedBooks = [
    {
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      why: "Understand how your mind works and make better decisions",
    },
    {
      title: "Mindset: The New Psychology of Success",
      author: "Carol Dweck",
      why: "Develop a growth mindset essential for learning",
    },
    {
      title: "Deep Work",
      author: "Cal Newport",
      why: "Master focused concentration in a distracted world",
    },
    {
      title: "Peak: Secrets from the New Science of Expertise",
      author: "Anders Ericsson",
      why: "Learn the science behind mastering any skill",
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      why: "Build systems for lasting behavior change",
    },
    {
      title: "Emotional Intelligence",
      author: "Daniel Goleman",
      why: "Develop crucial skills for success in life and work",
    },
  ];

  const keyPrinciples = [
    "Start with respect for yourself and your learning process",
    "Embrace discomfort - growth happens outside your comfort zone",
    "Focus on process, not just outcomes",
    "Consistency beats intensity - small daily actions compound",
    "Reflection is as important as action",
    "Your environment shapes your behavior - design it wisely",
  ];

  const successHabits = [
    {
      habit: "Morning Routine Excellence",
      description: "Start each day with intention: meditation, exercise, journaling, and goal review",
      icon: Clock,
      impact: "High"
    },
    {
      habit: "Deep Work Sessions",
      description: "Dedicated 90-minute blocks of uninterrupted, focused work on your most important tasks",
      icon: Zap,
      impact: "Critical"
    },
    {
      habit: "Continuous Learning",
      description: "Read 30-60 minutes daily, listen to educational podcasts, take online courses",
      icon: BookOpen,
      impact: "High"
    },
    {
      habit: "Physical Fitness",
      description: "Exercise 4-5 times weekly - your body's energy fuels your mind's performance",
      icon: Award,
      impact: "Critical"
    },
    {
      habit: "Relationship Building",
      description: "Invest in meaningful connections, network authentically, mentor others",
      icon: Users,
      impact: "High"
    },
    {
      habit: "Evening Reflection",
      description: "Review your day, celebrate wins, identify improvements, plan tomorrow",
      icon: Brain,
      impact: "Medium"
    },
  ];

  const commonPitfalls = [
    {
      pitfall: "Perfectionism Paralysis",
      solution: "Embrace 'progress over perfection' - ship before you're ready, iterate and improve",
      icon: Target
    },
    {
      pitfall: "Lack of Clear Goals",
      solution: "Set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound) and review them weekly",
      icon: Eye
    },
    {
      pitfall: "Inconsistent Action",
      solution: "Build systems and routines that make success inevitable, not dependent on willpower alone",
      icon: CheckCircle2
    },
    {
      pitfall: "Ignoring Health",
      solution: "Prioritize sleep (7-9 hours), nutrition, and exercise - they're success multipliers, not luxuries",
      icon: Heart
    },
    {
      pitfall: "Fear of Failure",
      solution: "Reframe failure as feedback - each setback contains valuable lessons for growth",
      icon: Shield
    },
    {
      pitfall: "Comparison Trap",
      solution: "Focus on your own progress, not others' highlight reels - your only competition is yesterday's you",
      icon: TrendingUp
    },
  ];

  const mindsetShifts = [
    {
      from: "Fixed Mindset: 'I'm not good at this'",
      to: "Growth Mindset: 'I'm not good at this YET, but I can learn'",
      icon: TrendingUp
    },
    {
      from: "Victim: 'Things happen to me'",
      to: "Creator: 'I create my circumstances through my choices'",
      icon: Rocket
    },
    {
      from: "Short-term: 'I want results now'",
      to: "Long-term: 'I trust the process and play the long game'",
      icon: Clock
    },
    {
      from: "Scarcity: 'There's not enough for everyone'",
      to: "Abundance: 'Success breeds success, collaboration creates more'",
      icon: Sparkles
    },
    {
      from: "Perfectionist: 'It must be perfect before I start'",
      to: "Progressive: 'Done is better than perfect, I'll iterate'",
      icon: CheckCircle2
    },
    {
      from: "Excuse-driven: 'I don't have time/resources'",
      to: "Solution-focused: 'How can I make this work with what I have?'",
      icon: Lightbulb
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      {/* Stunning Hero Section */}
      <section className="relative overflow-hidden py-28 md:py-40 bg-gradient-to-br from-primary via-primary-light to-primary-dark">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.1) 1px, transparent 0)', backgroundSize: '50px 50px' }}></div>
        </div>
        
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm px-8 py-4 rounded-full border-2 border-white/30">
              <Sparkles className="h-6 w-6 text-white" />
              <span className="font-black text-white text-lg">Your Complete Success Guide</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none">
              The Ultimate
              <span className="block bg-gradient-to-r from-white via-green-100 to-white bg-clip-text text-transparent mt-2">
                Success Roadmap
              </span>
            </h1>
            
            <div className="h-2 w-32 bg-gradient-to-r from-white to-green-200 rounded-full mx-auto"></div>
            
            <p className="text-2xl md:text-3xl text-white/95 max-w-3xl mx-auto leading-relaxed font-semibold">
              A comprehensive, science-backed guide to achieving extraordinary success through deliberate skill development and proven psychological principles
            </p>
            
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="text-center">
                <p className="text-5xl font-black text-white mb-2">12</p>
                <p className="text-white/90 font-medium">Months Program</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-black text-white mb-2">5</p>
                <p className="text-white/90 font-medium">Success Phases</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-black text-white mb-2">100+</p>
                <p className="text-white/90 font-medium">Action Steps</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section - Enhanced */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-white to-muted/30 rounded-[2rem] p-12 md:p-16 shadow-xl border-2 border-primary/10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-20 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
                <h2 className="text-5xl md:text-6xl font-black text-gray-900">Begin Your Journey</h2>
              </div>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p className="text-2xl font-semibold text-primary">
                  Welcome to a transformative journey of intentional growth and extraordinary achievement.
                </p>
                <p>
                  This roadmap synthesizes <strong className="text-gray-900">cutting-edge insights from leading psychologists, neuroscientists, and world-class performers</strong> to provide you with a clear, actionable path to success. Whether you're building a career, mastering a craft, or transforming your life, this guide will show you the way.
                </p>
                <p>
                  <strong className="text-gray-900">The foundation of lasting success rests on three pillars:</strong>
                </p>
                <div className="grid md:grid-cols-3 gap-6 pt-4">
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border-2 border-primary/20">
                    <Brain className="h-8 w-8 text-primary mb-3" />
                    <h4 className="font-bold text-gray-900 mb-2">Understanding Your Mind</h4>
                    <p className="text-sm text-gray-600">How your brain learns, forms habits, and creates lasting change</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl border-2 border-secondary/20">
                    <Target className="h-8 w-8 text-secondary mb-3" />
                    <h4 className="font-bold text-gray-900 mb-2">Strategic Skill Selection</h4>
                    <p className="text-sm text-gray-600">Choosing the right skills that create maximum life impact</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-secondary/5 rounded-xl border-2 border-primary/20">
                    <Zap className="h-8 w-8 text-primary mb-3" />
                    <h4 className="font-bold text-gray-900 mb-2">Deliberate Practice</h4>
                    <p className="text-sm text-gray-600">Intentional, focused action that accelerates your growth</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-xl border-l-4 border-primary mt-8">
                  <p className="text-xl font-bold text-gray-900">
                    "Success is not an accident. It's the inevitable result of consistent, deliberate action toward clearly defined goals."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles - Enhanced */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-muted/50 via-white to-accent/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full mb-6">
              <Star className="h-5 w-5 text-primary" />
              <span className="font-bold text-primary">Core Foundation</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
              Success Principles
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These six foundational principles will guide every step of your journey to mastery
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {principles.map((principle, index) => (
              <div 
                key={index} 
                className="group relative bg-white p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-scale-in overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${principle.color} opacity-10 rounded-full blur-2xl`}></div>
                
                <div className="relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${principle.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <principle.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{principle.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Principles List */}
      <section className="py-16 md:py-24 gradient-elegant">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Guiding Principles for Success</h2>
            <div className="grid gap-4">
              {keyPrinciples.map((principle, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-6 rounded-xl bg-background/80 backdrop-blur-sm shadow-md animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg text-foreground">{principle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The ONE Skill Philosophy */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-background px-6 py-3 rounded-full">
              <Star className="h-5 w-5" />
              <span className="font-semibold">The Power of Focus</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">Pick ONE Skill, Master It Completely</h2>
            <div className="prose prose-lg max-w-none text-left">
              <p className="text-muted-foreground leading-relaxed text-lg">
                The most common mistake in personal development is trying to improve everything at once. Research in cognitive psychology consistently shows that <strong className="text-foreground">divided attention leads to shallow learning</strong>.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Instead, follow this proven approach:
              </p>
              <div className="bg-background/80 backdrop-blur-sm p-8 rounded-2xl shadow-md space-y-4 not-prose">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary">1</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Choose Strategically</h4>
                    <p className="text-muted-foreground">Select a skill that aligns with your values and long-term goals. Ask: "What skill, if mastered, would have the biggest positive impact on my life?"</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary">2</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Commit Fully</h4>
                    <p className="text-muted-foreground">Dedicate at least 6-12 months to this one skill. Research shows it takes approximately 10,000 hours of deliberate practice to achieve mastery.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary">3</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Practice Deliberately</h4>
                    <p className="text-muted-foreground">Focus on aspects just beyond your current ability. This "sweet spot" of challenge maximizes learning and neuroplasticity.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Roadmap */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Your 12-Month Transformation Roadmap
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A structured, phase-by-phase guide to building expertise
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto space-y-8">
            {roadmapSteps.map((phase, phaseIndex) => (
              <div 
                key={phaseIndex} 
                className="relative p-8 rounded-2xl gradient-card shadow-md animate-scale-in"
                style={{ animationDelay: `${phaseIndex * 0.1}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-background flex items-center justify-center font-bold text-2xl shadow-glow">
                      {phaseIndex + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{phase.phase}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">{phase.duration}</span>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {phase.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Habits */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full mb-6">
                <Award className="h-5 w-5 text-primary" />
                <span className="font-bold text-primary">Daily Excellence</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                6 Habits of Highly Successful People
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These daily habits separate high achievers from everyone else - integrate them into your life
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {successHabits.map((item, index) => (
                <div 
                  key={index}
                  className="group bg-gradient-to-br from-white to-blue-50/30 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <item.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.impact === 'Critical' ? 'bg-red-100 text-red-700' :
                      item.impact === 'High' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {item.impact} Impact
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.habit}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Common Pitfalls */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-red-50/30 via-white to-orange-50/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-red-100 px-6 py-3 rounded-full mb-6">
                <Shield className="h-5 w-5 text-red-600" />
                <span className="font-bold text-red-600">Avoid These Mistakes</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Common Pitfalls & Solutions
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Learn from others' mistakes - recognize these traps early and avoid them
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {commonPitfalls.map((item, index) => (
                <div 
                  key={index}
                  className="group bg-white p-8 rounded-2xl border-2 border-red-100 hover:border-red-300 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-500">
                      <item.icon className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold mb-2">
                        PITFALL
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{item.pitfall}</h3>
                    </div>
                  </div>
                  <div className="pl-18">
                    <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold mb-2">
                      SOLUTION
                    </div>
                    <p className="text-gray-700 leading-relaxed font-medium">{item.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mindset Shifts */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-purple-50/30 via-white to-blue-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-purple-100 px-6 py-3 rounded-full mb-6">
                <Brain className="h-5 w-5 text-purple-600" />
                <span className="font-bold text-purple-600">Transform Your Thinking</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Essential Mindset Shifts
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Success starts in the mind - adopt these empowering beliefs to unlock your potential
              </p>
            </div>
            
            <div className="space-y-6">
              {mindsetShifts.map((shift, index) => (
                <div 
                  key={index}
                  className="group bg-white p-8 rounded-2xl border-2 border-purple-100 hover:border-purple-300 shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <shift.icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <div className="flex-1 grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                          OLD MINDSET
                        </div>
                        <p className="text-gray-600 font-medium line-through">{shift.from}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <ArrowRight className="h-8 w-8 text-primary flex-shrink-0 hidden md:block" />
                        <div className="space-y-2 flex-1">
                          <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                            NEW MINDSET
                          </div>
                          <p className="text-gray-900 font-bold text-lg">{shift.to}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Reading */}
      <section className="py-16 md:py-24 gradient-elegant">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Essential Reading</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Books That Will Change Your Perspective</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These carefully selected books provide the scientific foundation for this roadmap
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {recommendedBooks.map((book, index) => (
                <div 
                  key={index} 
                  className="p-6 rounded-xl bg-background/80 backdrop-blur-sm shadow-md hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">{book.title}</h3>
                      <p className="text-sm text-primary mb-2">by {book.author}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{book.why}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Your Success Blueprint */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-white to-cyan-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full mb-6">
                <Rocket className="h-5 w-5" />
                <span className="font-bold">Start Today</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
                Your Success Action Plan
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Knowledge without action is worthless - here's your step-by-step plan to start immediately
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-2xl border-2 border-primary/20 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">Today's Actions</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-green-700 font-bold">1</span>
                    </div>
                    <p className="text-gray-700 font-medium">Choose ONE skill you want to master and write it down</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-green-700 font-bold">2</span>
                    </div>
                    <p className="text-gray-700 font-medium">Practice that skill for at least 30 minutes with full focus</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-green-700 font-bold">3</span>
                    </div>
                    <p className="text-gray-700 font-medium">Write 3 clear goals for the next 90 days</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-green-700 font-bold">4</span>
                    </div>
                    <p className="text-gray-700 font-medium">Find one mentor or community related to your skill</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-green-700 font-bold">5</span>
                    </div>
                    <p className="text-gray-700 font-medium">Read 10 pages of a book on personal development</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 rounded-2xl border-2 border-secondary/20 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">This Week's Goals</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-medium">Practice your chosen skill for 7 hours total (1 hour daily)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-medium">Wake up 1 hour earlier to establish a morning routine</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-medium">Exercise at least 3 times for 30+ minutes each</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-medium">Complete one small project applying your new skill</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-medium">Journal daily about your progress and insights</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gradient-to-br from-primary via-primary-light to-primary-dark p-12 rounded-3xl text-center text-white">
              <h3 className="text-3xl md:text-4xl font-black mb-4">The Success Formula</h3>
              <p className="text-2xl font-bold mb-2">Clarity × Consistency × Time = Mastery</p>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                Know exactly what you want (Clarity), show up every single day (Consistency), and give it enough time to compound (Time). This simple formula creates extraordinary results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-primary-dark to-secondary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-background/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-background/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container relative mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-background">
              Your Journey Begins Now
            </h2>
            <p className="text-xl text-background/90 leading-relaxed">
              Remember: transformation is not about perfection, it's about progress. Take the first step today, and commit to showing up consistently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90 rounded-full shadow-xl">
                <Link to="/articles">
                  Read More Articles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-background text-background hover:bg-background/10 rounded-full">
                <Link to="/contact">
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SuccessRoadmap;

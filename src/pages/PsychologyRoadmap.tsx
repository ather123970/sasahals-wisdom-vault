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
  Star
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PsychologyRoadmap = () => {
  const principles = [
    {
      title: "Self-Awareness",
      description: "Understanding your strengths, weaknesses, values, and motivations",
      icon: Brain,
    },
    {
      title: "Growth Mindset",
      description: "Believing in your ability to develop and improve through effort",
      icon: TrendingUp,
    },
    {
      title: "Emotional Intelligence",
      description: "Recognizing and managing your emotions and those of others",
      icon: Users,
    },
    {
      title: "Deliberate Practice",
      description: "Focused, structured practice aimed at improvement",
      icon: Target,
    },
  ];

  const roadmapSteps = [
    {
      phase: "Phase 1: Foundation",
      duration: "Weeks 1-4",
      steps: [
        "Begin with self-reflection: Journal daily about your thoughts, feelings, and reactions",
        "Read 'Thinking, Fast and Slow' by Daniel Kahneman to understand your cognitive biases",
        "Practice mindfulness meditation for 10 minutes daily",
        "Identify your core values and create a personal mission statement",
        "Complete a personality assessment (Myers-Briggs or Big Five)",
      ],
    },
    {
      phase: "Phase 2: Skill Selection",
      duration: "Weeks 5-8",
      steps: [
        "Research and list skills aligned with your goals and values",
        "Choose ONE skill to master - resist the temptation to multitask",
        "Break down the skill into sub-components and learning milestones",
        "Find mentors or experts in your chosen field",
        "Create a detailed 90-day learning plan with measurable goals",
      ],
    },
    {
      phase: "Phase 3: Deep Practice",
      duration: "Months 3-6",
      steps: [
        "Practice deliberately for 1-2 hours daily with full concentration",
        "Apply the '80/20 rule': Focus on the 20% of activities that yield 80% of results",
        "Seek immediate feedback and adjust your approach continuously",
        "Study works by Cal Newport ('Deep Work') and Anders Ericsson ('Peak')",
        "Track your progress weekly and celebrate small wins",
      ],
    },
    {
      phase: "Phase 4: Integration",
      duration: "Months 7-12",
      steps: [
        "Apply your skill in real-world projects or challenges",
        "Teach others what you've learned to deepen your understanding",
        "Join communities of practitioners for peer learning",
        "Read 'Atomic Habits' by James Clear to maintain consistency",
        "Reflect on your journey and plan for continuous improvement",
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

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 gradient-hero">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-background/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-glow">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-semibold text-primary">Personal Development Guide</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-background">
              The Complete Psychology & Skill Mastery Roadmap
            </h1>
            <p className="text-xl md:text-2xl text-background/90 max-w-3xl mx-auto leading-relaxed">
              A comprehensive, evidence-based guide to transforming your life through psychological principles and deliberate skill development
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Respectfully, Let's Begin Your Journey</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Welcome to a transformative journey of self-improvement grounded in psychological science and proven methodologies. This roadmap synthesizes insights from leading psychologists, neuroscientists, and skill acquisition experts to provide you with a clear path to personal excellence.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                The foundation of this approach rests on a simple yet powerful truth: <strong className="text-foreground">genuine transformation comes from understanding how your mind works, choosing the right skills to develop, and practicing with intention.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Core Psychological Principles
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              These foundational concepts will guide your entire journey
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {principles.map((principle, index) => (
              <div 
                key={index} 
                className="group p-8 rounded-2xl gradient-card shadow-md hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <principle.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">{principle.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
                  </div>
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

export default PsychologyRoadmap;

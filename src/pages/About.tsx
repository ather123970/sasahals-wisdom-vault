import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { GraduationCap, Award, Users, BookOpen, Target, Heart, TrendingUp, Sparkles } from "lucide-react";

const About = () => {
  const professionalRoles = [
    "Teaching Faculty at Beaconhouse School System, Abbottabad",
    "Principal of Army Public Schools",
    "Principal of HMC Girls Higher Secondary School",
    "Founding Principal of Cantonment Public Girls School & College, Abbottabad",
    "Founding Principal of The Educators School, Havelian Campus",
    "Current: Principal at Sir Syed College, Wah Cantt (Campus 2)"
  ];

  const awards = [
    {
      title: "Best Performance Award",
      organization: "United Nations Office for the Coordination of Humanitarian Affairs (OCHA Pakistan)",
      icon: Award
    },
    {
      title: "Excellence Award",
      organization: "USAID Pakistan for outstanding services",
      icon: Award
    },
    {
      title: "Gold Medal",
      organization: "International Rescue Committee (IRC) for promoting health through education",
      icon: Award
    }
  ];

  const affiliations = [
    "Member of the Advisory Board for Wings International - Journal focused on Pakistan's diplomacy",
    "Provincial Coordinator for Khyber Pakhtunkhwa (KPK) at Pakistan International Human Rights Organization"
  ];

  const expertise = [
    {
      icon: GraduationCap,
      title: "Educationist & Legal Advisor",
      description: "LLB from University of Peshawar with Advanced Degrees in Education"
    },
    {
      icon: BookOpen,
      title: "Prolific Writer",
      description: "Contributing to diplomatic magazines focusing on Pakistan's education policy and quality education promotion"
    },
    {
      icon: Users,
      title: "Educational Leadership",
      description: "Over two decades of visionary leadership shaping educational excellence across multiple prestigious institutions"
    },
    {
      icon: Target,
      title: "International Projects",
      description: "Beaconhouse Projects, City School Project, UN/USAID Education Consultancy Projects"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Stunning Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 bg-gradient-to-br from-primary/10 via-background to-muted/30">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(56, 142, 120, 0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          </div>
          
          <div className="container relative mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border-2 border-primary/20 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-primary">Educational Leader</span>
              </div>
              
              {/* Title */}
              <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight">
                <span className="block text-gray-900 mb-2">About</span>
                <span className="block bg-gradient-to-r from-primary via-primary-light to-secondary bg-clip-text text-transparent">
                  Sabahat
                </span>
              </h1>
              
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
              
              {/* Description */}
              <p className="text-xl md:text-2xl text-gray-700 font-semibold max-w-3xl mx-auto">
                Eminent Educationist, Legal Advisor & Prolific Writer - A trailblazer whose name resonates with excellence, accolades, and unwavering dedication to educational transformation
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-8 pt-8">
                <div className="text-center">
                  <p className="text-4xl font-black text-primary mb-2">25+</p>
                  <p className="text-sm text-gray-600 font-medium">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-black text-primary mb-2">1000+</p>
                  <p className="text-sm text-gray-600 font-medium">Students Mentored</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-black text-primary mb-2">50+</p>
                  <p className="text-sm text-gray-600 font-medium">Articles Published</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Biography Section with Cards */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {/* Introduction Card */}
              <div className="bg-gradient-to-br from-card to-muted/30 rounded-[2rem] p-10 md:p-14 shadow-xl border-2 border-primary/10 mb-12 animate-slide-up">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2 h-16 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900">My Journey</h2>
                </div>
                
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p className="text-2xl font-bold text-primary">
                    Ms. Sabahat Ali - An Embodiment of Educational Prowess
                  </p>
                  <p className="text-xl">
                    With over two decades of remarkable leadership, <span className="font-bold text-primary">Ms. Sabahat Ali</span> has not only guided the educational journey but has also shaped it with her visionary leadership and unwavering dedication to excellence. She is not just a leader; she is a <span className="font-semibold text-primary">trailblazer</span> whose name resonates with accolades and honors.
                  </p>
                  <p>
                    As a <span className="font-semibold">prolific writer contributing to diplomatic magazines</span>, Ms. Sabahat focuses on Pakistan's education policy and promotion of quality education to project a soft, progressive image of the country. Her writings emphasize that <span className="font-semibold">education is the foundation of a nation's soft power</span>, reflecting the intellectual capital and cultural depth of Pakistan.
                  </p>
                  <p>
                    Her multifaceted persona enriches not only the educational landscape but also the social fabric of our community. Fluent in the languages of academia, Ms. Sabahat Ali effortlessly navigates the corridors of education, leaving an indelible mark wherever she treads.
                  </p>
                  <p>
                    With a diverse educational background including an <span className="font-semibold text-primary">LLB from University of Peshawar</span> and <span className="font-semibold text-primary">Advanced Degrees in Education</span>, Ms. Sabahat brings a wealth of knowledge and expertise to her role as an Educationalist and Legal Advisor. Her commitment to lifelong learning is evident through her participation in numerous trainings and workshops, further enriching her leadership capabilities.
                  </p>
                </div>
              </div>
              
              {/* Core Values Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="group bg-gradient-to-br from-card to-muted/20 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Heart className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Passion</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Dedicated to inspiring and empowering students to reach their full potential through innovative education.
                  </p>
                </div>
                
                <div className="group bg-gradient-to-br from-card to-muted/20 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Committed to maintaining the highest standards in education and fostering academic achievement.
                  </p>
                </div>
                
                <div className="group bg-gradient-to-br from-card to-muted/20 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <TrendingUp className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Growth</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Fostering continuous learning and development for both students and educators.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission - Stunning Cards */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-muted/50 via-background to-accent/30">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Vision & Mission</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Vision Card */}
                <div className="group relative bg-gradient-to-br from-primary via-primary-dark to-secondary p-10 rounded-[2rem] shadow-2xl hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <Target className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-3xl font-black text-white">Vision</h3>
                    </div>
                    <p className="text-white/95 text-lg leading-relaxed">
                      To create educational environments where every student discovers their potential and develops into confident, capable individuals who contribute positively to society.
                    </p>
                  </div>
                </div>
                
                {/* Mission Card */}
                <div className="group relative bg-gradient-to-br from-primary via-primary-light to-primary-dark p-10 rounded-[2rem] shadow-2xl hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <Heart className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-3xl font-black text-white">Mission</h3>
                    </div>
                    <p className="text-white/95 text-lg leading-relaxed">
                      To provide quality education that combines academic excellence with character development, preparing students not just for exams, but for life.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Roles - Enhanced */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Professional Journey</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
                <p className="text-xl text-gray-600 mt-6">Leadership Positions & Institutional Excellence</p>
              </div>
              
              <div className="space-y-4">
                {professionalRoles.map((role, index) => (
                  <div key={index} className="group bg-gradient-to-r from-white to-primary/5 p-6 rounded-2xl border-2 border-primary/10 hover:border-primary/30 shadow-lg hover:shadow-xl transition-all duration-500 hover:translate-x-2 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-black text-lg group-hover:scale-110 transition-transform">
                        {index + 1}
                      </div>
                      <p className="text-lg font-semibold text-gray-800 group-hover:text-primary transition-colors">
                        {role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* International Projects Section */}
              <div className="mt-16 bg-gradient-to-br from-primary/5 to-secondary/5 p-10 rounded-3xl border-2 border-primary/20">
                <h3 className="text-3xl font-black text-gray-900 mb-6 text-center">International Projects & Consultancy</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                    <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
                    <p className="font-bold text-gray-900">Beaconhouse Projects</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <p className="font-bold text-gray-900">City School Project</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                    <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                    <p className="font-bold text-gray-900">UN / USAID Education Consultancy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Awards & Honors - Premium Grid */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-green-50/50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full mb-6">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="font-bold text-primary">Recognition of Excellence</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Awards & Honors</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {awards.map((award, index) => (
                  <div key={index} className="group bg-white p-10 rounded-3xl border-2 border-primary/10 hover:border-primary/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 text-center" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                      <award.icon className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-4">{award.title}</h3>
                    <p className="text-gray-700 leading-relaxed font-medium">{award.organization}</p>
                  </div>
                ))}
              </div>
              
              {/* Additional Affiliations */}
              <div className="mt-16 bg-gradient-to-r from-white to-primary/5 p-10 rounded-3xl border-2 border-primary/20 shadow-lg">
                <h3 className="text-3xl font-black text-gray-900 mb-8 text-center">Professional Affiliations</h3>
                <div className="space-y-4">
                  {affiliations.map((affiliation, index) => (
                    <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all">
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-lg text-gray-800 font-medium">{affiliation}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Expertise Cards */}
              <div className="mt-16">
                <h3 className="text-4xl font-black text-gray-900 mb-12 text-center">Areas of Expertise</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {expertise.map((item, index) => (
                    <div key={index} className="group bg-white p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                          <item.icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                          <p className="text-gray-600 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA - Stunning Call to Action */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-background via-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-gradient-to-br from-primary via-primary-dark to-secondary p-12 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                
                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 rounded-full backdrop-blur-sm mb-6">
                    <BookOpen className="h-5 w-5 text-white" />
                    <span className="text-sm font-bold text-white">50+ Articles</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Explore My Articles</h2>
                  <p className="text-xl text-white/95 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Read more about education, leadership, and student development. Discover insights from years of experience in transforming education.
                  </p>
                  
                  <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-black text-xl px-12 py-8 rounded-2xl shadow-2xl hover:shadow-white/30 hover:scale-105 transition-all duration-500">
                    <Link to="/articles" className="flex items-center gap-3">
                      View All Articles
                      <Sparkles className="h-6 w-6" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;

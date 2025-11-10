import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { GraduationCap, Award, Users, BookOpen, Target, Heart, TrendingUp, Sparkles } from "lucide-react";

const About = () => {
  const timeline = [
    {
      year: "1995",
      title: "Started Teaching Career",
      description: "Began journey as an educator at Army Public Schools"
    },
    {
      year: "2005",
      title: "Senior Faculty Position",
      description: "Promoted to senior faculty member, leading curriculum development"
    },
    {
      year: "2015",
      title: "Vice Principal",
      description: "Appointed Vice Principal, focusing on academic excellence"
    },
    {
      year: "2020",
      title: "Principal",
      description: "Became Principal of Sir Syed College, Wah Cantt (Campus 2)"
    }
  ];

  const achievements = [
    {
      icon: GraduationCap,
      title: "Educational Excellence",
      description: "Led institutions to consistently achieve top academic results"
    },
    {
      icon: Award,
      title: "Recognition & Awards",
      description: "Received multiple awards for outstanding contribution to education"
    },
    {
      icon: Users,
      title: "Student Development",
      description: "Mentored thousands of students throughout career"
    },
    {
      icon: BookOpen,
      title: "Curriculum Innovation",
      description: "Developed innovative teaching methodologies and programs"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Stunning Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 bg-gradient-to-br from-primary/5 via-blue-50/50 to-white">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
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
                <span className="block bg-gradient-to-r from-primary via-blue-500 to-secondary bg-clip-text text-transparent">
                  Sahabat
                </span>
              </h1>
              
              <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
              
              {/* Description */}
              <p className="text-xl md:text-2xl text-gray-700 font-semibold max-w-2xl mx-auto">
                Principal & Educator dedicated to transforming education and inspiring the next generation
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
              <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-[2rem] p-10 md:p-14 shadow-xl border-2 border-primary/10 mb-12 animate-slide-up">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2 h-16 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
                  <h2 className="text-4xl md:text-5xl font-black text-gray-900">My Journey</h2>
                </div>
                
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p className="text-xl">
                    <span className="font-bold text-primary">Sahabat</span> is the principal of <span className="font-semibold text-primary">Sir Syed College Wah Cantt, Campus 2</span>, and has decades of experience teaching at <span className="font-semibold text-primary">Army Public Schools</span>. Her journey in education has been marked by an unwavering commitment to student success and innovative pedagogical approaches.
                  </p>
                  <p>
                    With a deep understanding of both traditional and modern educational methodologies, she has successfully bridged the gap between classical learning principles and contemporary teaching practices. Her leadership style emphasizes collaboration, continuous improvement, and creating nurturing environments where both students and teachers can thrive.
                  </p>
                  <p>
                    Throughout her career, she has been instrumental in implementing programs that focus on holistic student development, ensuring that academic excellence is complemented by character building, critical thinking, and social responsibility.
                  </p>
                </div>
              </div>
              
              {/* Core Values Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="group bg-gradient-to-br from-white to-blue-50/20 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Heart className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Passion</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Dedicated to inspiring and empowering students to reach their full potential through innovative education.
                  </p>
                </div>
                
                <div className="group bg-gradient-to-br from-white to-cyan-50/20 p-8 rounded-2xl border-2 border-secondary/10 hover:border-secondary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Committed to maintaining the highest standards in education and fostering academic achievement.
                  </p>
                </div>
                
                <div className="group bg-gradient-to-br from-white to-blue-50/20 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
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
        <section className="py-20 md:py-32 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/30">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Vision & Mission</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Vision Card */}
                <div className="group relative bg-gradient-to-br from-primary via-blue-600 to-secondary p-10 rounded-[2rem] shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(59,130,246,0.5)] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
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
                <div className="group relative bg-gradient-to-br from-secondary via-cyan-600 to-primary p-10 rounded-[2rem] shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(6,182,212,0.5)] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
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

        {/* Career Timeline - Enhanced */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Career Journey</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
                <p className="text-xl text-gray-600 mt-6">Milestones of Excellence in Education</p>
              </div>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-blue-400 to-secondary transform md:-translate-x-1/2 rounded-full"></div>
                
                <div className="space-y-16">
                  {timeline.map((item, index) => (
                    <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-slide-up`} style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                        <div className="group bg-gradient-to-br from-white to-blue-50/30 p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                          <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white font-black text-sm rounded-full mb-4">{item.year}</div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                          <p className="text-gray-600 text-lg">{item.description}</p>
                        </div>
                      </div>
                      {/* Timeline Dot */}
                      <div className="absolute left-0 md:left-1/2 w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-full transform md:-translate-x-1/2 top-8 border-4 border-white shadow-lg group-hover:scale-125 transition-transform"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements - Premium Grid */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-blue-50/50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Key Achievements</h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="group bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-primary/10 hover:border-primary/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <achievement.icon className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{achievement.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA - Stunning Call to Action */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-white via-blue-50/30 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-gradient-to-br from-primary via-blue-600 to-secondary p-12 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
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

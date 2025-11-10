import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Award, ArrowRight, Sparkles, TrendingUp, Brain, Rocket } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { articles as defaultArticles, Article } from "@/data/articles";

const Index = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  
  useEffect(() => {
    const storedArticles = localStorage.getItem("articles");
    if (storedArticles) {
      setArticles(JSON.parse(storedArticles));
    } else {
      setArticles(defaultArticles);
      localStorage.setItem("articles", JSON.stringify(defaultArticles));
    }
  }, []);
  
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      {/* SPECTACULAR Hero Section - Professional Green */}
      <section className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-white via-muted/40 to-white">
        {/* Dynamic Background with Mesh Gradient */}
        <div className="absolute inset-0">
          {/* Magnificent Animated Gradient Orbs */}
          <div className="absolute top-0 -left-4 w-[500px] h-[500px] bg-primary/15 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
          <div className="absolute top-0 -right-4 w-[450px] h-[450px] bg-secondary/15 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-8 left-20 w-[480px] h-[480px] bg-primary/12 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
          <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
          
          {/* Elegant Geometric Pattern */}
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(56, 142, 120, 0.08) 1px, transparent 0)', backgroundSize: '50px 50px' }}></div>
          
          {/* Mesmerizing Floating Particles */}
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary/30 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-secondary/30 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-primary/30 rounded-full animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary/40 rounded-full animate-ping" style={{ animationDuration: '6s', animationDelay: '1.5s' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-secondary/30 rounded-full animate-ping" style={{ animationDuration: '4.5s', animationDelay: '0.5s' }}></div>
        </div>

        <div className="container relative mx-auto px-4 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Content Column */}
              <div className="space-y-10 animate-fade-in">
                {/* Animated Badge */}
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-2 border-primary/20 backdrop-blur-sm">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <span className="text-sm font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">✦ Empowering Education Since 2000 ✦</span>
                </div>

                {/* Hero Title with Advanced Typography */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h1 className="text-7xl md:text-9xl font-black leading-none tracking-tight">
                      <span className="block text-gray-900 drop-shadow-sm">Inspiring</span>
                      <span className="block bg-gradient-to-r from-primary via-primary-light to-primary bg-clip-text text-transparent animate-shimmer" style={{ backgroundSize: '200% auto' }}>
                        Excellence
                      </span>
                    </h1>
                    <div className="flex items-center gap-5 mt-4">
                      <div className="h-2 w-20 bg-gradient-to-r from-primary via-primary-light to-primary rounded-full shadow-lg"></div>
                      <p className="text-3xl md:text-5xl font-black text-gray-800">with <span className="text-primary">Sabahat</span></p>
                    </div>
                  </div>
                </div>

                {/* Role & Description */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
                    <p className="text-2xl md:text-3xl font-bold text-gray-800">Principal & Educational Visionary</p>
                  </div>
                  <p className="text-lg text-gray-600 leading-relaxed pl-7 max-w-xl">
                    Pioneering transformative education at <span className="font-semibold text-primary">Sir Syed College</span> & <span className="font-semibold text-primary">Army Public Schools</span>. Shaping minds, building futures, and creating leaders who inspire change.
                  </p>
                </div>

                {/* CTA Buttons with Enhanced Design */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <Button asChild size="lg" className="relative overflow-hidden bg-gradient-to-r from-primary via-primary-light to-primary-dark hover:scale-105 text-white font-black shadow-2xl hover:shadow-primary/60 transition-all duration-500 text-xl px-12 py-8 rounded-3xl group border-0">
                    <Link to="/articles" className="relative z-10 flex items-center gap-3">
                      <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                      Explore Articles
                      <Sparkles className="h-6 w-6 group-hover:rotate-12 group-hover:scale-110 transition-all" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-3 border-primary/50 hover:border-primary hover:bg-primary/10 text-primary font-black text-xl px-12 py-8 rounded-3xl backdrop-blur-sm bg-white/60 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 group">
                    <Link to="/about" className="flex items-center gap-3">
                      About Me
                      <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform" />
                    </Link>
                  </Button>
                </div>

                {/* Social Proof Bar */}
                <div className="flex flex-wrap gap-8 pt-6 border-t border-gray-200/50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">50+</p>
                      <p className="text-sm text-gray-600">Articles</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center">
                      <Users className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">1000+</p>
                      <p className="text-sm text-gray-600">Students</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">20+</p>
                      <p className="text-sm text-gray-600">Years</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Column - Premium 3D Card Stack */}
              <div className="relative lg:h-[600px] animate-scale-in" style={{ animationDelay: '0.3s' }}>
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/20 blur-3xl opacity-50 rounded-full"></div>
                
                {/* Spectacular Feature Card with Enhanced 3D */}
                <div className="relative bg-gradient-to-br from-white/90 to-muted/50 backdrop-blur-2xl rounded-[2rem] p-10 shadow-[0_25px_50px_-12px_rgba(56,142,120,0.4)] border-2 border-primary/10 hover:shadow-[0_30px_60px_-15px_rgba(56,142,120,0.5)] transition-all duration-500" style={{ transform: 'perspective(1200px) rotateY(-8deg) rotateX(2deg)' }}>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                        <span className="text-3xl font-black text-white">S</span>
                      </div>
                      <div>
                        <p className="text-xl font-bold text-gray-900">Sabahat</p>
                        <p className="text-sm text-gray-500">Educational Leader</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50"></div>
                  </div>

                  {/* Floating Achievement Cards */}
                  <div className="space-y-4">
                    <div className="group relative bg-gradient-to-br from-white to-muted/30 p-7 rounded-[1.5rem] border-2 border-primary/10 shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                      <div className="relative flex items-start gap-4">
                        <div className="mt-1 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <TrendingUp className="h-7 w-7 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-500 mb-1">IMPACT METRICS</p>
                          <p className="text-3xl font-black text-gray-900 mb-2">95% Success Rate</p>
                          <p className="text-sm text-gray-600">Students achieving excellence in academics and character</p>
                        </div>
                      </div>
                    </div>

                    <div className="group relative bg-gradient-to-br from-white to-cyan-50/30 p-7 rounded-[1.5rem] border-2 border-secondary/10 shadow-xl hover:shadow-2xl hover:border-secondary/30 transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                      <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
                      <div className="relative flex items-start gap-4">
                        <div className="mt-1 w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Brain className="h-7 w-7 text-secondary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-500 mb-1">INNOVATION</p>
                          <p className="text-3xl font-black text-gray-900 mb-2">Future-Ready</p>
                          <p className="text-sm text-gray-600">Modern teaching methods for tomorrow's challenges</p>
                        </div>
                      </div>
                    </div>

                    <div className="group relative bg-gradient-to-br from-primary via-primary-light to-primary-dark p-8 rounded-[1.5rem] shadow-[0_20px_40px_-10px_rgba(56,142,120,0.5)] hover:shadow-[0_25px_50px_-12px_rgba(56,142,120,0.6)] transition-all duration-500 hover:-translate-y-2 hover:scale-105 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="relative flex items-center justify-between text-white">
                        <div>
                          <p className="text-sm font-semibold mb-1 opacity-90">TOTAL PUBLICATIONS</p>
                          <p className="text-4xl font-black">50+</p>
                        </div>
                        <Sparkles className="h-12 w-12 opacity-20" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Magnificent Floating Decorative Elements */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-3xl opacity-25 blur-2xl animate-float shadow-lg"></div>
                <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-primary via-primary-light to-primary-dark rounded-full opacity-25 blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 -right-6 w-20 h-20 bg-white/60 backdrop-blur-md rounded-2xl shadow-2xl animate-float border border-primary/20" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-1/4 -left-6 w-24 h-24 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center space-y-4 p-8 rounded-2xl gradient-card shadow-md hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary group-hover:scale-110 transition-transform">
                <BookOpen className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Expert Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Decades of educational experience distilled into practical wisdom
              </p>
            </div>
            <div className="group text-center space-y-4 p-8 rounded-2xl gradient-card shadow-md hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 text-secondary-foreground group-hover:scale-110 transition-transform">
                <Users className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Student-Centered</h3>
              <p className="text-muted-foreground leading-relaxed">
                Focusing on holistic development and nurturing potential
              </p>
            </div>
            <div className="group text-center space-y-4 p-8 rounded-2xl gradient-card shadow-md hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/10 text-primary group-hover:scale-110 transition-transform">
                <Award className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Proven Leadership</h3>
              <p className="text-muted-foreground leading-relaxed">
                Building strong communities in premier educational institutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 rounded-full mb-4">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Featured Content</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Latest Articles
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore insights on education, leadership, and student development
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredArticles.map((article, index) => (
              <div key={article.id} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ArticleCard {...article} />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="outline" size="lg" className="rounded-full border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5">
              <Link to="/articles">
                View All Articles <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 md:py-24 gradient-elegant">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in">
                <div className="inline-flex items-center gap-2 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Brain className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">About Sahabat</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Empowering Through Education</h2>
                <p className="text-muted-foreground leading-relaxed">
                  With over two decades of experience in educational leadership, I've dedicated my career to transforming lives through innovative teaching methods and student-centered approaches.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  As the principal of Sir Syed College, Wah Cantt (Campus 2) and an educator at Army Public Schools, I believe in nurturing not just academic excellence, but holistic growth.
                </p>
                <Button asChild size="lg" className="rounded-full group">
                  <Link to="/about">
                    Learn More About Me
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
              <div className="relative animate-scale-in">
                <div className="w-full h-80 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 shadow-elegant flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto rounded-full bg-background/95 backdrop-blur-sm shadow-glow flex items-center justify-center border-4 border-secondary/50">
                      <span className="text-6xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">S</span>
                    </div>
                    <p className="text-sm text-muted-foreground px-8">Professional educator and leader in transformative education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success & Growth Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-primary via-primary-light to-primary-dark text-white px-8 py-4 rounded-full shadow-xl">
              <Rocket className="h-6 w-6" />
              <span className="font-black text-lg">Ultimate Success Guide</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900">
              Transform Your Life Through <span className="bg-gradient-to-r from-primary via-primary-light to-primary-dark bg-clip-text text-transparent">Proven Success Strategies</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover a comprehensive roadmap to extraordinary success, combining cutting-edge science and proven strategies for mastering skills that create lasting impact.
            </p>
            <Button asChild size="lg" className="rounded-3xl bg-gradient-to-r from-primary via-primary-light to-primary-dark hover:scale-105 shadow-2xl hover:shadow-primary/50 transition-all duration-500 text-xl px-12 py-8 font-black group">
              <Link to="/success-roadmap" className="flex items-center gap-3">
                Explore the Complete Roadmap
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

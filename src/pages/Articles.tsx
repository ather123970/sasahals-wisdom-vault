import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { articles as defaultArticles, Article } from "@/data/articles";
import { Button } from "@/components/ui/button";

const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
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
  
  const categories = ["All", ...Array.from(new Set(articles.map(a => a.category)))];
  
  const filteredArticles = selectedCategory === "All" 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="gradient-subtle py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4 md:text-5xl text-center">Articles</h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Insights on education, leadership, and transforming learning experiences
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <div key={article.id} className="animate-fade-in">
                  <ArticleCard {...article} />
                </div>
              ))}
            </div>
            {filteredArticles.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No articles found in this category.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Articles;

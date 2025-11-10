import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { articles as defaultArticles, Article } from "@/data/articles";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ArticleDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [articles, setArticles] = useState<Article[]>([]);
  const [article, setArticle] = useState<Article | undefined>();
  
  useEffect(() => {
    const storedArticles = localStorage.getItem("articles");
    const loadedArticles = storedArticles ? JSON.parse(storedArticles) : defaultArticles;
    setArticles(loadedArticles);
    setArticle(loadedArticles.find((a: Article) => a.id === id));
  }, [id]);

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <Button asChild>
              <Link to="/articles">Back to Articles</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleShare = (platform: string) => {
    toast({
      title: "Share",
      description: `Sharing to ${platform} (feature coming soon)`,
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Breadcrumbs */}
        <div className="border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <Link to="/articles" className="hover:text-primary transition-colors">Articles</Link>
              <span>/</span>
              <span className="text-foreground">{article.title}</span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <article className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Button asChild variant="ghost" className="mb-6">
              <Link to="/articles">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Articles
              </Link>
            </Button>

            <div className="mb-8">
              <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
                {article.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
                {article.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <span className="font-medium text-foreground">By {article.author}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{article.date}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{article.readTime}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Share:</span>
                <Button variant="ghost" size="icon" onClick={() => handleShare("Facebook")}>
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleShare("Twitter")}>
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleShare("LinkedIn")}>
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast({ title: "Link Copied!", description: "Article link copied to clipboard" });
                }}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              {article.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <h2 key={index} className="text-2xl font-semibold mt-8 mb-4 text-foreground">
                      {paragraph.replace(/\*\*/g, '')}
                    </h2>
                  );
                }
                return (
                  <p key={index} className="mb-4 text-foreground/90 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                {articles.findIndex(a => a.id === article.id) > 0 && (
                  <Button asChild variant="outline">
                    <Link to={`/article/${articles[articles.findIndex(a => a.id === article.id) - 1].id}`}>
                      ← Previous Article
                    </Link>
                  </Button>
                )}
                {articles.findIndex(a => a.id === article.id) < articles.length - 1 && (
                  <Button asChild variant="outline" className="ml-auto">
                    <Link to={`/article/${articles[articles.findIndex(a => a.id === article.id) + 1].id}`}>
                      Next Article →
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ArticleDetail;

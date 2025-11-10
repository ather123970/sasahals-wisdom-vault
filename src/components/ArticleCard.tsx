import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
}

const ArticleCard = ({ id, title, excerpt, date, readTime, category, image }: ArticleCardProps) => {
  return (
    <Card className="group h-full flex flex-col gradient-card border-0 shadow-md hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 overflow-hidden">
      {image && (
        <div className="overflow-hidden relative">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      )}
      <CardHeader className="pb-3">
        <Badge className="w-fit bg-gradient-to-r from-primary/20 to-secondary/20 text-primary border-0 hover:from-primary/30 hover:to-secondary/30 mb-3">
          {category}
        </Badge>
        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground line-clamp-3 leading-relaxed">{excerpt}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t border-border/50 pt-4">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{readTime}</span>
          </div>
        </div>
        <Button asChild variant="ghost" size="sm" className="text-primary group-hover:translate-x-1 transition-transform">
          <Link to={`/article/${id}`} className="flex items-center gap-1">
            Read <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ArticleCard;

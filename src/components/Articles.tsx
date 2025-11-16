import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { articles } from '@/data/mockData';

export function Articles() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="heading-lg">Latest Articles</h2>
          <Button variant="outline" className="text-orange border-orange hover:bg-orange hover:text-white">
            View All
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {articles.map((article) => (
            <Card key={article.id} className="overflow-hidden group cursor-pointer border-0 shadow-lg">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: '#e5e7eb' }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange text-white px-3 py-1 rounded-full text-xs font-medium">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="heading-sm mb-2">{article.title}</h3>
                <p className="body-md text-muted-foreground mb-4">{article.description}</p>
                <Button variant="link" className="text-orange p-0 h-auto">
                  Read More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
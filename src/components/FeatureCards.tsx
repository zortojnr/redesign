import { Card, CardContent } from '@/components/ui/card';
import { Accessibility, Settings, Shield, ArrowRight } from 'lucide-react';
import { featureCards } from '@/data/mockData';

const iconMap = {
  blue: Accessibility,
  purple: Settings,
  green: Shield,
};

const colorClasses = {
  blue: 'bg-blue text-white',
  purple: 'bg-gradient-to-br from-purple to-purple/70 text-white',
  green: 'bg-green text-white',
};

export function FeatureCards() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">
            Building A Trusted Ecosystem Where
            <br />
            Talents Thrive And Opportunities Grow
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {featureCards.map((card) => {
            const Icon = iconMap[card.color];
            return (
              <Card
                key={card.id}
                className={`${colorClasses[card.color]} border-0 overflow-hidden group cursor-pointer transition-transform hover:scale-105`}
              >
                <CardContent className="p-8 h-64 flex flex-col justify-between">
                  <div>
                    <Icon size={48} className="mb-4" />
                    <h3 className="heading-sm mb-3">{card.title}</h3>
                    <p className="body-md opacity-90">{card.description}</p>
                  </div>
                  
                  <div className="flex items-center gap-2 font-medium">
                    <span>Discover</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
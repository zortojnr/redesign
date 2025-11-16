import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { resources } from '@/data/mockData';

export function Resources() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Grow Your Skills With Free Resources From AllNovas</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1748208594329-8797fe02da6f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxMHx8YXJ0aXN0JTIwcGFpbnRpbmdzJTIwc3R1ZGlvJTIwY3JlYXRpdmV8ZW58MHwwfHx8MTc2MzMzMDQ5OHww&ixlib=rb-4.1.0&q=85"
              alt="Arthur Tseng on Unsplash - Artist workspace with paintings and creative studio"
              className="w-full h-[400px] object-cover"
              style={{ backgroundColor: '#737373' }}
            />
          </div>

          <div className="space-y-6 order-1 md:order-2">
            {resources.map((resource) => (
              <div key={resource.id} className="flex gap-4">
                <div className="flex-shrink-0 w-2 h-2 rounded-full bg-orange mt-2" />
                <div>
                  <h3 className="heading-sm mb-2">{resource.title}</h3>
                  <p className="body-md text-muted-foreground">{resource.description}</p>
                </div>
              </div>
            ))}

            <Button className="bg-orange hover:bg-orange/90 text-white mt-8">
              Get Started
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
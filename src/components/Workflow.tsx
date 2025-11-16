import { Check } from 'lucide-react';
import { workflowItems } from '@/data/mockData';

export function Workflow() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Elevate Your Workflow with AllNovas</h2>
          <p className="body-lg text-muted-foreground">
            Streamline processes and get up to date on all that you need
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1603532231963-6372e47bbc53?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxsYXB0b3AlMjBoYW5kcyUyMGNvZmZlZSUyMGRlc2t8ZW58MHwwfHx8MTc2MzMzMDQ5OHww&ixlib=rb-4.1.0&q=85"
              alt="Dad hotel on Unsplash - Hands working on laptop with coffee cup on wooden desk"
              className="w-full h-[400px] object-cover"
              style={{ backgroundColor: '#40260c' }}
            />
          </div>

          <div className="space-y-6">
            {workflowItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green flex items-center justify-center mt-1">
                  <Check size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="heading-sm mb-2">{item.title}</h3>
                  <p className="body-md text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
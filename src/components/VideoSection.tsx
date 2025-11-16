import { Play } from 'lucide-react';

export function VideoSection() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-8">
          <h2 className="heading-lg mb-4">How AllNovas Works</h2>
          <p className="body-lg text-muted-foreground">
            Discover our platform through this comprehensive walkthrough
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1590548408498-39459ab4f486?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBwcmVzZW50ZXIlMjBwdXJwbGUlMjBzaGlydHxlbnwwfDB8fHB1cnBsZXwxNzYzMzMwNDk4fDA&ixlib=rb-4.1.0&q=85"
            alt="Nour Wageh on Unsplash - Person presenting with excited expression"
            className="w-full h-[500px] object-cover"
            style={{ backgroundColor: '#d9a6f3' }}
          />
          
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/90 group-hover:bg-white group-hover:scale-110 transition-all">
                  <Play size={32} className="text-purple ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="bg-black/60 px-8 py-4 rounded-lg backdrop-blur-sm">
                <h3 className="text-white text-2xl font-bold mb-2">HOW ALLNOVAS WORKS</h3>
                <p className="text-white/90">WATCH NOW</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
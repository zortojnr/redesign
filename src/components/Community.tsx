export function Community() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <h2 className="heading-lg mb-6">
              Unlock Your Full Potential Using Our Community
            </h2>
            <p className="body-lg text-muted-foreground mb-8">
              Join thousands of creators and professionals in our thriving community. 
              Share ideas, collaborate on projects, and grow together with like-minded individuals.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/40?u=user${i}`}
                    alt={`Community member ${i}`}
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <p className="body-sm text-muted-foreground">
                <span className="font-semibold text-foreground">10,000+</span> active members
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1573497701175-00c200fd57f0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxwZW9wbGUlMjB0ZWFtJTIwY29sbGFib3JhdGlvbiUyMGRpdmVyc2V8ZW58MHwwfHxibHVlfDE3NjMzMzA0OTl8MA&ixlib=rb-4.1.0&q=85"
              alt="Christina @ wocintechchat.com on Unsplash - Diverse team collaborating"
              className="w-full h-[400px] object-cover"
              style={{ backgroundColor: '#f3f3f3' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
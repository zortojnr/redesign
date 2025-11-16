export function Templates() {
  const templates = [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
  ];

  return (
    <section className="py-16 px-4 bg-slate-900 text-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">
            Build Templates. Download Free. Grow Together
          </h2>
          <p className="body-lg text-white/80">
            Access our growing library of professional templates
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {templates.map((template, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden shadow-xl group cursor-pointer"
            >
              <img
                src={template}
                alt={`Template ${index + 1}`}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: '#1e293b' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
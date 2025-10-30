// src/components/sections/Stats.jsx

export default function Stats() {
  const stats = [
    { value: "7+", label: "Years in Gaming Innovation" },
    { value: "10K+", label: "Setups Transformed" },
    { value: "260+", label: "Exclusive Products" },
    { value: "99%", label: "Customer Satisfaction" },
  ];

  return (
    <section className="bg-dark border-t border-b border-primary/20 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-12 text-center">
        {stats.map((item, index) => (
          <div key={index}>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">
              {item.value}
            </h3>
            <p className="text-gray-400 text-sm md:text-base">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

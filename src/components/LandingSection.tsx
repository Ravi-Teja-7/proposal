import { Heart } from "lucide-react";

const LandingSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-romantic overflow-hidden">
      {/* Floating hearts animation */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary opacity-20 animate-float-slow"
            size={Math.random() * 30 + 20}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 4}s`,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
          7 Years
        </h1>
        <p className="text-2xl md:text-3xl text-foreground/90 mb-4">
          Countless Memories
        </p>
        <p className="text-3xl md:text-4xl font-semibold text-foreground flex items-center justify-center gap-3">
          All with You <Heart className="text-primary inline-block animate-float" fill="currentColor" size={40} />
        </p>
      </div>
    </section>
  );
};

export default LandingSection;

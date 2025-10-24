import { Heart, Sparkles, Smile } from "lucide-react";

const MemorySection = () => {
  const memories = [
    {
      icon: Heart,
      text: "Okasari manam R.C.Puram lo meet ayyinappudu gurthundha mee akka jayanthi ani gattiga aristhe nenu bhayapadda 😄 and one more thing nenu nandu best friends 😜",
    },
    {
      icon: Sparkles,
      text: "Every movie watch is a new memory with you -waltair veerayya, Nani movies,Guntur kaaram,  OG stands out shyam singharoy, sankrathiki vasthunnam miss ayyam avi kooda kalisi choosi unte baagundedhi kadha 🍦",
    },
    {
      icon: Smile,
      text: "Nuvvu chaparai lo padipoyinappudu, nee mukkununchi blood vachhinappudu chala panic ayya kaani ave ippudu gurthuchesukuni navvukuntam 😄",
    },
    {
      icon: Heart,
      text: "Finally the most deserved ring exchange💕 chaala roojula waiting tharvatha in a very very special manner (Evari valla kaadhu 😄)",
    },
  ];

  return (
    <section className="py-20 px-4 md:px-8 gradient-soft">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            Some more
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Little moments that mean everything
        </p>
                <p className="text-center text-muted-foreground mb-12 text-sm">
          inka chaala unnayi website lo place saripoledhu
        </p>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-romantic transition-all duration-300 hover:-translate-y-1"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <memory.icon
                className="text-primary mb-4 animate-float"
                size={32}
                fill="currentColor"
              />
              <p className="text-foreground/90 text-lg leading-relaxed">
                {memory.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemorySection;

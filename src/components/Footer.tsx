import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <Heart
          className="text-primary mx-auto mb-4 animate-float"
          size={40}
          fill="currentColor"
        />
        <p className="text-xl md:text-2xl text-foreground font-medium mb-2">
          Every memory with you is my favorite ❤
        </p>
        <p className="text-muted-foreground">7 years down,</p>
        <p className="text-muted-foreground">
          forever to go with My GAAJU BOMMA
        </p>
      </div>
    </footer>
  );
};

export default Footer;
import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ProposalSection = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showYes, setShowYes] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleNoClick = () => {
    setShowPopup(true);
  };

  const handleYesClick = () => {
    setShowYes(true);
    // Generate random hearts
    const newHearts = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setHearts(newHearts);
  };

  const handlePopupClose = () => {
    setShowPopup(false);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-romantic overflow-hidden py-20 px-4">
      {/* Celebration hearts */}
      {showYes && (
        <div className="absolute inset-0 pointer-events-none">
          {hearts.map((heart) => (
            <Heart
              key={heart.id}
              className="absolute text-primary animate-heart-pop"
              size={Math.random() * 40 + 30}
              style={{
                left: `${heart.x}%`,
                top: `${heart.y}%`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
              fill="currentColor"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {!showYes ? (
          <>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Will you be with me forever..?
            </h2>
            <p className="text-2xl md:text-3xl mb-8 text-foreground/90">
               More Memories to come...if you say yes 💕
            </p>
            <div className="flex gap-6 justify-center items-center">
              <Button
                size="lg"
                onClick={handleYesClick}
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-12 py-6 rounded-full shadow-romantic hover:shadow-soft transition-all duration-300 hover:scale-105 font-semibold"
              >
                Yes! 💖
              </Button>
              <Button
                size="lg"
                onClick={handleNoClick}
                variant="outline"
                className="border-primary text-foreground hover:bg-primary/10 text-xl px-12 py-6 rounded-full transition-all duration-300 hover:scale-105 font-semibold"
              >
                No
              </Button>
            </div>
          </>
        ) : (
          <div className="animate-fade-in-up">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
              Yay! 🎉
            </h2>
            <p className="text-2xl md:text-3xl text-foreground/90 leading-relaxed">
               Can't wait for more sweet memories together ❤
            </p>
            <p className="text-xl mt-6 text-muted-foreground">
              Here's to a lifetime of beautiful memories...
            </p>
            <p className="text-xl mt-6 text-muted-foreground">
              I’m really sorry for all my mistakes— we can
              start fresh with a lighter heart.
            </p>

          </div>
        )}
      </div>

      {/* Popup Dialog */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-md bg-background border-primary">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center text-foreground">
              Please baby 😢
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground text-lg pt-4">
              I promise more adventures and endless love!
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-4 justify-center pt-4">
            <Button
              size="lg"
              onClick={() => {
                handlePopupClose();
                handleYesClick();
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 rounded-full font-semibold"
            >
              Okay Yes! 💖
            </Button>
            <Button
              size="lg"
              onClick={() => {
                handlePopupClose();
                handleYesClick();
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 rounded-full font-semibold"
            >
              Definitely Yes! 💕
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProposalSection;

import { useState } from "react";
import rcpmPic from "../../public/assets/rcpmPic.jpg"
import hydPic from "../../public/assets/hydPic.jpg"
import koringaPic from "../../public/assets/koringaPic.jpg"
import birthdayPic from "../../public/assets/birthdayPic.jpg"
import arakuPic from "../../public/assets/arakuPic.jpg"
import annavaramPic from "../../public/assets/annavaramPic.jpg"
import simhachalamPic from "../../public/assets/simhachalamPic.jpg"
interface Trip {
  id: number;
  image: string;
  caption: string;
}

const TripGallery = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Placeholder trips - user can replace images later
  const trips: Trip[] = [
    {
      id: 1,
      image: rcpmPic,
      caption:
        "Our first meet—the day a forever memory began in my heart.❤",
    },
    {
      id: 2,
      image: hydPic,
      caption:
        "We met again, and this time, our hearts remembered the love worth a chance.🏙",
    },
    {
      id: 3,
      image: arakuPic,
      caption:
        "First time in Araku, first page of our adventure together.⛰",
    },
    {
      id: 4,
      image: koringaPic,
      caption:
        "Amid mangroves,first boat rides and endless sea memories—Koringa wrote its magic in our hearts.🌊",
    },
    {
      id: 5,
      image: annavaramPic,
      caption:
        "Hand in hand at Annavaram, seeking blessings and making memories together. 🕉💖",
    },
    {
      id: 6,
      image: simhachalamPic,
      caption:
        "simhachalam image -After days of waiting, finally at Simhachalam—every moment with you made the wait worthwhile. 🕉💖",
    },
    {
      id: 7,
      image: birthdayPic,
      caption:
        "After years of waiting, celebrating your birthday finally—this memory will forever live in my heart. 🎉❤",
    },
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Our Sweet Memories
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Every Meetup, a new chapter in our story
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="relative group overflow-hidden rounded-2xl shadow-soft hover:shadow-romantic transition-all duration-500 aspect-square"
              onMouseEnter={() => setHoveredId(trip.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <img
                src={trip.image}
                alt={trip.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className={`absolute inset-0 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-6 transition-opacity duration-500 ${
                  hoveredId === trip.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <p className="text-white text-center text-lg font-medium leading-relaxed">
                  {trip.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TripGallery;
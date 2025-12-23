/* eslint-disable jsx-a11y/alt-text */
import { twMerge } from "tailwind-merge";
import { Marquee } from "../components/Marquee"; // path to the new Marquee

const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
];

// Split reviews into rows
const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2));
const secondRow = reviews.slice(Math.ceil(reviews.length / 2));
const thirdRow = firstRow;
const fourthRow = secondRow;

const ReviewCard = ({ img, name, username, body, paused }) => {
  return (
    <figure
      className={twMerge(
        `
        group relative h-full w-fit sm:w-36 w-44
        cursor-pointer overflow-hidden rounded-xl border p-4
        border-white/10
        bg-gradient-to-t from-midnight via-indigo-900 to-indigo-800
        transition-all duration-300

        hover:scale-[1.06]

        ${paused ? "shadow-[0_0_25px_rgba(99,102,241,0.45)]" : ""}
        `
      )}
    >
      {/* Glow layer */}
      <div
        className={`
          pointer-events-none absolute inset-0 rounded-xl
          bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-indigo-500/30
          blur-xl transition-opacity duration-300
          ${paused ? "opacity-100" : "opacity-0"}
          group-hover:opacity-100
        `}
      />

      <div className="relative z-10 flex items-center gap-2">
        <img src={img} width={32} height={32} className="rounded-full bg-white/10" />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium text-white">
            {name}
          </figcaption>
          <p className="text-xs text-white/40">{username}</p>
        </div>
      </div>

      <blockquote className="relative z-10 mt-2 text-sm text-white/80">
        {body}
      </blockquote>
    </figure>
  );
};

export default function Testimonial() {
  return (
    <div className="items-start mt-25 md:mt-35 c-space">
      <h2 className="text-heading">Hear From My Clients</h2>
    <div className="relative flex h-96 w-full items-center justify-center gap-4 overflow-hidden [perspective:300px]">
      <div
        className="flex gap-4"
        style={{
          transform:
            "translateX(-100px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
        }}
      >
        <Marquee vertical pauseOnHover className="[--duration:20s]">
          {firstRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>

        <Marquee vertical reverse pauseOnHover className="[--duration:20s]">
          {secondRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>

        <Marquee vertical reverse pauseOnHover className="[--duration:20s]">
          {thirdRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>

        <Marquee vertical pauseOnHover className="[--duration:20s]">
          {fourthRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
      </div>

      {/* Gradient overlays */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-primary" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-primary" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-primary" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-primary" />
    </div>
    </div>
  );
}

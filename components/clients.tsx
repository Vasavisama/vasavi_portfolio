import Image from "next/image";

import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { companies, testimonials } from "@/data";

export const Clients = () => {
  return (
    <section id="testimonials" className="py-20">
      <div className="flex flex-col items-center">

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-16">
          {companies.map(({ id, img, name, nameImg }) => (
            <div key={id} className="flex max-w-32 gap-2 md:max-w-60">
              <Image
                height={29}
                width={43}
                src={img}
                alt={`${name}'s logo`}
                className="w-5 md:w-10"
              />

              {nameImg && (
                <Image
                  height={28}
                  width={131}
                  src={nameImg}
                  alt={name}
                  className="w-20 md:w-24 border-none"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

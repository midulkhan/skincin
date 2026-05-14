import Image from "next/image";
import React from "react";
import style from "./home.module.css";
import { Astroid, Sparkle } from "lucide-react";
import Button from "../layout/Button";

function Banner() {
  const Info = [
    {
      icon: "✦",
      value: "98%",
      text: "Saw brighter,\nmore radiant skin",
    },
    {
      icon: "♡",
      value: "95%",
      text: "Felt deeply hydrated\nall day long",
    },
    {
      icon: "☺",
      value: "93%",
      text: "Noticed smoother\nskin texture",
    },
    {
      icon: "♡",
      value: "50K+",
      text: "Customers love\nSkincin",
    },
  ];

  return (
    <div className="relative w-full  bg-[#fef7f7]">
      <div className={`mx-auto h-[60vh] w-full max-w-7xl`}>
        <div className="flex h-full items-center">
          <div className="relative  h-full flex flex-col justify-center gap-6 w-1/2 ">
            <p className="flex gap-3 items-center text-[12px] font-semibold text-neutral-500">
              <Astroid size={16} className="hotpink" fill="#c2185b" /> SCIENCE.
              NATURE. YOU
            </p>
            <h1
              className={`text-7xl font-medium  text-neutral-900 ${style.font_primary}`}
            >
              Reveal Your Most <br />
              <span className="hotpink italic">Radiant, Glowing</span>
              <br />
              Skin Ever
            </h1>
            <p className="max-w-md text-md text-neutral-500">
              Skincin blends powerful natural ingredients with advanced science
              to deliver visible results and a healthy glow that feels as good
              as it looks.
            </p>

            <div className="flex items-center gap-12">
              <Button Name={"Shop best sellers"} Url={"/shop"} />
              <div className="flex items-center gap-3">
                <div className="flex">
                  <Image
                    src="/assets/client.webp"
                    alt="Customer"
                    width={80}
                    height={40}
                    className="object-contain"
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#1D0E0B]">38,182+</p>
                  <p className="text-xs text-[#72514C]">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-full w-1/2">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-linear-to-r from-[#fef7f7] to-transparent" />

            <Image
              src="/assets/banners.webp"
              alt="Cosmetics skincare banner"
              fill
              priority
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </div>

      {/**Banner Bottom Info**/}
      <div className="absolute left-[50%] translate-x-[-50%] -bottom-15 mx-auto max-w-7xl w-full rounded-2xl border border-[#f1e5e8] bg-white px-6 py-8 shadow-[0_10px_35px_rgba(0,0,0,0.08)] z-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-0">
          {Info.map((item, index) => (
            <div
              key={index}
              className="relative flex items-center gap-6 px-4 md:justify-center"
            >
              {index !== 0 && (
                <div className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-[#f0dfe4] md:block" />
              )}

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fbf0f3] text-3xl text-[#c2185b]">
                {item.icon}
              </div>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#c2185b]">
                  {item.value}
                </h3>
                <p className="mt-1 whitespace-pre-line text-sm font-medium leading-5 text-[#242424]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Banner;

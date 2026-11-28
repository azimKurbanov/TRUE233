
import React from "react";

import img from "../assets/image-6.png";
import gymVideo from "../assets/6740134-hd_1920_1080_25fps.mp4";

export default function Top() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO SECTION */}
      <section className="relative flex h-[550px] items-center justify-center overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={gymVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex flex-col items-center px-4 text-center text-white">

          <button className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sky-500 text-2xl transition hover:scale-110 hover:bg-sky-600">
            ▶
          </button>

          <h1 className="text-2xl font-extrabold leading-tight md:text-4xl">
            TRUE FITNESS — ПРЕМИУМ
            <br />
            ТРЕНАЖЕРЫ ИЗ США
          </h1>

        </div>
      </section>

      {/* INFO BANNER */}
      <section className="flex min-h-[190px] flex-col items-center justify-center gap-5 bg-gradient-to-r from-sky-400 to-sky-500 px-4 py-8 text-center text-white">

        <div className="h-1 w-24 bg-yellow-300" />

        <h2 className="text-lg font-extrabold leading-relaxed md:text-2xl">
          TRUE — ВЕДУЩИЙ МИРОВОЙ
          <br />
          ПРОИЗВОДИТЕЛЬ ПРЕМИАЛЬНОГО ФИТНЕС
          <br />
          ОБОРУДОВАНИЯ
        </h2>

        <div className="h-1 w-24 bg-yellow-300" />

      </section>

      {/* TRUE FITNESS SECTION */}
      <section className="relative flex min-h-[400px] items-center justify-between gap-5 overflow-hidden px-[7%] py-12">

        {/* TEXT */}
        <div className="relative z-10">

          <h2 className="flex flex-col text-4xl font-black leading-tight">
            TRUE
            <span className="text-sky-500">FITNESS</span>
          </h2>

          <div className="my-6 h-1 w-20 bg-yellow-300" />

          <p className="mb-5 text-sm font-extrabold leading-relaxed text-gray-800 md:text-base">
            СОВРЕМЕННОЕ И
            <br />
            НАДЕЖНОЕ
            <br />
            ОБОРУДОВАНИЕ ДЛЯ
            <br />
            ФИТНЕС-КЛУБОВ
          </p>

          <a
            href="#"
            className="font-extrabold text-sky-500 transition hover:text-sky-700"
          >
            КАРДИО
            <br />
            ТРЕНАЖЕРЫ →
          </a>

        </div>

        {/* TREADMILL IMAGE */}
        <div className="relative flex w-[55%] items-center justify-center">

          <div className="absolute inset-0 bg-sky-500 [clip-path:polygon(45%_0,100%_0,100%_100%,0_100%)]" />

          <img
            src={img}
            alt="TRUE Fitness treadmill"
            className="relative z-10 w-full object-contain"
          />

        </div>

        {/* SLIDER DOTS */}
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">

          {[1, 2, 3, 4, 5].map((dot, index) => (
            <span
              key={dot}
              className={`h-2.5 w-2.5 rounded-full ${
                index === 0 ? "bg-yellow-300" : "bg-gray-300"
              }`}
            />
          ))}

        </div>

      </section>

    </main>
  );
}

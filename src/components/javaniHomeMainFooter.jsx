
import React from "react";

import servicesImage from "../assets/Group 25.png";
import backgroundImage from "../assets/Rectangle 28.png";

export default function Home() {
  return (
    <div className="w-full">

      <img
        src={servicesImage}
        alt="TRUE Fitness Services"
        className="w-full h-auto block"
      />

      <section className="relative min-h-[420px] flex items-center justify-center p-4 overflow-hidden">

        <img
          src={backgroundImage}
          alt="Fitness"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative bg-white w-full max-w-[360px] p-5 shadow-md flex flex-col gap-2"
        >
          <h2 className="text-sm font-bold text-[#252525] leading-tight">
            ПОЛУЧИТЕ ЭКСКЛЮЗИВНОЕ
            ПРЕДЛОЖЕНИЕ НА ТРЕНАЖЁРЫ
            <br />
            TRUE FITNESS
          </h2>

          <p className="text-[9px] text-gray-500">
            Мы будем рады проконсультировать вас
            и подобрать оборудование для вашего бизнеса.
          </p>

          <input
            type="text"
            placeholder="ИМЯ"
            className="bg-[#eee] p-2 text-xs outline-none"
          />

          <input
            type="tel"
            placeholder="ТЕЛЕФОН"
            className="bg-[#eee] p-2 text-xs outline-none"
          />

          <input
            type="email"
            placeholder="EMAIL"
            className="bg-[#eee] p-2 text-xs outline-none"
          />

          <button
            type="submit"
            className="bg-[#00aeea] hover:bg-[#0099d0] text-white text-xs font-bold py-2 transition"
          >
            ОТПРАВИТЬ
          </button>

          <p className="text-[8px] text-gray-400 leading-tight">
            Нажимая на кнопку, вы соглашаетесь на обработку
            персональных данных и принимаете условия
            политики конфиденциальности.
          </p>

        </form>
      </section>

    </div>
  );
}

"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

type PlayerCardProps = {
  firstName: string;
  nickname: string;
  lastName: string;
  playerNumber: string;
  position: string;
  role: string;
  team: string;
  heroes: string[];
  cardRank: string;
  backgroundImage: string;
  isCaptain?: boolean;
  isJoker?: boolean;
};

export default function PlayerCard({
  firstName,
  nickname,
  lastName,
  playerNumber,
  position,
  role,
  team,
  heroes,
  cardRank,
  backgroundImage,
  isCaptain,
  isJoker,
}: PlayerCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const mainHero = heroes[0];

  const modal = isOpen
    ? createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 px-6 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          <div
            className={`relative w-full max-w-4xl overflow-hidden rounded-3xl border bg-zinc-950 p-6 shadow-2xl ${
              isJoker
                ? "border-white/40 shadow-white/20"
                : "border-red-600/40 shadow-red-600/20"
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-5 z-20 rounded-full border border-white/20 px-3 py-1 text-sm text-gray-300 transition hover:border-red-500 hover:text-red-400"
            >
              X
            </button>

            <div className="grid gap-6 md:grid-cols-[320px_1fr]">
              <div
                className="min-h-[430px] rounded-2xl border border-white/10 bg-black"
                style={{
                  backgroundImage: `url(${backgroundImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
                  Player Profile
                </p>

                <h2 className="mt-3 text-5xl font-black uppercase tracking-wider text-white">
                  {nickname}
                </h2>

                <p className="mt-2 text-xl text-gray-400">
                  {firstName} {lastName}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {isCaptain && (
                    <span className="rounded-full border border-red-600 bg-red-600/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-red-300">
                      Captain
                    </span>
                  )}

                  <span className="rounded-full border border-red-600/30 bg-red-600/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-red-300">
                    {cardRank}
                  </span>
                </div>

                <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-gray-500">Номер игрока</p>
                    <p className="mt-1 text-2xl font-black text-red-500">
                      #{playerNumber}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-gray-500">Позиция</p>
                    <p className="mt-1 text-2xl font-black text-white">
                      {position}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-gray-500">Роль</p>
                    <p className="mt-1 text-2xl font-black text-red-500">
                      {role}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-gray-500">Команда</p>
                    <p className="mt-1 text-lg font-black text-white">
                      {team}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
                    Hero Pool
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {heroes.map((hero) => (
                      <span
                        key={hero}
                        className="rounded-full border border-red-600/30 bg-red-600/10 px-4 py-2 text-sm font-bold text-red-300"
                      >
                        {hero}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-8 text-sm leading-7 text-gray-400">
                  Карта игрока из колоды Ludogard × MIK. Позже сюда можно
                  добавить описание игрока, статистику, сигнатурных героев,
                  любимую фразу и ссылки на соцсети.
                </p>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="block w-full text-left"
      >
        <article
          className={`group relative min-h-[520px] overflow-hidden rounded-3xl border p-5 shadow-xl transition-all duration-300 ${
            isJoker
              ? "border-white/50 bg-zinc-950 hover:border-white hover:shadow-white/20"
              : "border-red-600/40 bg-zinc-950 hover:border-red-500 hover:shadow-red-600/30"
          }`}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br opacity-0 transition duration-300 group-hover:opacity-100 ${
              isJoker
                ? "from-white/20 via-transparent to-black"
                : "from-red-600/10 via-transparent to-black"
            }`}
          />

          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between">
              <span
                className={`font-black ${
                  isJoker
                    ? "text-2xl tracking-widest text-white"
                    : "text-4xl text-red-600"
                }`}
              >
                {cardRank}
              </span>

              <span
                className={`rounded-full border px-3 py-1 text-xs uppercase tracking-widest ${
                  isJoker
                    ? "border-white/40 text-white"
                    : "border-red-600/40 text-red-400"
                }`}
              >
                #{playerNumber}
              </span>
            </div>

            <div
              className="relative my-6 h-56 overflow-hidden rounded-2xl border border-white/10 bg-black"
              style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
                  Main Hero
                </p>

                <p
                  className={`mt-3 max-w-full break-words px-3 text-center text-base font-black uppercase leading-tight tracking-[0.14em] ${
                    isJoker ? "text-white" : "text-red-500"
                  }`}
                >
                  {mainHero}
                </p>

                <p className="mt-2 text-4xl text-white">
                  {isJoker ? "🃏" : "♠"}
                </p>
              </div>
            </div>

            <div className="mt-auto border-t border-white/10 pt-4">
              <p className="text-sm font-semibold text-gray-400">
                {firstName}
              </p>

              <h3 className="mt-1 text-3xl font-black uppercase tracking-wider text-white">
                {nickname}
              </h3>

              <div className="mt-2 flex flex-wrap gap-2">
                {isCaptain && (
                  <span className="inline-flex rounded-full border border-red-600 bg-red-600/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-red-300">
                    CAPTAIN
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm text-gray-400">{lastName}</p>

              <p className="mt-3 text-sm text-gray-400">
                Номер игрока:{" "}
                <span className="text-red-400">{playerNumber}</span>
              </p>

              <p className="mt-1 text-sm text-gray-400">
                Позиция: <span className="text-white">{position}</span>
              </p>

              <p className="mt-1 text-sm text-gray-400">
                Роль: <span className="text-red-400">{role}</span>
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {heroes.map((hero) => (
                  <span
                    key={hero}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      isJoker
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-red-600/30 bg-red-600/10 text-red-300"
                    }`}
                  >
                    {hero}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-xs text-gray-600">
                Нажми, чтобы открыть профиль
              </p>
            </div>
          </div>
        </article>
      </button>

      {modal}
    </>
  );
}
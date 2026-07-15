import type { CSSProperties } from "react";
import PlayerCard from "./PlayerCard";

const players = [
  {
    firstName: "Фёдор",
    nickname: "p1suin",
    lastName: "Москвин",
    playerNumber: "1",
    position: "Position 1",
    role: "Carry",
    team: "Ludogard × MIK",
    heroes: ["Terrorblade", "Gyrocopter", "Io"],
    cardRank: "A",
    backgroundImage: "/heroes/terrorblade.jpg",
    isCaptain: false,
    isJoker: false,
  },
  {
    firstName: "Валерий",
    nickname: "Ino",
    lastName: "Васькин",
    playerNumber: "2",
    position: "Position 3",
    role: "Offlane",
    team: "Ludogard × MIK",
    heroes: ["Brewmaster", "Puck", "Magnus"],
    cardRank: "JOKER",
    backgroundImage: "/heroes/brewmaster.jpg",
    isCaptain: true,
    isJoker: true,
  },
  {
    firstName: "Егор",
    nickname: "lifelover",
    lastName: "Фамилия позже",
    playerNumber: "3",
    position: "Position 2",
    role: "Mid",
    team: "Ludogard × MIK",
    heroes: ["Ember Spirit", "Puck", "Tiny"],
    cardRank: "A",
    backgroundImage: "/heroes/ember-spirit.jpg",
    isCaptain: false,
    isJoker: false,
  },
  {
    firstName: "Максим",
    nickname: "NOYSKOP",
    lastName: "Носков",
    playerNumber: "4",
    position: "Position 4",
    role: "Soft Support",
    team: "Ludogard × MIK",
    heroes: ["Tusk"],
    cardRank: "A",
    backgroundImage: "/heroes/tusk.jpg",
    isCaptain: false,
    isJoker: false,
  },
  {
    firstName: "Алексей",
    nickname: "LEXA NE DURI",
    lastName: "Корелин",
    playerNumber: "5",
    position: "Position 5",
    role: "Hard Support",
    team: "Ludogard × MIK",
    heroes: ["Dazzle", "Ringmaster", "Tusk"],
    cardRank: "A",
    backgroundImage: "/heroes/dazzle.jpg",
    isCaptain: false,
    isJoker: false,
  },
];

export default function Roster() {
  return (
    <section
      id="roster"
      className="overflow-hidden bg-transparent px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
            Team Lineup
          </p>

          <h2 className="mt-4 text-5xl font-black tracking-widest text-red-600">
            ROSTER
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Карты игроков движутся по кругу как живая колода Ludogard × MIK.
            Наведи мышку, чтобы остановить круг, и нажми на карту для профиля.
          </p>
        </div>

        <div className="ludograd-orbit">
          <div className="ludograd-orbit-center">
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              Ludogard
            </p>

            <p className="mt-2 text-4xl font-black tracking-widest text-red-600">
              ×
            </p>

            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              MIK
            </p>
          </div>

          {players.map((player, index) => (
            <div
              key={player.playerNumber}
              className="ludograd-orbit-card"
              style={
                {
                  "--angle": `${index * (360 / players.length)}deg`,
                } as CSSProperties
              }
            >
              <PlayerCard
                firstName={player.firstName}
                nickname={player.nickname}
                lastName={player.lastName}
                playerNumber={player.playerNumber}
                position={player.position}
                role={player.role}
                team={player.team}
                heroes={player.heroes}
                cardRank={player.cardRank}
                backgroundImage={player.backgroundImage}
                isCaptain={player.isCaptain}
                isJoker={player.isJoker}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { byzantiumEra } from "./byzantium";
import { mingEra } from "./ming";
import { qinEra } from "./qin";
import { romeEra } from "./rome";
import { sengokuEra } from "./sengoku";
import { shuEra } from "./shu";

export const eras = [qinEra, shuEra, mingEra, romeEra, byzantiumEra, sengokuEra];

export function getEra(eraId: string) {
  return eras.find((era) => era.id === eraId);
}

export const featuredEras = [qinEra, mingEra, romeEra];

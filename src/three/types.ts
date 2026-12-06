export type Vec3 = [number, number, number];
export type Tier = 'high' | 'mid' | 'low';

/** Text the stage needs, serialized by Home.astro (all DOM text also exists in the page). */
export interface StageData {
  locale: 'fr' | 'en';
  ch2: string[]; // 8 sensor names, same order as the "Ce qui veille" list
  ch3: string[]; // house, cellular network, partner station, phone
  ch4: string[]; // panel, communicator
  ch5: string[]; // camera, field of view template (%s = degrees)
  battery: string;
  connected: string; // %s = brand
  ch6: string[]; // 6 smart-home device names
  ch7: string[]; // access control, fire panel
  app: { title: string; armed: string; disarmed: string };
}

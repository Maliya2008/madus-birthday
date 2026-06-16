/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Memory {
  id: string;
  imageUrl: string;
  caption: string;
  date: string;
  category: string;
  bgHue?: string;
  notes?: string;
}

export interface BirthdayConfig {
  targetDate: string; // ISO format or YYYY-MM-DDTHH:mm:ss
  girlName: string;
  nickname: string;
  mainGreeting: string;
  accentColor: string; // hex or Tailwind class
}


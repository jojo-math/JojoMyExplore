export interface ICountry {
  name: { common: string };
  flags?: { png: string; svg?: string };
  population: number;
  cca3: string;
}
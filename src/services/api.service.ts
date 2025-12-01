export interface Country {
  name: { common: string };
  flags: { png: string; svg: string };
  population: number;
  cca3: string;
}

export const fetchAfricanCountries = async (): Promise<Country[]> => {
  const response = await fetch('https://restcountries.com/v3.1/region/africa?fields=name,flags,population,cca3');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

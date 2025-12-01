import { ICountry } from "../interfaces/Country";

export const fetchAfricanCountries = async (): Promise<ICountry[]> => {
  const response = await fetch('https://restcountries.com/v3.1/region/africa?fields=name,flags,population,cca3');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

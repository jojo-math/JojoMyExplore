import { ICountry } from "../interfaces/Country";

export const fetchAfricanCountries = async (): Promise<ICountry[]> => {
  const response = await fetch('https://restcountries.com/v3.1/region/africa?fields=name,flags,population,cca3');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export interface University {
  name: string;
  country: string;
  web_pages: string[];
}

export const fetchUniversities = async (countryName: string): Promise<University[]> => {
  const response = await fetch(`http://universities.hipolabs.com/search?country=${encodeURIComponent(countryName)}`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

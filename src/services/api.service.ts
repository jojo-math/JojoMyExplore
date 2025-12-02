import axios from "axios";
import { ICountry } from "../interfaces/Country";
import { IUniversity } from '../interfaces/University';

const apiCountry = axios.create({
    baseURL: "https://restcountries.com/v3.1/",
});
const apiUniversity = axios.create({
    baseURL: "http://universities.hipolabs.com/",
});
export const fetchAfricanCountries = async (): Promise<ICountry[]> => {
  return apiCountry.get(`region/africa?fields=name,flags,population,cca3`).then(response => response.data);
};

export const fetchUniversities = async (countryName: string): Promise<IUniversity[]> => {
  return apiUniversity.get(`search?country=${encodeURIComponent(countryName)}`).then(response => response.data);
};

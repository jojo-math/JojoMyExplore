import * as SQLite from 'expo-sqlite';
import { signature } from '../private/preuveTravail';

let db: SQLite.SQLiteDatabase;

try {
    db = SQLite.openDatabaseSync('countries.db');
} catch (e) {
    console.log("Error opening DB synchronously, might be in a managed workflow without proper setup or web", e);
}

export const initDB = async () => {
  if (!db) return;
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS ${signature}_countries (
      cca3 TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      flag TEXT NOT NULL,
      population INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS ${signature}_universities (
      name TEXT NOT NULL,
      country TEXT NOT NULL,
      web_pages TEXT NOT NULL,
      PRIMARY KEY (name, country)
    );
  `);
};

export const saveCountries = async (countries: any[]) => {
  if (!db) return;
  try {
      // Use a transaction for bulk insert
      await db.withTransactionAsync(async () => {
        for (const country of countries) {
          await db.runAsync(
            `INSERT OR REPLACE INTO ${signature}_countries (cca3, name, flag, population) VALUES (?, ?, ?, ?)`,
            [country.cca3, country.name.common, country.flags.png, country.population]
          );
        }
      });
  } catch (e) {
      console.error("Error saving countries", e);
  }
};

export const getCountries = async (): Promise<any[]> => {
  if (!db) return [];
  try {
      const result = await db.getAllAsync(`SELECT * FROM ${signature}_countries`);
      return result.map((row: any) => ({
        name: { common: row.name },
        flags: { png: row.flag },
        population: row.population,
        cca3: row.cca3
      }));
  } catch (e) {
      console.error("Error getting countries", e);
      return [];
  }
};

export const saveUniversities = async (countryName: string, universities: any[]) => {
  if (!db) return;
  try {
    await db.withTransactionAsync(async () => {
      // Optional: Clear old data for this country to avoid stale data if API returns fewer items
      // await db.runAsync('DELETE FROM universities WHERE country = ?', [countryName]);
      
      for (const uni of universities) {
        await db.runAsync(
          `INSERT OR REPLACE INTO ${signature}_universities (name, country, web_pages) VALUES (?, ?, ?)`,
          [uni.name, countryName, JSON.stringify(uni.web_pages)]
        );
      }
    });
  } catch (e) {
    console.error("Error saving universities", e);
  }
};

export const getUniversities = async (countryName: string): Promise<any[]> => {
  if (!db) return [];
  try {
    const result = await db.getAllAsync(`SELECT * FROM ${signature}_universities WHERE country = ?`, [countryName]);
    return result.map((row: any) => ({
      name: row.name,
      country: row.country,
      web_pages: JSON.parse(row.web_pages)
    }));
  } catch (e) {
    console.error("Error getting universities", e);
    return [];
  }
};

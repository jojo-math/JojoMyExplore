import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase;

try {
    db = SQLite.openDatabaseSync('countries.db');
} catch (e) {
    console.log("Error opening DB synchronously, might be in a managed workflow without proper setup or web", e);
}

export const initDB = async () => {
  if (!db) return;
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS countries (
      cca3 TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      flag TEXT NOT NULL,
      population INTEGER NOT NULL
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
            'INSERT OR REPLACE INTO countries (cca3, name, flag, population) VALUES (?, ?, ?, ?)',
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
      const result = await db.getAllAsync('SELECT * FROM countries');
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

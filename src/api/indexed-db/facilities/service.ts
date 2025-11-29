import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'FacilityDB';
const STORE_NAME = 'selectedFacilities';
const SELECTED_STORE_NAME = 'selectedFacilities';
const ALL_STORE_NAME = 'allFacilities';

export interface Facility {
  id: number;
  name: string;
}

const getDB = async (): Promise<IDBPDatabase> => {
  const db = await openDB(DB_NAME, 2, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(SELECTED_STORE_NAME)) {
        db.createObjectStore(SELECTED_STORE_NAME, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(ALL_STORE_NAME)) {
        db.createObjectStore(ALL_STORE_NAME, { keyPath: 'id' });
      }
    },
  });
  return db;
};
export const saveSelectedFacilities = async (
  facilities: Facility[],
): Promise<void> => {
  const db = await getDB();
  const tx = db.transaction(SELECTED_STORE_NAME, 'readwrite');
  await tx.store.clear();
  facilities.forEach((facility) => {
    tx.store.put(facility);
  });
  await tx.done;
};

export const getSelectedFacilities = async (): Promise<Facility[]> => {
  const db = await getDB();
  const tx = db.transaction(SELECTED_STORE_NAME, 'readonly');
  const facilities = await tx.store.getAll();
  await tx.done;

  return facilities;
};

export const clearSelectedFacilities = async (): Promise<void> => {
  const db = await getDB();

  const selectedTx = db.transaction(SELECTED_STORE_NAME, 'readwrite');
  await selectedTx.store.clear();
  await selectedTx.done;

  const allTx = db.transaction(ALL_STORE_NAME, 'readwrite');
  await allTx.store.clear();
  await allTx.done;
};

export const saveFacilitiesToDB = async (
  facilities: Facility[],
): Promise<void> => {
  const db = await openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    },
  });
  const tx = db.transaction(STORE_NAME, 'readwrite');
  await tx.store.clear();
  facilities.forEach((facility) => {
    tx.store.put(facility);
  });
  await tx.done;
};

export const saveAllFacilitiesToDB = async (
  facilities: Facility[],
): Promise<void> => {
  const db = await getDB();
  const tx = db.transaction(ALL_STORE_NAME, 'readwrite');
  await tx.store.clear();
  facilities.forEach((facility) => {
    tx.store.put(facility);
  });
  await tx.done;
};

export const getAllFacilitiesFromDB = async (): Promise<Facility[]> => {
  const db = await getDB();
  const tx = db.transaction(ALL_STORE_NAME, 'readonly');
  const facilities = await tx.store.getAll();
  await tx.done;
  return facilities;
};

export const clearAllFacilitiesFromDB = async (): Promise<void> => {
  const db = await getDB();
  const tx = db.transaction(ALL_STORE_NAME, 'readwrite');
  await tx.store.clear();
  await tx.done;
};

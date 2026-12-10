import type { SQLiteDatabase } from 'expo-sqlite';
import Storage from 'expo-sqlite/kv-store';

import * as ReservationModel from './ReservationModel';
import type { MyReservation, MyReservationWithStatus, PurchaseStatus } from './types';

// Bewusst im lokalen Key-Value-Speicher statt in der Artikel-Datenbank: Die Liste bleibt auf dem Gerät
// und wird bei einer Anbindung an eine zentrale Datenbank nicht mitsynchronisiert.
const MY_RESERVATIONS_KEY = 'rewear.myReservations';

function isEntry(value: unknown): value is MyReservation {
  const v = value as Partial<MyReservation> | null;
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof v.reservationId === 'string' &&
    typeof v.articleId === 'string' &&
    typeof v.articleTitle === 'string' &&
    typeof v.articlePrice === 'number'
  );
}

async function load(): Promise<MyReservation[]> {
  const raw = await Storage.getItem(MY_RESERVATIONS_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isEntry) : [];
  } catch {
    return [];
  }
}

async function save(entries: MyReservation[]): Promise<void> {
  await Storage.setItem(MY_RESERVATIONS_KEY, JSON.stringify(entries));
}

export async function add(entry: MyReservation): Promise<void> {
  const entries = await load();
  await save([entry, ...entries.filter((e) => e.reservationId !== entry.reservationId)]);
}

/** Entfernt den Eintrag nur lokal aus der Liste. */
export async function removeLocal(reservationId: string): Promise<void> {
  const entries = await load();
  await save(entries.filter((e) => e.reservationId !== reservationId));
}

function toPurchaseStatus(state: ReservationModel.BuyerReservationState | undefined): PurchaseStatus {
  if (!state) return 'gone';
  if (state.articleStatus === 'sold') return state.status === 'confirmed' ? 'purchased' : 'gone';
  return state.status;
}

export async function listWithStatus(db: SQLiteDatabase): Promise<MyReservationWithStatus[]> {
  const entries = await load();
  const states = await ReservationModel.getStatesByIds(
    db,
    entries.map((e) => e.reservationId)
  );
  return entries.map((e) => {
    const state = states.get(e.reservationId);
    return { ...e, status: toPurchaseStatus(state), imageUrl: state?.imageUrl ?? null };
  });
}

export async function cancel(db: SQLiteDatabase, reservationId: string): Promise<void> {
  await ReservationModel.cancelByBuyer(db, reservationId);
  await removeLocal(reservationId);
}

import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Linking } from 'react-native';

import * as MyReservationsModel from '@/models/MyReservationsModel';
import * as SellerModel from '@/models/SellerModel';
import type { MyReservationWithStatus, SellerContact } from '@/models/types';

import { openArticle } from './useHomeController';
import { errorMessage, useFocusedQuery } from './useFocusedQuery';

type Data = { items: MyReservationWithStatus[]; seller: SellerContact | null };

export function useMyReservationsController() {
  const db = useSQLiteContext();
  const load = useCallback(async (): Promise<Data> => {
    const [items, seller] = await Promise.all([
      MyReservationsModel.listWithStatus(db),
      SellerModel.getPublicContact(db),
    ]);
    return { items, seller };
  }, [db]);
  const query = useFocusedQuery<Data>(load, { items: [], seller: null });

  const [pendingCancel, setPendingCancel] = useState<MyReservationWithStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const confirmCancel = async () => {
    if (!pendingCancel) return;
    setBusy(true);
    setActionError(null);
    try {
      await MyReservationsModel.cancel(db, pendingCancel.reservationId);
    } catch (e) {
      setActionError(errorMessage(e, 'Die Reservation konnte nicht storniert werden.'));
    } finally {
      setBusy(false);
      setPendingCancel(null);
      await query.reload();
    }
  };

  const removeFromList = async (item: MyReservationWithStatus) => {
    setActionError(null);
    try {
      await MyReservationsModel.removeLocal(item.reservationId);
      await query.reload();
    } catch (e) {
      setActionError(errorMessage(e));
    }
  };

  const contactSeller = async (item: MyReservationWithStatus) => {
    const seller = query.data.seller;
    if (!seller) {
      setActionError('Die Kontaktdaten des Verkäufers sind nicht verfügbar.');
      return;
    }
    setActionError(null);
    const subject = encodeURIComponent(`ReWear: ${item.articleTitle}`);
    try {
      await Linking.openURL(`mailto:${seller.email}?subject=${subject}`);
    } catch {
      setActionError(`Kein E-Mail-Programm gefunden. Schreib direkt an ${seller.email}.`);
    }
  };

  return {
    items: query.data.items,
    sellerName: query.data.seller?.displayName ?? null,
    loading: query.loading,
    refreshing: query.refreshing,
    error: query.error,
    refresh: query.refresh,
    actionError,
    busy,
    pendingCancel,
    requestCancel: setPendingCancel,
    closeCancel: () => setPendingCancel(null),
    confirmCancel,
    removeFromList,
    contactSeller,
    openArticle,
  };
}

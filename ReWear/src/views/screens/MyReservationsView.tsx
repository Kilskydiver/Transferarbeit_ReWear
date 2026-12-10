import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import type { useMyReservationsController } from '@/controllers/useMyReservationsController';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from '@/views/components/AppText';
import { ConfirmDialog } from '@/views/components/ConfirmDialog';
import { EmptyState } from '@/views/components/EmptyState';
import { ErrorMessage } from '@/views/components/ErrorMessage';
import { Icon } from '@/views/components/Icon';
import { LoadingState } from '@/views/components/LoadingState';
import { PurchaseCard } from '@/views/components/PurchaseCard';
import { Screen } from '@/views/components/Screen';
import { ScreenHeader } from '@/views/components/ScreenHeader';

type MyReservationsViewProps = ReturnType<typeof useMyReservationsController>;

export function MyReservationsView(c: MyReservationsViewProps) {
  const theme = useTheme();

  return (
    <Screen>
      {c.loading ? (
        <LoadingState />
      ) : (
        <FlatList
          data={c.items}
          keyExtractor={(item) => item.reservationId}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View style={styles.header}>
              <ScreenHeader title="Meine Einkäufe" subtitle="Deine Reservationen und Käufe" />
              <View style={[styles.privacy, { backgroundColor: theme.surfaceMuted }]}>
                <Icon name="lock" size={16} color={theme.textSecondary} />
                <AppText variant="small" tone="secondary" style={styles.flex}>
                  Diese Liste ist nur auf deinem Gerät gespeichert.
                </AppText>
              </View>
              {c.error && <ErrorMessage message={c.error} onRetry={c.refresh} />}
              {c.actionError && <ErrorMessage message={c.actionError} />}
            </View>
          }
          ListEmptyComponent={
            c.error ? undefined : (
              <EmptyState
                icon="bag"
                title="Noch keine Einkäufe"
                message="Wenn du einen Artikel reservierst, erscheint er hier."
              />
            )
          }
          refreshControl={
            <RefreshControl refreshing={c.refreshing} onRefresh={c.refresh} tintColor={theme.primary} />
          }
          renderItem={({ item }) => (
            <PurchaseCard
              item={item}
              canContact={!!c.sellerName}
              onOpenArticle={() => c.openArticle(item.articleId)}
              onContact={() => c.contactSeller(item)}
              onCancel={() => c.requestCancel(item)}
              onRemove={() => c.removeFromList(item)}
            />
          )}
        />
      )}

      <ConfirmDialog
        visible={!!c.pendingCancel}
        title="Reservation stornieren?"
        message={
          c.pendingCancel
            ? `Deine Reservation für «${c.pendingCancel.articleTitle}» wird zurückgezogen und der Artikel wieder freigegeben.`
            : undefined
        }
        confirmLabel="Stornieren"
        destructive
        loading={c.busy}
        onConfirm={c.confirmCancel}
        onCancel={c.closeCancel}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: Spacing.four, paddingBottom: Spacing.five, gap: Spacing.three },
  header: { gap: Spacing.three, paddingTop: Spacing.three, paddingBottom: Spacing.one },
  privacy: { flexDirection: 'row', gap: Spacing.two, padding: Spacing.three, borderRadius: Radius.md },
  flex: { flex: 1 },
});

import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import type { useFavoritesController } from '@/controllers/useFavoritesController';
import { GRID_GAP, GRID_PADDING, useProductGrid } from '@/hooks/use-product-grid';
import { useTheme } from '@/hooks/use-theme';
import { EmptyState } from '@/views/components/EmptyState';
import { ErrorMessage } from '@/views/components/ErrorMessage';
import { LoadingState } from '@/views/components/LoadingState';
import { ProductTile } from '@/views/components/ProductTile';
import { Screen } from '@/views/components/Screen';
import { ScreenHeader } from '@/views/components/ScreenHeader';

type FavoritesViewProps = ReturnType<typeof useFavoritesController>;

export function FavoritesView(c: FavoritesViewProps) {
  const theme = useTheme();
  const grid = useProductGrid();
  const count = c.articles.length;

  return (
    <Screen>
      {c.loading ? (
        <LoadingState />
      ) : (
        <FlatList
          // FlatList unterstützt keinen Wechsel von numColumns ohne Neuaufbau.
          key={`grid-${grid.columns}`}
          data={c.articles}
          keyExtractor={(a) => a.id}
          numColumns={grid.columns}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View style={styles.header}>
              <ScreenHeader
                title="Favoriten"
                subtitle={count > 0 ? `${count} gemerkte${count === 1 ? 's Stück' : ' Stücke'}` : undefined}
              />
              {c.error && <ErrorMessage message={c.error} onRetry={c.refresh} />}
            </View>
          }
          ListEmptyComponent={
            c.error ? undefined : (
              <EmptyState
                icon="heart"
                title="Noch keine Favoriten"
                message="Tippe bei einem Artikel auf das Herz, um ihn hier zu speichern."
              />
            )
          }
          refreshControl={
            <RefreshControl refreshing={c.refreshing} onRefresh={c.refresh} tintColor={theme.primary} />
          }
          renderItem={({ item }) => (
            <View style={[styles.cell, { maxWidth: grid.itemWidth }]}>
              <ProductTile
                article={item}
                isFavorite={c.isFavorite(item.id)}
                onPress={() => c.openArticle(item.id)}
                onToggleFavorite={() => c.toggleFavorite(item.id)}
                unavailableLabel="Nicht mehr verfügbar"
              />
            </View>
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: GRID_PADDING, paddingBottom: Spacing.five, gap: Spacing.four },
  header: { gap: Spacing.three, paddingTop: Spacing.three },
  column: { gap: GRID_GAP },
  cell: { flex: 1 },
});

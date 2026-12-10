import { Pressable, StyleSheet, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { PURCHASE_STATUS } from '@/models/catalog';
import type { MyReservationWithStatus } from '@/models/types';
import { formatPrice, formatRelative } from '@/utils/format';

import { AppText } from './AppText';
import { ArticleImage } from './ArticleImage';
import { PrimaryButton } from './PrimaryButton';

interface PurchaseCardProps {
  item: MyReservationWithStatus;
  canContact: boolean;
  onOpenArticle: () => void;
  onContact: () => void;
  onCancel: () => void;
  onRemove: () => void;
}

export function PurchaseCard({ item, canContact, onOpenArticle, onContact, onCancel, onRemove }: PurchaseCardProps) {
  const theme = useTheme();
  const color = {
    open: theme.warning,
    confirmed: theme.success,
    purchased: theme.primary,
    rejected: theme.danger,
    gone: theme.textMuted,
  }[item.status];
  const active = item.status === 'open' || item.status === 'confirmed';
  const finished = item.status === 'rejected' || item.status === 'gone';

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.articleTitle}, ${PURCHASE_STATUS[item.status]}`}
        disabled={item.status === 'gone'}
        onPress={onOpenArticle}
        style={({ pressed }) => [styles.top, pressed && { opacity: 0.85 }]}>
        <ArticleImage
          uri={item.imageUrl}
          category={item.category}
          color={item.color}
          iconSize={24}
          style={styles.image}
          dimmed={finished}
        />
        <View style={styles.body}>
          <AppText variant="bodyStrong" numberOfLines={2}>
            {item.articleTitle}
          </AppText>
          <AppText variant="small" tone="secondary">
            {formatPrice(item.articlePrice)} · reserviert {formatRelative(item.createdAt)}
          </AppText>
          <View style={[styles.pill, { backgroundColor: `${color}1F` }]}>
            <AppText variant="small" style={{ color, fontWeight: '700' }}>
              {PURCHASE_STATUS[item.status]}
            </AppText>
          </View>
        </View>
      </Pressable>

      <View style={styles.actions}>
        {active && (
          <View style={styles.flex}>
            <PrimaryButton label="Stornieren" variant="danger" compact onPress={onCancel} />
          </View>
        )}
        {finished && (
          <View style={styles.flex}>
            <PrimaryButton label="Entfernen" variant="secondary" compact onPress={onRemove} />
          </View>
        )}
        {canContact && (
          <View style={styles.flex}>
            <PrimaryButton label="Kontaktieren" icon="mail" compact onPress={onContact} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: Radius.lg, padding: Spacing.three, gap: Spacing.three },
  top: { flexDirection: 'row', gap: Spacing.three },
  image: { width: 72, height: 90, borderRadius: Radius.md },
  body: { flex: 1, gap: Spacing.one },
  pill: {
    alignSelf: 'flex-start',
    marginTop: Spacing.one,
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  actions: { flexDirection: 'row', gap: Spacing.two },
  flex: { flex: 1 },
});

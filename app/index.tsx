import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { ProductCard } from '../src/components/ProductCard';
import { SearchBar } from '../src/components/SearchBar';
import { FilterSortModal } from '../src/components/FilterSortModal';
import { useDebounce } from '../src/hooks/useDebounce';
import { useFilterSort } from '../src/hooks/useFilterSort';
import { useProducts } from '../src/context/ProductsContext';
import { Product, FilterState } from '../src/types';

// ─── Skeleton card ────────────────────────────────────────────────────────────

const SkeletonCard: React.FC = () => {
  const pulse = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 750, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.5, duration: 750, useNativeDriver: true }),
      ]),
    ).start();
  }, [pulse]);

  return (
    <Animated.View style={[skeletonStyles.card, { opacity: pulse }]}>
      <View style={skeletonStyles.image} />
      <View style={skeletonStyles.body}>
        <View style={skeletonStyles.lineShort} />
        <View style={skeletonStyles.lineLong} />
        <View style={skeletonStyles.lineMid} />
        <View style={skeletonStyles.price} />
      </View>
    </Animated.View>
  );
};

// ─── List Screen ──────────────────────────────────────────────────────────────
export default function ListScreen() {
  const router = useRouter();
  const { products, categories, loading, error, reload } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterState, setFilterState] = useState<FilterState>({
    category: null,
    sortOption: null,
  });
  const [showFilter, setShowFilter] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }, [reload]);

  const debouncedSearch = useDebounce(searchQuery, 400);
  const filteredProducts = useFilterSort(products, debouncedSearch, filterState);
  const activeFilterCount =
    (filterState.category ? 1 : 0) + (filterState.sortOption ? 1 : 0);

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Discover</Text>
            <Text style={styles.headerSubtitle}>Find something you love</Text>
          </View>
          <View style={styles.headerIcon}>
            <Ionicons name="storefront-outline" size={22} color="#4F46E5" />
          </View>
        </View>
        <View style={styles.skeletonGrid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </View>
      </SafeAreaView>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <View style={styles.stateIconWrap}>
            <Ionicons name="wifi-outline" size={36} color="#4F46E5" />
          </View>
          <Text style={styles.stateTitle}>Connection failed</Text>
          <Text style={styles.stateSubtitle}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={reload} activeOpacity={0.8}>
            <Ionicons name="refresh-outline" size={16} color="#FFF" />
            <Text style={styles.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ── Main list ─────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Discover</Text>
          <Text style={styles.headerSubtitle}>
            {filteredProducts.length} of {products.length} products
          </Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons name="storefront-outline" size={22} color="#4F46E5" />
        </View>
      </View>

      {/* Search + Filter */}
      <View style={styles.searchRow}>
        <View style={styles.searchWrapper}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        </View>
        <TouchableOpacity
          style={[styles.filterBtn, activeFilterCount > 0 && styles.filterBtnActive]}
          onPress={() => setShowFilter(true)}
          activeOpacity={0.8}
        >
          <Ionicons
            name="options-outline"
            size={20}
            color={activeFilterCount > 0 ? '#FFFFFF' : '#4F46E5'}
          />
          {activeFilterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Active filter chips */}
      {(filterState.category || filterState.sortOption) && (
        <View style={styles.activeFiltersRow}>
          {filterState.category && (
            <View style={styles.activeChip}>
              <Text style={styles.activeChipText}>{filterState.category}</Text>
              <TouchableOpacity
                onPress={() => setFilterState((p) => ({ ...p, category: null }))}
                hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
              >
                <Ionicons name="close" size={12} color="#4F46E5" />
              </TouchableOpacity>
            </View>
          )}
          {filterState.sortOption && (
            <View style={styles.activeChip}>
              <Text style={styles.activeChipText}>
                {filterState.sortOption.replace('_', ' ')}
              </Text>
              <TouchableOpacity
                onPress={() => setFilterState((p) => ({ ...p, sortOption: null }))}
                hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
              >
                <Ionicons name="close" size={12} color="#4F46E5" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Grid / Empty */}
      {filteredProducts.length === 0 ? (
        <View style={styles.centered}>
          <View style={styles.stateIconWrap}>
            <Ionicons name="search-outline" size={36} color="#4F46E5" />
          </View>
          <Text style={styles.stateTitle}>No results found</Text>
          <Text style={styles.stateSubtitle}>Try adjusting your search or filters</Text>
        </View>
      ) : (
        <FlashList
          data={filteredProducts}
          keyExtractor={(item: Product) => item.id.toString()}
          renderItem={({ item }: ListRenderItemInfo<Product>) => (
            <ProductCard
              product={item}
              onPress={() => router.push(`/detail/${item.id}`)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#4F46E5"
              colors={['#4F46E5']}
            />
          }
        />
      )}

      <FilterSortModal
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={setFilterState}
        categories={categories}
        currentFilter={filterState}
      />
    </SafeAreaView>
  );
}

// ─── Skeleton styles ──────────────────────────────────────────────────────────
const skeletonStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    height: 110,
  },
  image: {
    width: 110,
    height: 110,
    backgroundColor: '#EDEDF5',
  },
  body: { flex: 1, padding: 12, gap: 8, justifyContent: 'center' },
  lineShort: { width: '40%', height: 10, borderRadius: 6, backgroundColor: '#E5E7EB' },
  lineLong: { width: '90%', height: 12, borderRadius: 6, backgroundColor: '#E5E7EB' },
  lineMid: { width: '70%', height: 12, borderRadius: 6, backgroundColor: '#E5E7EB' },
  price: { width: '45%', height: 16, borderRadius: 6, backgroundColor: '#D1FAE5', marginTop: 4 },
});

// ─── Screen styles ────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.5,
  },
  headerSubtitle: { fontSize: 13, color: '#9CA3AF', marginTop: 2 },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 10,
  },
  searchWrapper: { flex: 1 },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#C7D2FE',
  },
  filterBtnActive: { backgroundColor: '#4F46E5', borderColor: '#4F46E5' },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeText: { fontSize: 10, fontWeight: '700', color: '#FFFFFF' },
  activeFiltersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 8,
  },
  activeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#EEF2FF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  activeChipText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  listContent: { paddingTop: 4, paddingBottom: 24 },
  skeletonGrid: { paddingTop: 4 },
  stateIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stateTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 6 },
  stateSubtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 28,
    paddingVertical: 13,
    backgroundColor: '#4F46E5',
    borderRadius: 14,
  },
  retryText: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
});

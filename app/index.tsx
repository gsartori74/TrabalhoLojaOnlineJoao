import React, { useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useRouter, useNavigation } from 'expo-router';
import { useCart } from '../context/CartContext';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { useLayoutEffect } from 'react';

export const produtos = [
  { id: '1', nome: 'Notebook', preco: 3000 },
  { id: '2', nome: 'Mouse', preco: 100 },
  { id: '3', nome: 'Teclado', preco: 200 },
];

const ICONS: Record<string, string> = {
  '1': '💻',
  '2': '🖱️',
  '3': '⌨️',
};

export default function Index() {
  const router = useRouter();
  const navigation = useNavigation();
  const { totalItems, total, renderCount } = useCart();

  const badgeScale = useRef(new Animated.Value(1)).current;

  useFocusEffect(
    useCallback(() => {
      Animated.sequence([
        Animated.timing(badgeScale, { toValue: 1.4, duration: 120, useNativeDriver: true }),
        Animated.timing(badgeScale, { toValue: 1, duration: 120, useNativeDriver: true }),
      ]).start();
    }, [totalItems])
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      title: '🛒 TECH STORE',
      headerRight: () => (
        <TouchableOpacity
          onPress={() => router.push('/carrinho')}
          style={styles.cartBtn}
        >
          <Text style={styles.cartBtnText}>Ver Carrinho</Text>
          {totalItems > 0 && (
            <Animated.View style={[styles.badge, { transform: [{ scale: badgeScale }] }]}>
              <Text style={styles.badgeText}>{totalItems}</Text>
            </Animated.View>
          )}
        </TouchableOpacity>
      ),
    });
  }, [totalItems, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.debugBar}>
        <Text style={styles.debugText}>
          🔄 Renders do contexto: {renderCount.current}
        </Text>
      </View>

      <Text style={styles.heading}>Produtos</Text>
      <Text style={styles.subheading}>Selecione um item para ver detalhes</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/produto/${item.id}`)}
            activeOpacity={0.75}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.cardIcon}>{ICONS[item.id]}</Text>
              <View>
                <Text style={styles.cardName}>{item.nome}</Text>
                <Text style={styles.cardId}>ID #{item.id}</Text>
              </View>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.cardPrice}>
                R$ {item.preco.toLocaleString('pt-BR')}
              </Text>
              <Text style={styles.cardArrow}>›</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {total > 0 && (
        <View style={styles.floatingBar}>
          <Text style={styles.floatingText}>
            {totalItems} {totalItems === 1 ? 'item' : 'itens'} no carrinho
          </Text>
          <Text style={styles.floatingTotal}>
            Total: R$ {total.toLocaleString('pt-BR')}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    padding: 16,
  },
  debugBar: {
    backgroundColor: '#1A1A1A',
    borderColor: '#F5E642',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  debugText: {
    color: '#F5E642',
    fontSize: 12,
    fontFamily: 'monospace',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -1,
    marginBottom: 4,
  },
  subheading: {
    color: '#555',
    fontSize: 14,
    marginBottom: 24,
    letterSpacing: 0.3,
  },
  list: {
    gap: 12,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#161616',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#222',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardIcon: {
    fontSize: 36,
  },
  cardName: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  cardId: {
    color: '#444',
    fontSize: 12,
    marginTop: 2,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  cardPrice: {
    color: '#F5E642',
    fontSize: 17,
    fontWeight: '800',
  },
  cardArrow: {
    color: '#333',
    fontSize: 22,
    fontWeight: '300',
  },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginRight: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F5E642',
  },
  cartBtnText: {
    color: '#F5E642',
    fontSize: 12,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: '#F5E642',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#0D0D0D',
    fontSize: 11,
    fontWeight: '900',
  },
  floatingBar: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#F5E642',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#F5E642',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  floatingText: {
    color: '#0D0D0D',
    fontSize: 14,
    fontWeight: '700',
  },
  floatingTotal: {
    color: '#0D0D0D',
    fontSize: 15,
    fontWeight: '900',
  },
});

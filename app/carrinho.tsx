import React, { useLayoutEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation, useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';

const ICONS: Record<string, string> = {
  '1': '💻',
  '2': '🖱️',
  '3': '⌨️',
};

export default function Carrinho() {
  const { items, removeFromCart, clearCart, total, totalItems, renderCount } = useCart();
  const navigation = useNavigation();
  const router = useRouter();

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'CARRINHO' });
  }, [navigation]);

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyTitle}>Carrinho vazio</Text>
        <Text style={styles.emptySubtitle}>Adicione produtos para continuar</Text>
        <TouchableOpacity style={styles.emptyBtn} onPress={() => router.push('/')}>
          <Text style={styles.emptyBtnText}>← Ver Produtos</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.memoBar}>
        <Text style={styles.memoText}>
          ⚡ useMemo: total recalculado apenas quando items muda
        </Text>
        <Text style={styles.memoText}>
          🔄 Renders do contexto: {renderCount.current}
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <Text style={styles.cardIcon}>{ICONS[item.id] ?? '📦'}</Text>
              <View>
                <Text style={styles.cardName}>{item.nome}</Text>
                <Text style={styles.cardQty}>Qtd: {item.quantidade}</Text>
              </View>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.cardSubtotal}>
                R$ {(item.preco * item.quantidade).toLocaleString('pt-BR')}
              </Text>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => removeFromCart(item.id)}
              >
                <Text style={styles.removeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
              <Text style={styles.clearBtnText}>Limpar carrinho</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <View style={styles.totalBar}>
        <View>
          <Text style={styles.totalLabel}>
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </Text>
          <Text style={styles.totalCaption}>calculado via useMemo</Text>
        </View>
        <View style={styles.totalRight}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>
            R$ {total.toLocaleString('pt-BR')}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  memoBar: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: '#0F1020',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1A1A40',
    gap: 4,
  },
  memoText: {
    color: '#7B7BF5',
    fontSize: 11,
    fontFamily: 'monospace',
  },
  list: {
    padding: 16,
    paddingTop: 8,
    gap: 10,
    paddingBottom: 160,
  },
  card: {
    backgroundColor: '#161616',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#222',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardIcon: {
    fontSize: 32,
  },
  cardName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cardQty: {
    color: '#555',
    fontSize: 13,
    marginTop: 2,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  cardSubtotal: {
    color: '#F5E642',
    fontSize: 16,
    fontWeight: '800',
  },
  removeBtn: {
    backgroundColor: '#2A1010',
    borderRadius: 8,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3A1515',
  },
  removeBtnText: {
    color: '#FF5555',
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    paddingTop: 12,
  },
  clearBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  clearBtnText: {
    color: '#555',
    fontSize: 13,
    fontWeight: '600',
  },
  totalBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#161616',
    borderTopWidth: 1,
    borderTopColor: '#222',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingBottom: 36,
  },
  totalLabel: {
    color: '#888',
    fontSize: 13,
    fontWeight: '600',
  },
  totalCaption: {
    color: '#333',
    fontSize: 10,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  totalRight: {
    alignItems: 'flex-end',
  },
  totalValue: {
    color: '#F5E642',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  empty: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 8,
  },
  emptyTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '900',
  },
  emptySubtitle: {
    color: '#555',
    fontSize: 15,
  },
  emptyBtn: {
    marginTop: 12,
    backgroundColor: '#161616',
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#F5E642',
  },
  emptyBtnText: {
    color: '#F5E642',
    fontSize: 15,
    fontWeight: '700',
  },
});

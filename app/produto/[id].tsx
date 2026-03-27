import React, { useLayoutEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useCart } from '../../context/CartContext';
import { produtos } from '../index';

const ICONS: Record<string, string> = {
  '1': '💻',
  '2': '🖱️',
  '3': '⌨️',
};

const DESCRIPTIONS: Record<string, string> = {
  '1': 'Intel® Core™ 7 240H • 10 cores • até 5.2 GHz\nNVIDIA® GeForce RTX™ 4050 GDDR6 6GB\nTela 16" WQXGA 2560x1600 • 120Hz • 100% sRGB\nRAM: 16GB DDR5 • expansível até 32GB\nSSD: 1TB PCIe NVMe M.2\nBateria: 60WHr • Adaptador: 130W\nWi-Fi 7 MT7925 • Bluetooth\nPeso: 2,49 kg',
  '2': 'Mouse ergonômico com sensor de precisão, perfeito para produtividade e gaming.',
  '3': 'Teclado mecânico com teclas responsivas e iluminação LED, para quem leva digitação a sério.',
};

export default function ProdutoDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, totalItems } = useCart();
  const navigation = useNavigation();
  const router = useRouter();

  const produto = produtos.find((p) => p.id === id);

  const btnScale = useRef(new Animated.Value(1)).current;
  const addedCount = useRef(0);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: produto ? produto.nome.toUpperCase() : 'Produto',
    });
  }, [produto, navigation]);

  if (!produto) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Produto não encontrado</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function handleAddToCart() {
    addToCart(produto!);
    addedCount.current += 1;

    Animated.sequence([
      Animated.timing(btnScale, { toValue: 0.93, duration: 80, useNativeDriver: true }),
      Animated.spring(btnScale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroIcon}>{ICONS[produto.id] ?? '📦'}</Text>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>ID #{produto.id}</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.descricao}>{DESCRIPTIONS[produto.id]}</Text>

        <View style={styles.precoBox}>
          <Text style={styles.precoLabel}>Preço</Text>
          <Text style={styles.preco}>
            R$ {produto.preco.toLocaleString('pt-BR')}
          </Text>
        </View>

        <View style={styles.refDemo}>
          <Text style={styles.refDemoTitle}>🔍 useRef Demo</Text>
          <Text style={styles.refDemoText}>
            Adicionado ao carrinho {addedCount.current}x nesta sessão
            {'\n'}(valor de useRef — não causa re-render)
          </Text>
        </View>
      </View>

      <Animated.View style={{ transform: [{ scale: btnScale }] }}>
        <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart} activeOpacity={0.85}>
          <Text style={styles.addBtnText}>＋ Adicionar ao Carrinho</Text>
        </TouchableOpacity>
      </Animated.View>

      <TouchableOpacity style={styles.cartLink} onPress={() => router.push('/carrinho')}>
        <Text style={styles.cartLinkText}>
          Ver carrinho ({totalItems} {totalItems === 1 ? 'item' : 'itens'}) →
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  content: {
    padding: 20,
    gap: 24,
    paddingBottom: 48,
  },
  hero: {
    backgroundColor: '#161616',
    borderRadius: 24,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#222',
    position: 'relative',
  },
  heroIcon: {
    fontSize: 80,
  },
  heroBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: '#F5E642',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroBadgeText: {
    color: '#0D0D0D',
    fontSize: 12,
    fontWeight: '800',
  },
  info: {
    gap: 14,
  },
  nome: {
    color: '#FFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  descricao: {
    color: '#888',
    fontSize: 15,
    lineHeight: 22,
  },
  precoBox: {
    backgroundColor: '#161616',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#222',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  precoLabel: {
    color: '#555',
    fontSize: 14,
    fontWeight: '600',
  },
  preco: {
    color: '#F5E642',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  refDemo: {
    backgroundColor: '#0F1A0F',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1A3A1A',
  },
  refDemoTitle: {
    color: '#4CAF50',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  refDemoText: {
    color: '#4CAF50',
    fontSize: 12,
    fontFamily: 'monospace',
    opacity: 0.85,
    lineHeight: 18,
  },
  addBtn: {
    backgroundColor: '#F5E642',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#F5E642',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  addBtnText: {
    color: '#0D0D0D',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  cartLink: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  cartLinkText: {
    color: '#555',
    fontSize: 14,
    fontWeight: '600',
  },
  notFound: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  notFoundText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },
  backBtn: {
    backgroundColor: '#161616',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  backBtnText: {
    color: '#F5E642',
    fontSize: 15,
    fontWeight: '700',
  },
});

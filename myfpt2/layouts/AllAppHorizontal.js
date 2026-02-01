import { StyleSheet, Text, View, ScrollView, Image, Pressable } from 'react-native';
import React from 'react';
import TitleSection from '../components/TitleSection';

const AllAppHorizontal = ({ data }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
    <View style={styles.wrap}>
            <Text style={styles.title}>All Apps</Text>
          </View>
      {data.map((category) => (
        <View key={category.id} style={styles.section}>
          <TitleSection title={category.title} />
          <View style={styles.itemsGrid}>
            {category.items.map((item) => (
              <Pressable key={item.id} style={styles.itemContainer}>
                <View style={styles.iconContainer}>
                  <Image source={item.image} style={styles.icon} />
                </View>
                <Text style={styles.itemName} numberOfLines={2}>
                  {item.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default AllAppHorizontal;

const styles = StyleSheet.create({
  section: {
    paddingBottom: 8,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  itemContainer: {
    width: '25%',
    padding: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#F3F4F6',
    borderRadius: 32, 
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  icon: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
  },
  itemName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
    height: 32,
  },
    title: { fontSize: 24, fontWeight: "700", color: "#000" },
  wrap:{
      padding: 10
    }
});
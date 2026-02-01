import { StyleSheet, View, ScrollView, Text } from 'react-native';
import React from 'react';
import TitleSection from '../components/TitleSection';
import BodySection from '../components/BodySection';

const AllAppVertical = ({ data }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}  contentContainerStyle={{ paddingBottom: 40 }}>
    <View style={styles.wrap}>
            <Text style={styles.title}>All Apps</Text>
          </View>
      {data.map((category) => (
        <View key={category.id} style={styles.section}>
          <TitleSection title={category.title} />
          {category.items.map((item, index) => (
            <BodySection
              key={item.id}
              title={item.name}
              body={item.description}
              icon={item.image}
              isLast={index === category.items.length - 1}
            />
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

export default AllAppVertical;

const styles = StyleSheet.create({
  section: {
    paddingBottom: 8,
  },
    title: { fontSize: 24, fontWeight: "700", color: "#000" },
    wrap:{
      padding: 10
    }

});
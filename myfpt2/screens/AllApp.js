import {
  StyleSheet,
  View,
  TextInput,
  Image,
  Text,
  Pressable,
} from "react-native";
import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { DUMMY_CATEGORIES } from "../data/DUMMY";
import AllAppVertical from "../layouts/AllAppVertical";
import AllAppHorizontal from "../layouts/AllAppHorizontal";
import { ScrollView } from "react-native";
function AllApp() {
  const [isGrid, setIsGrid] = useState(false);
  const [searchText, setSearchText] = useState("");

  const filteredData = DUMMY_CATEGORIES.map((category) => {
    const filteredItems = category.items.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    return { ...category, items: filteredItems };
  }).filter((category) => category.items.length > 0);

  return (
  <>
    <StatusBar style="dark" />
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

   
        <View style={styles.header}>

          <View style={[styles.wrap, styles.searchRow]}>
            <View style={styles.searchContainer}>
              <Image
                source={require("../assets/myfpt/search.png")}
                style={styles.searchIcon}
              />

              <TextInput
                placeholder="Type feature's name"
                placeholderTextColor="#9CA3AF"
                style={styles.searchInput}
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>

            <Pressable
              style={styles.gridBox}
              onPress={() => setIsGrid(!isGrid)}
            >
              <Image
                source={
                  isGrid
                    ? require("../assets/myfpt/list.png")
                    : require("../assets/myfpt/common_gridview.png")
                }
                style={styles.gridIcon}
              />
            </Pressable>
          </View>

          

        </View>

      
        <View style={styles.body}>
          {isGrid ? (
            <AllAppHorizontal data={filteredData} />
          ) : (
            <AllAppVertical data={filteredData} />
          )}
        </View>

      </View>
    </SafeAreaView>
  </>
);

}
export default AllApp;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1 },
  wrap: { paddingHorizontal: 16, paddingVertical: 10 },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEDF0",
    paddingHorizontal: 14,
    height: 35,
  },
  searchIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    borderWidth: 0,
    outlineStyle: "none",
    fontSize: 14,
    
  },
  header: {
  backgroundColor: "#fff",
 
},

body: {
  flex: 1,
},
  gridBox: {
    width: 44,
    height: 44,

    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  gridIcon: { width: 22, height: 22, resizeMode: "contain" },

});

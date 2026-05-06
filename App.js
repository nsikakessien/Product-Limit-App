import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Platform,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { ProductProvider, useProducts } from "./src/context/ProductContext";
import { SafeAreaView } from "react-native-safe-area-context";

const ProductScreen = () => {
  const { products, addProduct } = useProducts();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!name || !price || !image) {
      Alert.alert(
        "Missing Info",
        "Please provide a name, price (₦), and photo.",
      );
      return;
    }

    const formattedPrice = Number(price).toLocaleString("en-NG");

    const success = addProduct({
      name,
      price: formattedPrice,
      image,
    });

    if (success) {
      setName("");
      setPrice("");
      setImage(null);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Inventory ({products.length}/5)</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Product Name"
          value={name}
          onChangeText={setName}
        />
        <View style={styles.priceContainer}>
          <Text style={styles.currencyPrefix}>₦</Text>
          <TextInput
            style={[
              styles.input,
              { flex: 1, borderBottomWidth: 0, marginBottom: 0 },
            ]}
            placeholder="Price (Amount)"
            value={price}
            keyboardType="numeric"
            onChangeText={setPrice}
          />
        </View>

        <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
          <Text style={styles.imageBtnText}>
            {image ? "✅ Image Selected" : "📸 Select Product Photo"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleSave}>
          <Text style={styles.btnText}>Upload Product</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false} // Prevents jitter on small lists
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.img} />
            <View>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardPrice}>₦{item.price}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <ProductProvider>
      <ProductScreen />
    </ProductProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA", padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#1A1A1A",
    textAlign: "center",
  },
  form: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    elevation: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#DDD",
    marginBottom: 15,
    padding: 10,
  },
  imageBtn: {
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  imageBtnText: { color: "#555" },
  btn: {
    backgroundColor: "#28A745",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: { color: "#FFF", fontWeight: "bold" },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  img: { width: 60, height: 60, borderRadius: 8, marginRight: 15 },
  cardTitle: { fontSize: 18, fontWeight: "600" },
  cardPrice: { color: "#666", fontSize: 16 },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#DDD",
    marginBottom: 15,
  },
  currencyPrefix: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    paddingLeft: 10,
  },
  cardPrice: {
    color: "#28A745",
    fontSize: 16,
    fontWeight: "bold",
  },
});

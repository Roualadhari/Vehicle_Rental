import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, ScrollView } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { car } = route.params;
  const [days, setDays] = useState('');//bech tetfakar 9adech men nhar kteb luser 

  const handleRent = () => {
    const total = parseInt(days) * car.price;
    if (!total) return Alert.alert("Wait!", "Please enter the number of days.");
    
    Alert.alert("Booking Confirmed!", `You will pay ${total} TND upon pickup.`);
    navigation.navigate('Home');
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: car.image }} style={styles.heroImage} />
      
      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{car.name}</Text>
          <View style={styles.priceTag}>
            <Text style={styles.priceText}>{car.price} TND</Text>
          </View>
        </View>

        <Text style={styles.description}>
          Experience luxury and comfort with the {car.name}. 
          Includes insurance, GPS, and unlimited mileage.
        </Text>

        <View style={styles.inputBox}>
          <Text style={styles.label}>Duration of Rental (Days)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="0" 
            keyboardType="numeric" 
            value={days} 
            onChangeText={setDays} 
          />
        </View>

        {/* Live Calculation */}
        {days ? (
            <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Estimated Total</Text>
                <Text style={styles.totalValue}>{parseInt(days) * car.price} TND</Text>
            </View>
        ) : null}

        <TouchableOpacity style={styles.bookButton} onPress={handleRent}>
          <Text style={styles.bookButtonText}>CONFIRM BOOKING</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  heroImage: { width: '100%', height: 250, resizeMode: 'cover' },
  contentContainer: { padding: 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, backgroundColor: '#fff' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#2c3e50', flex: 1 },
  priceTag: { backgroundColor: '#e74c3c', paddingVertical: 5, paddingHorizontal: 15, borderRadius: 20 },
  priceText: { color: 'white', fontWeight: 'bold' },
  description: { color: '#7f8c8d', lineHeight: 22, marginBottom: 30 },
  
  inputBox: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#34495e', marginBottom: 10 },
  input: { backgroundColor: '#f5f6fa', padding: 15, borderRadius: 12, fontSize: 18, borderWidth: 1, borderColor: '#dcdde1' },
  
  totalContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, padding: 15, backgroundColor: '#f1f2f6', borderRadius: 10 },
  totalLabel: { fontSize: 16, color: '#2c3e50' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#27ae60' },

  bookButton: { backgroundColor: '#2c3e50', padding: 18, borderRadius: 15, alignItems: 'center' },
  bookButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }
});
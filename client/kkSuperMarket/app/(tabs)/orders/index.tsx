import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { router } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons'
import FontAwesome from '@expo/vector-icons/FontAwesome'
const ordersList = [
  { orderId: 1, orderTotal: 200, deliveryTime: new Date("2025-09-20T14:30:00") },
  { orderId: 2, orderTotal: 300, deliveryTime: new Date("2025-09-19T15:00:00") },
  { orderId: 3, orderTotal: 230, deliveryTime: new Date("2025-09-19T15:30:00") },
  { orderId: 4, orderTotal: 349, deliveryTime: new Date("2025-09-19T15:42:00") },
  { orderId: 5, orderTotal: 180, deliveryTime: new Date("2025-09-18T13:15:00") },
  { orderId: 6, orderTotal: 275, deliveryTime: new Date("2025-09-18T14:45:00") },
  { orderId: 7, orderTotal: 320, deliveryTime: new Date("2025-09-17T16:00:00") },
  { orderId: 8, orderTotal: 210, deliveryTime: new Date("2025-09-17T16:30:00") },
  { orderId: 9, orderTotal: 400, deliveryTime: new Date("2025-09-16T12:00:00") },
  { orderId: 10, orderTotal: 190, deliveryTime: new Date("2025-09-16T12:45:00") },
  { orderId: 11, orderTotal: 260, deliveryTime: new Date("2025-09-15T11:30:00") },
  { orderId: 12, orderTotal: 310, deliveryTime: new Date("2025-09-15T12:15:00") },
  { orderId: 13, orderTotal: 220, deliveryTime: new Date("2025-09-14T10:00:00") },
  { orderId: 14, orderTotal: 355, deliveryTime: new Date("2025-09-14T10:45:00") },
  { orderId: 15, orderTotal: 275, deliveryTime: new Date("2025-09-13T09:30:00") },
];

const orders = () => {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={32} color="black" />
        </TouchableOpacity>
        <Text style={styles.catergoryHeading}>Past Orders</Text>
        <TouchableOpacity style={styles.searchIcon}>
          <FontAwesome name="search" size={24} color="#353535" />
        </TouchableOpacity>
      </View>

      <View>
        <FlatList
          data={ordersList}
          keyExtractor={(order) => order.orderId.toString()}
          numColumns={1}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.orderTO}>
              <Text numberOfLines={2} style={{ fontWeight: 'bold', fontSize: 15, alignSelf: 'center', justifyContent: 'center' }}>{item.orderId}</Text>
            </TouchableOpacity>
          )}
          style={styles.orderFlatList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        />
      </View>
    </View>
  )
}

export default orders

const styles = StyleSheet.create({
  orderTO: {
    width: "90%",
    height: 100,
    backgroundColor: '#afc1c4',
    marginTop: 10,
    alignSelf: 'center',
    padding: 10,
    borderRadius: 10,
  },
  orderFlatList: {
    marginTop: 20,
    alignContent: 'center',
  },
  header: {
    marginTop: 45,
    marginLeft: 10,
    flexDirection: 'row',
    justifyContent: "center",
    alignItems: "center",
    width: "90%",
    height: 35,
    alignSelf: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 0,
  },
  searchIcon: {
    position: 'absolute',
    right: 0,
    marginRight: 20,
  },
  catergoryHeading: {
    fontSize: 20,
    fontWeight: '600',
    left: 0,
  },
})
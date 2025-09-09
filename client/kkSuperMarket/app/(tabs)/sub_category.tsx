import {
    StyleSheet, Text, FlatList,
    TouchableOpacity, View,
    Dimensions, NativeScrollEvent,
    NativeSyntheticEvent, ScrollView, Image
} from 'react-native'
import React, { useRef, useEffect, useState, useMemo } from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

const subCategories = [
    { name: "Noodeles, Pasta, Vermicelli", id: 0, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/da9542e9-0c6b-4fc3-bd65-422ab537a4aa_ac5adc39-bf55-492f-94d4-1c0ac65dea46" },
    { name: "Frozen Food", id: 1, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/7e355480-0793-4ac0-a0d7-ca7236109bf7_6bf77c55-7d76-4a96-ab88-9d0690dbd822" },
    { name: "Sweets", id: 2, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/f028cb2e-9593-48c0-95c5-86af909d7198_5ef3e945-a61d-4487-a50f-f5e341b1eee4" },
    { name: "Oral Care", id: 3, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/9fcdb58a-f84e-4a63-94dd-2d85dc0288c2_a326cf61-577b-44c5-a296-1c9f4898df40" },
    { name: "Feminine Hygiene", id: 4, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/408f229e-01c6-4afd-929b-0ace3ccd8bc4_70ce3354-bfd7-4b03-9972-238d77503f24" },
    { name: "Books & Stationery", id: 5, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/fa971c1e-4344-41a4-85e5-10d921df0818_13beb56f-0d66-403d-839f-eb63fdf25a83" },
    { name: "Puja", id: 6, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/3accc5d4-38b2-4487-b3b5-5891bf4806ea_a9c87ee0-3dbb-4cb3-9ee2-a4b421823f45" },
    { name: "Ice Creams & Frozen Desserts", id: 7, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/4fe55f10-32b9-4762-8d41-be76ea7f67a8_cc703675-e18b-4331-9617-db8a881f0ab2" },
    { name: "Chocolates", id: 8, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/a5c36315-21b0-4dd9-8afc-80210e95df0c_77305056-9bb7-47a4-822d-6ee188bd00f6" },
    { name: "Biscuits & Cakes", id: 9, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/93e396cf-71df-4ed3-9015-af13fa3c9081_ccdcba8a-aa86-4ff9-9229-ed8f6c53cac0" },
    { name: "Masalas", id: 10, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/5fb9f911-93e8-47d2-afd3-a9c876bbffe2_f00a60a1-de42-4132-808e-dc1136c27bac" },
    { name: "Oils & Ghee", id: 11, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/b5e07c24-ed2b-4101-a87d-aeed35b4e2e7_30d06ae8-5347-4961-8d68-02b189159321" },
    { name: "Atta, Rice & Dal", id: 12, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/fe25fe8b-a26f-49dc-af50-c748fff09475_165b10b8-00b7-4837-a27e-6399a3c99c29" },
    { name: "Tea, Coffee & Milk Drinks", id: 13, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/c54610b9-868e-4fdd-83d5-4d723ee93261_d0ee1b6c-dd6a-45fc-8f99-929a56764014" },
    { name: "Sauces & Spreads", id: 14, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/49f512f4-5613-45af-bbd4-2eaa13906240_a026b538-95c9-4060-8cd0-0f44e0c2742f" },
    { name: "Hair Care", id: 15, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/7dd2200a-cb1c-41d9-b1e8-46f38473553c_159a7f53-ba98-4d60-850a-4c6190902c57" },
    { name: "Cool Drinks & Juices", id: 16, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/ba386d44-a570-47cb-9b7d-9c02554b06ef_3977c023-7f0f-45f0-aea5-11bc873a5546" },
    { name: "Dairy, Bread & Eggs", id: 17, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/a8042459-6e03-40b7-88e6-5d7acb437880_1f641338-2306-4841-97aa-cb65b497d132" },
];

const subCategory = () => {
    return (
        <View style={{ flex: 1 }}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton}>
                    <Ionicons name="arrow-back" size={32} color="black" />
                </TouchableOpacity>
                <Text style={styles.catergoryHeading}>Category Name</Text>
                <TouchableOpacity style={styles.searchIcon}>
                    <FontAwesome name="search" size={24} color="#353535" />
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <FlatList
                    data={subCategories}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={1}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.subCategoryTO}>
                            <Image style={styles.subCategoryThumbnail} source={{ uri: item.url }} />
                            <Text numberOfLines={2} style={{ fontWeight: 'bold', fontSize: 15, alignSelf:'center', justifyContent: 'center' }}>{item.name}</Text>
                        </TouchableOpacity>
                    )}
                    style={styles.subCategoryFlatList}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                />
                <FlatList
                    data={subCategories}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.productContainer}>
                            <Image style={styles.productThumbnail} source={{ uri: item.url }} />
                            {/* <Text numberOfLines={1} ellipsizeMode="tail" style={{ fontWeight: 'bold', fontSize: 15, }}>{item.name}</Text> */}
                        </TouchableOpacity>
                    )}
                    style={{marginLeft: 0, marginTop: 20, backgroundColor: 'pink', }}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                />
            </View>
        </View>
    )
}

export default subCategory

const styles = StyleSheet.create({
    subCategoryFlatList: {
        marginTop: 20,
        paddingRight: 10,
        width: 70,
        backgroundColor:'orange'
    },
    subCategoryTO: {
        backgroundColor: 'blue',
        flexDirection: 'row',
        marginTop: 8,
        width: 75,
        marginLeft: 8,
        height: 90,
        borderRadius: 15,
    },
    subCategoryThumbnail: {

    },
    productContainer: {
        margin: 10,
        backgroundColor: 'red',
        width: 120, // adjust as needed
        height: 120,
    },
    productThumbnail: {
        width: 120, // adjust as needed
        height: 120,
        borderRadius: 15,
        backgroundColor: "#7C7C7E",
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
    searchIcon: {
        position: 'absolute',
        right: 0,
        marginRight: 20,
    },
    catergoryHeading: {
        // alignSelf: 'center',
        // justifyContent: 'center',
        // marginLeft: 20,
        fontSize: 22,
        fontWeight: '600',
        left: 0,
    },
    backButton: {
        position: 'absolute',
        left: 0,
    },
})
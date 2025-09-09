import {
    StyleSheet, Text, FlatList,
    TouchableOpacity, View,
    Dimensions, NativeScrollEvent,
    NativeSyntheticEvent, ScrollView, Image
} from 'react-native'
import React, { useRef, useEffect, useState, useMemo } from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const ITEM_WIDTH = SCREEN_WIDTH * 0.8;      // full-width pages for smooth paging
const INTERVAL_MS = 3000;

const DATA = ["Card 1", "Card 2", "Card 3", "Card 4"];

const categories = [
    {name: "Noodeles, Pasta, Vermicelli", id: 0, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/da9542e9-0c6b-4fc3-bd65-422ab537a4aa_ac5adc39-bf55-492f-94d4-1c0ac65dea46"},
    {name: "Frozen Food", id: 1, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/7e355480-0793-4ac0-a0d7-ca7236109bf7_6bf77c55-7d76-4a96-ab88-9d0690dbd822"},
    {name: "Sweets", id: 2, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/f028cb2e-9593-48c0-95c5-86af909d7198_5ef3e945-a61d-4487-a50f-f5e341b1eee4"},
    {name: "Oral Care", id: 3, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/9fcdb58a-f84e-4a63-94dd-2d85dc0288c2_a326cf61-577b-44c5-a296-1c9f4898df40"},
    {name: "Feminine Hygiene", id: 4, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/408f229e-01c6-4afd-929b-0ace3ccd8bc4_70ce3354-bfd7-4b03-9972-238d77503f24"},
    {name: "Books & Stationery", id: 5, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/fa971c1e-4344-41a4-85e5-10d921df0818_13beb56f-0d66-403d-839f-eb63fdf25a83"},
    {name: "Puja", id: 6, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/3accc5d4-38b2-4487-b3b5-5891bf4806ea_a9c87ee0-3dbb-4cb3-9ee2-a4b421823f45"},
    {name: "Ice Creams & Frozen Desserts", id: 7, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/4fe55f10-32b9-4762-8d41-be76ea7f67a8_cc703675-e18b-4331-9617-db8a881f0ab2"},
    {name: "Chocolates", id: 8, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/a5c36315-21b0-4dd9-8afc-80210e95df0c_77305056-9bb7-47a4-822d-6ee188bd00f6"},
    {name: "Biscuits & Cakes", id: 9, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/93e396cf-71df-4ed3-9015-af13fa3c9081_ccdcba8a-aa86-4ff9-9229-ed8f6c53cac0"},
    {name: "Masalas", id: 10, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/5fb9f911-93e8-47d2-afd3-a9c876bbffe2_f00a60a1-de42-4132-808e-dc1136c27bac"},
    {name: "Oils & Ghee", id: 11, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/b5e07c24-ed2b-4101-a87d-aeed35b4e2e7_30d06ae8-5347-4961-8d68-02b189159321"},
    {name: "Atta, Rice & Dal", id: 12, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/fe25fe8b-a26f-49dc-af50-c748fff09475_165b10b8-00b7-4837-a27e-6399a3c99c29"},
    {name: "Tea, Coffee & Milk Drinks", id: 13, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/c54610b9-868e-4fdd-83d5-4d723ee93261_d0ee1b6c-dd6a-45fc-8f99-929a56764014"},
    {name: "Sauces & Spreads", id: 14, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/49f512f4-5613-45af-bbd4-2eaa13906240_a026b538-95c9-4060-8cd0-0f44e0c2742f"},
    {name: "Hair Care", id: 15, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/7dd2200a-cb1c-41d9-b1e8-46f38473553c_159a7f53-ba98-4d60-850a-4c6190902c57"},
    {name: "Cool Drinks & Juices", id: 16, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/ba386d44-a570-47cb-9b7d-9c02554b06ef_3977c023-7f0f-45f0-aea5-11bc873a5546"},
    {name: "Dairy, Bread & Eggs", id: 17, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/a8042459-6e03-40b7-88e6-5d7acb437880_1f641338-2306-4841-97aa-cb65b497d132"},
];

const CategoryScreen = () => {

    const LOOP_DATA = useMemo(
        () => [DATA[DATA.length - 1], ...DATA, DATA[0]],
        []
    );

    // Start on index 1 (the first real item)
    const [index, setIndex] = useState(1);

    const flatListRef = useRef<FlatList<string>>(null);
    const intervalRef = useRef<number | null>(null);

    // ---- Auto scroll
    useEffect(() => {
        startAuto();
        return stopAuto;
    }, [index]);

    const startAuto = () => {
        stopAuto();
        intervalRef.current = setInterval(() => {
            flatListRef.current?.scrollToIndex({
                index: index + 1, // move forward by one; edges handled in onMomentumScrollEnd
                animated: true,
            });
        }, INTERVAL_MS) as unknown as number;
    };

    const stopAuto = () => {
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    // Detect manual scroll
    const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        const x = e.nativeEvent.contentOffset.x;
        const newIndex = Math.round(x / ITEM_WIDTH);
        setIndex(newIndex);

        const lastReal = DATA.length;          // maps to LOOP index of last real item
        const maxIndex = DATA.length + 1;      // index of cloneFirst

        // If we're on the leading clone (index 0), jump to last real (no animation)
        if (newIndex === 0) {
            setIndex(lastReal);
            flatListRef.current?.scrollToIndex({ index: lastReal, animated: false });
        }

        // If we're on the trailing clone (index maxIndex), jump to first real (index 1)
        if (newIndex === maxIndex) {
            setIndex(1);
            flatListRef.current?.scrollToIndex({ index: 1, animated: false });
        }
    };

    const onScrollBeginDrag = () => stopAuto(); // pause while user drags
    const onScrollEndDrag = () => startAuto();  // resume after drag

    return (
        <View style={{ flex: 1, }}>
            <LinearGradient colors={['#a5c9d3ff', '#2575fc']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.header}>
                <View style={styles.topRow}>
                    <TouchableOpacity style={styles.headerText}>
                        <Text style={styles.deliveryText} numberOfLines={1} ellipsizeMode="tail">Delivery to My Home</Text>
                        <Text style={styles.addressText} numberOfLines={1} ellipsizeMode="tail">5-30, C M Balijapalli, Mukkavaripalli, Obulavaripalli</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.profileIcon}>
                        <FontAwesome style={{ alignSelf: 'center' }} name="user" size={30} color="white" />
                    </TouchableOpacity>
                </View>
                <View style={styles.searchBar}>
                    <TouchableOpacity style={{ justifyContent: 'space-between', width: '100%', flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.searchText}>Search for ...</Text>
                        <FontAwesome style={styles.searchIcon} name="search" size={24} color="#353535" />
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            {/* <FlatList
                ref={flatListRef}
                data={LOOP_DATA}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_, index) => index.toString()}
                initialScrollIndex={1}
                getItemLayout={(_, i) => ({
                    length: ITEM_WIDTH,
                    offset: ITEM_WIDTH * i,
                    index: i,
                })}
                onMomentumScrollEnd={handleMomentumEnd}
                onScrollBeginDrag={onScrollBeginDrag}
                onScrollEndDrag={onScrollEndDrag}
                decelerationRate="fast"
                renderItem={({ item }) => (
                    <View style={[styles.card, { width: ITEM_WIDTH }]}>
                        <Text style={styles.cardText}>{item}</Text>
                    </View>
                )}
            />

            <View style={{ height: 1 }} />

            <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                numColumns={2}
                renderItem={({ item }) => (
                    <View style={styles.thumbnailContainer}>
                        <Text style={styles.thumbnail}>{item.name}</Text>
                    </View>
                )}
            /> */}
            {/* BODY */}
            {/* <ScrollView style={{ flex: 1 }}> */}
            {/* HORIZONTAL CAROUSEL */}
            {/* <FlatList
                    ref={flatListRef}
                    data={LOOP_DATA}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_, index) => index.toString()}
                    initialScrollIndex={1}
                    getItemLayout={(_, i) => ({
                        length: ITEM_WIDTH,
                        offset: ITEM_WIDTH * i,
                        index: i,
                    })}
                    onMomentumScrollEnd={handleMomentumEnd}
                    onScrollBeginDrag={onScrollBeginDrag}
                    onScrollEndDrag={onScrollEndDrag}
                    decelerationRate="fast"
                    renderItem={({ item }) => (
                        <View style={[styles.card, { width: ITEM_WIDTH }]}>
                            <Text style={styles.cardText}>{item}</Text>
                        </View>
                    )}
                    style={{ flexGrow: 0 }} // carousel only scrolls horizontally
                /> */}

            {/* SEPARATOR */}
            {/* <View style={{ height: 10 }} /> */}

            {/* CATEGORIES GRID (vertical scroll) */}
            {/* <FlatList
                    data={categories}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    renderItem={({ item }) => (
                        <View style={styles.thumbnailContainer}>
                            <Text style={styles.thumbnail}>{item.name}</Text>
                        </View>
                    )}
                    contentContainerStyle={{ paddingBottom: 50 }} // ensure last items are visible
                />
            </ScrollView> */}
            <LinearGradient colors={['#d8aa5bff', '#9ac0ecff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{paddingTop: 15, flex: 1, paddingBottom: 20,}}>
                <FlatList
                    data={categories}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.thumbnailContainer}>
                            <Image style={styles.thumbnail} source={{ uri: item.url }}/>
                            <Text numberOfLines={1} style={{fontWeight: 'bold', fontSize: 15,}}>{item.name}</Text>
                        </TouchableOpacity>
                    )}
                    contentContainerStyle={{ paddingBottom: 50 }}
                    ListHeaderComponent={
                        <>
                            {/* HORIZONTAL CAROUSEL */}
                            <FlatList
                                ref={flatListRef}
                                data={LOOP_DATA}
                                horizontal
                                pagingEnabled
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(_, index) => index.toString()}
                                initialScrollIndex={1}
                                getItemLayout={(_, i) => ({
                                    length: ITEM_WIDTH,
                                    offset: ITEM_WIDTH * i,
                                    index: i,
                                })}
                                onMomentumScrollEnd={handleMomentumEnd}
                                onScrollBeginDrag={onScrollBeginDrag}
                                onScrollEndDrag={onScrollEndDrag}
                                decelerationRate="fast"
                                renderItem={({ item }) => (
                                    <View style={[styles.card, { width: ITEM_WIDTH }]}>
                                        <Text style={styles.cardText}>{item}</Text>
                                    </View>
                                )}
                                style={{ flexGrow: 0 }}
                            />

                            {/* SEPARATOR */}
                            <View style={{ height: 5 }} />
                        </>
                    }
                />
            </LinearGradient>

        </View>

    )
}

export default CategoryScreen

const styles = StyleSheet.create({
    header: {
        // marginTop: 40,
        paddingTop: 50,
        paddingBottom: 20,
        width: '100%',
        // backgroundColor: "blue",
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerText: {
        marginLeft: 20,
        marginRight: 'auto',
        width: "70%",
    },
    deliveryText: {
        marginRight: 'auto',
        fontSize: 20,
        fontWeight: 'bold',
    },
    addressText: {
        marginRight: 'auto',
        fontSize: 13,
        color: "#353535",
    },
    profileIcon: {
        // flexDirection: 'row-reverse',
        marginRight: 12,
        backgroundColor: "#2d2d2d",
        justifyContent: "center",
        alignContent: "center",
        width: "14%",
        height: 40,
        borderRadius: 20,
    },
    searchBar: {
        marginTop: 20,
        width: "90%",
        height: 45,
        borderRadius: 15,
        backgroundColor: "white",
        justifyContent: "center",
        alignSelf: "center",
    },
    searchText: {
        fontSize: 18,
        marginLeft: 20,
        color: "#353535",
    },
    searchIcon: {
        paddingRight: 20,
    },
    card: {
        height: 200,
        backgroundColor: "#9b59b6",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 20,
        marginTop: 5,
        marginBottom: 15,
        marginRight: 10,
    },
    cardText: {
        fontSize: 24,
        color: "#fff",
    },
    thumbnailContainer: {
        flex: 1,
        margin: 5,
        alignItems: 'center',
        justifyContent: "center",
        gap: 6,
        marginLeft: 10,
        marginRight: 10,
    },
    thumbnail: {
        width: 170, // adjust as needed
        height: 160,
        borderRadius: 15,
        backgroundColor: "#7C7C7E",
    }
})
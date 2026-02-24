import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    FlatList,
    Image,
    LogBox,
    StyleSheet, Text,
    TouchableOpacity, View,
} from 'react-native';
import Modal from 'react-native-modal';

// import allProductsDATAJson from "../../../assets/all_products.json";

LogBox.ignoreLogs(["VirtualizedList: You have a large list that is slow to update"]);

const GET_SUB_CATEGORIES_URL = "http://13.201.80.162:3000/get_subcategories";
const GET_PRODUCTS_URL = "http://13.201.80.162:3000/get_products_by_subcategory";


interface SubCategory {
    subcategory_id: string;
    subcategory_name: string;
    thumbnail_url: string;
    display_order: number;
}

interface Product {
    barcode: string;
    mrp: number;
    product_id: string;
    product_name: string;
    image_path_url: string;
    product_description: string;
}

// interface Props {
//     categoryId: string;
// }

// const subCategories = [
//     { name: "Noodeles, Pasta, Vermicelli", id: 0, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/da9542e9-0c6b-4fc3-bd65-422ab537a4aa_ac5adc39-bf55-492f-94d4-1c0ac65dea46" },
//     { name: "Frozen Food", id: 1, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/7e355480-0793-4ac0-a0d7-ca7236109bf7_6bf77c55-7d76-4a96-ab88-9d0690dbd822" },
//     { name: "Sweets", id: 2, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/f028cb2e-9593-48c0-95c5-86af909d7198_5ef3e945-a61d-4487-a50f-f5e341b1eee4" },
//     { name: "Oral Care", id: 3, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/9fcdb58a-f84e-4a63-94dd-2d85dc0288c2_a326cf61-577b-44c5-a296-1c9f4898df40" },
//     { name: "Feminine Hygiene", id: 4, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/408f229e-01c6-4afd-929b-0ace3ccd8bc4_70ce3354-bfd7-4b03-9972-238d77503f24" },
//     { name: "Books & Stationery", id: 5, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/fa971c1e-4344-41a4-85e5-10d921df0818_13beb56f-0d66-403d-839f-eb63fdf25a83" },
//     { name: "Puja", id: 6, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/3accc5d4-38b2-4487-b3b5-5891bf4806ea_a9c87ee0-3dbb-4cb3-9ee2-a4b421823f45" },
//     { name: "Ice Creams & Frozen Desserts", id: 7, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/4fe55f10-32b9-4762-8d41-be76ea7f67a8_cc703675-e18b-4331-9617-db8a881f0ab2" },
//     { name: "Chocolates", id: 8, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/a5c36315-21b0-4dd9-8afc-80210e95df0c_77305056-9bb7-47a4-822d-6ee188bd00f6" },
//     { name: "Biscuits & Cakes", id: 9, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/93e396cf-71df-4ed3-9015-af13fa3c9081_ccdcba8a-aa86-4ff9-9229-ed8f6c53cac0" },
//     { name: "Masalas", id: 10, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/5fb9f911-93e8-47d2-afd3-a9c876bbffe2_f00a60a1-de42-4132-808e-dc1136c27bac" },
//     { name: "Oils & Ghee", id: 11, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/b5e07c24-ed2b-4101-a87d-aeed35b4e2e7_30d06ae8-5347-4961-8d68-02b189159321" },
//     { name: "Atta, Rice & Dal", id: 12, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/fe25fe8b-a26f-49dc-af50-c748fff09475_165b10b8-00b7-4837-a27e-6399a3c99c29" },
//     { name: "Tea, Coffee & Milk Drinks", id: 13, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/c54610b9-868e-4fdd-83d5-4d723ee93261_d0ee1b6c-dd6a-45fc-8f99-929a56764014" },
//     { name: "Sauces & Spreads", id: 14, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/49f512f4-5613-45af-bbd4-2eaa13906240_a026b538-95c9-4060-8cd0-0f44e0c2742f" },
//     { name: "Hair Care", id: 15, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/7dd2200a-cb1c-41d9-b1e8-46f38473553c_159a7f53-ba98-4d60-850a-4c6190902c57" },
//     { name: "Cool Drinks & Juices", id: 16, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/ba386d44-a570-47cb-9b7d-9c02554b06ef_3977c023-7f0f-45f0-aea5-11bc873a5546" },
//     { name: "Dairy, Bread & Eggs", id: 17, url: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400/NI_CATALOG/IMAGES/CIW/2025/7/15/a8042459-6e03-40b7-88e6-5d7acb437880_1f641338-2306-4841-97aa-cb65b497d132" },
// ];

const subCategory = () => {

    const router = useRouter();
    const { category_id, category_name, thumbnail_url } = useLocalSearchParams<{
        category_id: string;
        category_name: string;
        thumbnail_url: string;
    }>();

    const [subCategoryData, setSubCategoryData] = useState<SubCategory[]>([]);
    const [productData, setProductData] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [visible, setPriceVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Product | null>(null);
    const [selectedSubCat, setSelectedSubCat] = useState<string | null>(null);
    // const productListRef = useRef<FlatList>(null);

    // interface SubCategory {
    //     sub_cat_name: string;
    //     sub_cat_img_url: string;
    // }

    // interface SubCategoriesData {
    //     sub_categories: Record<string, Record<string, SubCategory>>;
    // }
    // type ProductALL = {
    //     name: string;
    //     image_url: string;
    // };
    // type ProductData = {
    //     products: Record<string, ProductALL>;
    // };
    // type AllProductsData = Record<string, Record<string, ProductData>>;
    // type Product = {
    //     name: string;
    //     url: string;
    //     price1: string;
    //     price2: string;
    // };

    const fetchSubCategories = async (): Promise<void> => {
        try {
            setLoading(true);

            const response = await fetch(
                `${GET_SUB_CATEGORIES_URL}?categoryId=${category_id}`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch sub categories');
            }

            const json: SubCategory[] = await response.json();

            // Optional: sort by display_order
            json.sort((a, b) => a.display_order - b.display_order);

            setSubCategoryData(json);
            if (!selectedSubCat) setSelectedSubCat(json[0]?.subcategory_id || null);
            console.log("Sub Cat ID Selected",selectedSubCat);
            
            fetchProducts();
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    const fetchProducts = async (): Promise<void> => {
        try {
            setLoading(true);

            const response = await fetch(
                `${GET_PRODUCTS_URL}?subcategory_id=${selectedSubCat}`
            );

            console.log(response);
            

            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const json: Product[] = await response.json();

            setProductData(json);
            console.log(json);
            
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    // const allProductsData = allProductsDATAJson as AllProductsData;
    // const subCategoriesDATA = subCategoryData;
    // const productArray = productData;
    // const categoryObject = subCategoriesDATA.sub_categories?.[category_id] || {};
    // const categoryArray = useMemo(() => {
    //     const categoryObject = subCategoriesDATA.sub_categories?.[category_id] || {};
    //     return Object.entries(categoryObject).map(([key, item]) => ({
    //         category_id: key,
    //         ...item,
    //     }));
    // }, [category_id]);
    // const productObject =
    //     allProductsData?.[category_id]?.[selectedSubCat]?.products || {};
    // const productArray = useMemo(() => {
    //     const productObject = allProductsData?.[category_id]?.[selectedSubCat]?.products || {};
    //     return Object.entries(productObject).map(([key, item]) => ({
    //         category_id: key,
    //         ...item,
    //     }));
    // }, [category_id, selectedSubCat]);

    const openModal = (item: Product) => {
        setSelectedItem(item);  // 👈 pass data here
        setPriceVisible(true);
    };

    const handleSelectSubCategory = (subCatId: string) => {
        if (selectedSubCat !== subCatId) {
            setSelectedSubCat(subCatId);
        }
    };

    useEffect(() => {
        fetchSubCategories();
        // productListRef.current?.scrollToOffset({ offset: 0, animated: false });
    }, [selectedSubCat]);

    const SubCategoryItem = React.memo(({ item, onPress, isSelected }: any) => (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleSelectSubCategory(item.subcategory_id)}
            style={[
                styles.subCategoryTO,
                isSelected && styles.selectedSubCategoryTO,
            ]}
        >
            <Image style={styles.subCategoryThumbnail} source={{ uri: item.thumbnail_url }} />
            <Text numberOfLines={2} style={styles.subCategoryNameText}>
                {item.subcategory_name}
            </Text>
        </TouchableOpacity>
    ));

    const ProductItem = React.memo(({ item, onPress }: any) => (
        <TouchableOpacity style={styles.productContainer} onPress={onPress}>
            <Image style={styles.productThumbnail} source={{ uri: item.image_path_url }} />
            <TouchableOpacity
                style={styles.addProductIcon}
                // onPress={() => openModal({
                //     product_name: item.product_name,
                //     image_path_url: item.image_path_url + "image_thumbnail.png",
                //     price1: "100",
                //     price2: "200",
                // })}>
            >
                <Entypo name="plus" size={20} color="black" />
            </TouchableOpacity>
            <Text numberOfLines={2} style={styles.productHeader}>
                {item.product_name}
            </Text>
            <Text numberOfLines={2} style={styles.productSubHeader}>
                Product details in gray and two lines
            </Text>
            <View style={styles.productPriceConatiner}>
                <Text style={styles.productSellingPriceText}>₹100</Text>
                <Text style={styles.productOriginalPriceText}>₹125</Text>
            </View>
        </TouchableOpacity>
    ));


    const renderSubCategory = useCallback(
        ({ item }: any) => (
            <SubCategoryItem
                item={item}
                isSelected={item.subcategory_id === selectedSubCat}
                onPress={() => setSelectedSubCat(item.subcategory_id)}
            />
        ),
        [selectedSubCat]
    );

    const renderProduct = useCallback(
        ({ item }: any) => (
            <ProductItem
                item={item}
            />
        ),
        []
    );

    return (
        <View style={{ flex: 1 }}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={32} color="black" />
                </TouchableOpacity>
                <Text style={styles.catergoryHeading}>{category_name}</Text>
                <TouchableOpacity style={styles.searchIcon}>
                    <FontAwesome name="search" size={24} color="#353535" />
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <FlatList
                    data={subCategoryData}
                    renderItem={renderSubCategory}
                    keyExtractor={(item) => item.subcategory_id.toString()}
                    numColumns={1}
                    extraData={selectedSubCat}
                    style={styles.subCategoryFlatList}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    windowSize={5}
                    removeClippedSubviews
                />
                <FlatList
                    // ref={productListRef}
                    data={productData}
                    renderItem={renderProduct}
                    keyExtractor={(item) => item.product_id.toString()}
                    numColumns={2}
                    style={{ marginLeft: 0, marginTop: 20, backgroundColor: 'pink', }}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    windowSize={5}
                    removeClippedSubviews
                />
            </View>
            <Modal
                isVisible={visible}
                onBackdropPress={() => setPriceVisible(false)}
                style={styles.bottomModal}
                animationIn="slideInUp"
                animationOut="slideOutDown"
            >
                <View style={styles.modalContent}>
                    <Text style={{ fontWeight: 'bold', fontSize: 20, margin: 5, }} >{selectedItem?.product_name}</Text>
                    <View style={styles.modalPrices}>
                        <Image style={{ width: 90, height: 90 }} source={{ uri: selectedItem?.image_path_url }} />
                        {/* <Text>{selectedItem?.price1} x 2</Text>
                        <Text>{selectedItem?.price1}</Text> */}

                    </View>
                    <View style={styles.modalPrices}>
                        <Image style={{ width: 90, height: 90 }} source={{ uri: selectedItem?.image_path_url }} />
                        {/* <Text>{selectedItem?.price2}</Text> */}
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default subCategory

const styles = StyleSheet.create({
    subCategoryFlatList: {
        marginTop: 20,
        paddingRight: 10,
        width: 70,
        backgroundColor: 'orange',
        opacity: 90,
    },
    subCategoryTO: {
        // backgroundColor: 'blue',
        marginTop: 8,
        width: 75,
        marginLeft: 8,
        height: 125,
        borderRadius: 10,
        overflow: 'hidden',
        alignContent: 'center',
        justifyContent: 'center',
        // borderWidth : 1,
        // borderColor : 'red',
    },
    selectedSubCategoryTO: {
        borderColor: "#bd673c",
        borderWidth: 1,
        backgroundColor: "#bd673c",
        opacity: 90,
    },
    subCategoryThumbnail: {
        width: '100%',
        height: '80%',
        // justifyContent: 'center',
        // alignSelf: 'center',
        // alignContent: 'center',
    },
    subCategoryNameText: {
        marginLeft: 5,
        fontWeight: 'bold',
        fontSize: 12,
        alignSelf: 'center',
    },
    productContainer: {
        margin: 10,
        // backgroundColor: 'red',
        width: 120, // adjust as needed
        height: 270,
        borderRadius: 15,
        borderColor: 'grey',
        borderWidth: 1,
        overflow: 'hidden',
    },
    productThumbnail: {
        width: '100%', // adjust as needed
        height: 150,
        borderRadius: 15,
        backgroundColor: "#7C7C7E",
    },
    productHeader: {
        fontWeight: 'bold',
        fontSize: 12,
        alignSelf: 'center',
        marginLeft: 2,
        marginTop: 8,
    },
    productSubHeader: {
        fontWeight: 'medium',
        fontSize: 10,
        alignSelf: 'center',
        marginLeft: 2,
        marginTop: 8,
        color: 'grey',
    },
    productPriceConatiner: {
        marginTop: 6,
        flexDirection: 'row',
        alignItems: 'center',
    },
    productSellingPriceText: {
        marginLeft: 6,
        fontWeight: 'bold',
        fontSize: 22,
    },
    productOriginalPriceText: {
        marginLeft: 4,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        color: 'grey',
    },
    addProductIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        width: 30,
        height: 30,
        top: 2,
        right: 2,
        borderRadius: 10,
        backgroundColor: '#57b5b0',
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
        fontSize: 20,
        fontWeight: '600',
        left: 0,
    },
    backButton: {
        position: 'absolute',
        left: 0,
    },
    bottomModal: { justifyContent: 'flex-end', margin: 0 },
    modalContent: {
        backgroundColor: '#fff',
        padding: 20,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    modalPrices: {
        flexDirection: 'row',
        marginTop: 10,
        height: 90,
        width: '100%',
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 15,
        overflow: 'hidden',
    },
    modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    closeModalButton: {
        marginTop: 20,
        backgroundColor: '#FF3B30',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignSelf: 'center',
    },
    closeModalButtonText: { color: '#fff' },
})
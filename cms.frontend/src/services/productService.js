import axiosClient from '../api/axiosClient';

const productService = {

    getHotProducts: () => {
        return axiosClient.get('/Products/hot');
    },
    // 1. Lấy tất cả sản phẩm
    getAllProducts: () => {
        return axiosClient.get('/Products');
    },

    getProductsByCategory: (categoryId) => {
        return axiosClient.get(`/Products/categoryproduct/${categoryId}`);
    },
    // 3. Lấy sản phẩm chi tiết theo ID
    getProductById: (id) => {
        return axiosClient.get(`/Products/${id}`);
    },
    searchProducts: (keyword) => {
        return axiosClient.get(`/Products/search?keyword=${encodeURIComponent(keyword)}`);
    },
    filterProducts: (categoryId, min, max) => {
        return axiosClient.get(
            `/Products/filter?categoryId=${categoryId ?? ""}&min=${min}&max=${max}`
        );
    },
    getLatestProducts: () => {
        return axiosClient.get("/Products/latest");
    },

};

export default productService;
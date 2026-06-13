import axios from "axios";
import { API_URL } from "../enviroments/enviroments";
import { API_ENDPOINT } from "../config/api-endpont.config";

export class ProductService {

    list() {
        return axios.get(`${API_URL}${API_ENDPOINT.PRODUCTS}`);
    }

    getById(id) {
        return axios.get(`${API_URL}${API_ENDPOINT.PRODUCTS}/${id}`);
    }

    create(data) {
        return axios.post(`${API_URL}${API_ENDPOINT.PRODUCTS}`, data);
    }

    update(id, data) {
        return axios.patch(`${API_URL}${API_ENDPOINT.PRODUCTS}/${id}`, data);
    }

    delete(id) {
        return axios.delete(`${API_URL}${API_ENDPOINT.PRODUCTS}/${id}`);
    }
}
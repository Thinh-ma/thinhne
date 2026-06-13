import axios from "axios";
// import { API_URL } from "../environments/environment";
// import { API_ENDPOINT } from "../config/api-endpoint.config";
import { API_URL } from "../enviroments/enviroments";
import { API_ENDPOINT } from "../config/api-endpont.config";
export class CategoryService {

    list() {
        // return axios.get('http://localhost:3000/categories');
        return axios.get(API_URL + API_ENDPOINT.CATEGORIES);
    }
    getById(id) {
        return axios.get(API_URL + API_ENDPOINT.CATEGORIES + '/' + id);
    }
    create(data) {
        return axios.post(API_URL + API_ENDPOINT.CATEGORIES, data);
    }
    update(id, data) {
        return axios.patch(API_URL + API_ENDPOINT.CATEGORIES + '/' + id, data);
    }
    delete(id) {
        return axios.delete(API_URL + API_ENDPOINT.CATEGORIES + '/' + id);
    }
}
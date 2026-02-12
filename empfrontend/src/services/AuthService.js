import axios from 'axios';

// The URL of your Spring Boot Backend
const API_URL = "http://localhost:8080/auth";

class AuthService {
    login(email, password) {
        // This sends the "POST" request that your AuthController is waiting for
        return axios.post(`${API_URL}/login`, {
            email,
            password
        });
    }
}

export default new AuthService();
import axios from "axios";

const api = axios.create({
  baseURL: "http://163.176.231.117:8080",
});

export default api;

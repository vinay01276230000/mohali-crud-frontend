import axios from "axios";

const BASE_URL = "http://localhost:7988/api/users";

export const getUsersApi = () =>
  axios.get(`${BASE_URL}/getUser`);

export const addUserApi = (data) =>
  axios.post(`${BASE_URL}/addUser`, data);

export const updateUserApi = (id, data) =>
  axios.put(`${BASE_URL}/updateUser/${id}`, data);

export const deleteUserApi = (id) =>
  axios.delete(`${BASE_URL}/deleteUser/${id}`);

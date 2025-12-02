import axios from "axios";

const API_URL = import.meta.env.VITE_REACT_APP_URL;

export const getCategory = async () => {
  const res = await axios.get(`${API_URL}/api/Category/GetAllCategories`);
  return res.data;
};

export const getCategories = async () => {
  const res = await axios.get(`${API_URL}/api/Category/GetDropdownCategory`);
  return res.data.result;
};

export const addCategory = async (category: any) => {
  const res = await axios.post(`${API_URL}/api/Category/add`, category);
  return res.data;
};



export const uploadDishImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(`${API_URL}/api/Dish/image`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.imageUrl;
};
import axios from "axios";

const API_URL = import.meta.env.VITE_REACT_APP_URL;

export const getDishes = async () => {
  const res = await axios.get(`${API_URL}/api/Dish/GetAllDishes`);
  return res.data;
};

export const addDish = async (dish: any) => {
  const res = await axios.post(`${API_URL}/api/Dish/add`, dish);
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
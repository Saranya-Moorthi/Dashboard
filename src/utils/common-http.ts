import axios,{AxiosResponse} from 'axios';
import dayjs from 'dayjs';
//import type { AxiosResponse } from 'axios/index';


export const http_post_method = async <T = any>(
  endpoint: string,
  body?: any
): Promise<AxiosResponse<T>> => {
  const instance = axios.create();

  try {
    const response = await instance.post<T>(
      `${import.meta.env.VITE_REACT_APP_URL}${endpoint}`,
      body,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionStorage.getItem('access_token')}`,
        },
      }
    );

    return response;
  } catch (error: any) {
    if (!error.response) {
      throw new Error(error.message || 'Network error');
    }
    return error.response;
  }
};

type QueryParams = Record<string, string | number | boolean | Date | undefined>;

export const http_get_method = async <T = any>(
  endpoint: string,
  param?: QueryParams
): Promise<AxiosResponse<T>> => {
  const formattedParams: Record<string, string | number | boolean | undefined> = {};

  if (param) {
    for (const key in param) {
      const value = param[key];
      formattedParams[key] =
        value instanceof Date ? dayjs(value).format('YYYY-MM-DD HH:mm:ss') : value;
    }
  }

  const instance = axios.create({});

  try {
    const response = await instance.get<T>(`${import.meta.env.VITE_REACT_APP_URL}${endpoint}`, {
      params: formattedParams,
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('access_token')}`,
      },
    });

    return response;
  } catch (error: any) {
    if (!error.response) {
      throw new Error(error.message || 'Network error');
    }
    return error.response;
  }
};

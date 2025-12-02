import { http_post_method} from '../utils/common-http'; // adjust path if needed

export interface LoginResponse {
  success: boolean;
  token?: string;
  message?: string;
  data?: any; // Replace `any` with your user type if known
}

/**
 * Validate login credentials
 */
export const ValidateLogin = async (
  email: string,
  password: string
): Promise<LoginResponse | null> => {
  try {
    const response = await http_post_method<LoginResponse>('api/Auth/validateuser', {
      email,
      password
    });

    if (response && response.data) {
      return response.data;
    }

    return null;
  } catch (error) {
    console.error('Error validating login:', error);
    return null;
  }
};
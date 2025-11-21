import axios from "axios";
import { getSession, signOut } from "next-auth/react";
import https from "https";
const ApiClient = () => {
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
  const instance = axios.create({
    baseURL,
  });
  instance.interceptors.request.use(async (request) => {
    const session = await getSession();
    const httpsAgent = new https.Agent({
      rejectUnauthorized: false,
    });
    if (session) {
      request.headers["x-access-token"] = session?.user?.accessToken || "";
    }
    request.headers["httpsAgent"] = httpsAgent;
    return request;
  });
  instance.interceptors.response.use(
     (response) => {
      if (response.data.errorCode == 601) {
        signOut();
        return Promise.reject(response.data);
      }
      return response.data;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  return instance;
};
export default ApiClient();

import { axiosClient } from "../AxiosClient";

export const Todo = {
  create(data: any) {
    const url = "todos";
    return axiosClient.post(url, data);
  },
   get() {
    const url = "todos";
    return axiosClient.get(url);
  },
};

import { axiosClient } from "../AxiosClient";

export const Todo = {
  async create(data: any) {
    await new Promise((res) => setTimeout(res , 1500))
    const url = "todos";
    return axiosClient.post(url, data);
  },
  get() {
    const url = "todos";
    return axiosClient.get(url);
  },
};

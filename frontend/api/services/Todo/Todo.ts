import { axiosClient } from "../AxiosClient";

export const Todo = {
  async create(data: any) {
    await new Promise((res) => setTimeout(res, 1500));
    const url = "todos";
    return axiosClient.post(url, data);
  },
  async get() {
    await new Promise((res) => setTimeout(res , 100))
    const url = "todos";
    return axiosClient.get(url);
  },
  async update(id: any, data: any) {
    await new Promise((res) => setTimeout(res, 1500));
    const url = `todos/${id}`;
    return axiosClient.put(url, data);
  },
  async delete(id: any) {
    await new Promise((res) => setTimeout(res, 1500));
    const url = `todos/${id}`;
    return axiosClient.delete(url);
  },
};

import axios from "axios";
import { setAxiosInstance } from "@qnx/composables";

export const _axios = axios.create({
  baseURL: "https://api.yatendra.online/api/",
});

setAxiosInstance(_axios);

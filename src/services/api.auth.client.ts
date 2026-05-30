import { api } from "./api";
type UserType = {
  gender: string;

  name: {
    title: string;
    first: string;
    last: string;
  };

  location: {
    street: {
      number: number;
      name: string;
    };

    city: string;
    state: string;
    country: string;

    postcode: number | string;

    coordinates: {
      latitude: string;
      longitude: string;
    };

    timezone: {
      offset: string;
      description: string;
    };
  };

  email: string;

  login: {
    uuid: string;
    username: string;
    password: string;
    salt: string;
    md5: string;
    sha1: string;
    sha256: string;
  };

  dob: {
    date: string;
    age: number;
  };

  registered: {
    date: string;
    age: number;
  };

  phone: string;
  cell: string;

  id: number;

  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };

  nat: string;
};

type ApiResponse = {
  statusCode: number;

  data: {
    page: number;
    limit: number;
    totalPages: number;

    previousPage: boolean;
    nextPage: boolean;

    totalItems: number;
    currentPageItems: number;

    data: UserType[];
  };

  message: string;
  success: boolean;
};
const authClient = {
  async getUsers() {
    const { data } = await api.get<ApiResponse>("/public/randomusers");
    console.log("Data samrat ji ka data");

    console.log(data);

    return data;
  },
};

export default authClient;

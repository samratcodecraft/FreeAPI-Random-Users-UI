import { useEffect, useState } from "react";
import authClient from "./services/api.auth.client";
import "./App.css";
import { Card } from "./components/Card/Card";
export type User = {
  id: number;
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
  nat: string;

  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
};
const App = () => {
  const [Users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await authClient.getUsers();
      if (response.success) {
        setUsers(response.data.data);
        console.log(response.data.data);
      }
    };
    fetchData();
  }, []);
  return (
    <>
      <div className="card-container">
        {Users?.map((user) => {
          return <Card user={user} />;
          //   if (user.id === 10) {

          //   }
        })}
      </div>
    </>
  );
};

export default App;

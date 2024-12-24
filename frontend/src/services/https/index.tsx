import { LocationInterface } from "../../interfaces/InterfaceFull";
import { SignInInterface } from "../../interfaces/SignIn";
import axios from "axios";

const apiUrl = "http://localhost:8000";
const Authorization = localStorage.getItem("token");
const Bearer = localStorage.getItem("token_type");


const requestOptions = {

  headers: {
    "Content-Type": "application/json",
    Authorization: `${Bearer} ${Authorization}`,
  },

};


async function SignIn(data: SignInInterface) {

  return await axios

    .post(`${apiUrl}/signin`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllLocation() {

  return await axios

    .get(`${apiUrl}/location`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function GetLocationById(id: string) {

  return await axios

    .get(`${apiUrl}/location/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllLocationStatus() {

  return await axios

    .get(`${apiUrl}/locationstatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function CreateLocation(data: LocationInterface) {
  return await axios
    .post(`${apiUrl}/location`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetAllWarehouses() {

  return await axios

    .get(`${apiUrl}/warehouses`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


export {

  SignIn,
  GetAllLocation,
  GetLocationById,
  GetAllLocationStatus,
  CreateLocation,
  GetAllWarehouses,
};


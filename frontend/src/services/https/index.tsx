import { EmployeeInterface, CustomerInterface, LocationInterface, WarehousesInterface, ProductLocationInterface, SupplierInterface, OrderInterface, InventoryCountsInterface, OrderSaveInterface, ShipmentInterface, ProductInterface, TransactionInterface } from "../../interfaces/InterfaceFull";

import { SignInInterface } from "../../interfaces/SignIn";
import axios from "axios";

// const apiUrl = "https://api.clung.online";
const apiUrl = "http://localhost:8080";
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

async function ChangePasswordEmployee(email: string, newPassword: string) {
  try {
    const token = localStorage.getItem('token');
    console.log(token);
    const response = await axios.post(`${apiUrl}/employee/change-password`, {
      Email: email,
      NewPassword: newPassword,
    }, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `${Bearer} ${Authorization}`,
      }
    });
    return response.data;
  } catch (error: any) {
    return error.response ? error.response.data : { error: "An unknown error occurred" };
  }
}

async function ChangePasswordCustomer(email: string, newPassword: string) {
  try {
    const token = localStorage.getItem('token');
    console.log(token);
    const response = await axios.post(`${apiUrl}/customer/change-password`, {
      Email: email,
      NewPassword: newPassword,
    }, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `${Bearer} ${Authorization}`,
      }
    });
    return response.data;
  } catch (error: any) {
    return error.response ? error.response.data : { error: "An unknown error occurred" };
  }
}

//------------Shipment----------//
async function CreateShipment(data: ShipmentInterface) {
  return await axios
    .post(`${apiUrl}/createshipment`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetAllShipment() {

  return await axios

    .get(`${apiUrl}/shipment`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetOrderByShipmentId(id: string) {

  return await axios

    .get(`${apiUrl}/shipmentorder/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetShipmentLatest() {

  return await axios

    .get(`${apiUrl}/shipmentlatest`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetShipmentStatus() {

  return await axios

    .get(`${apiUrl}/shipmentstatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}
async function GetOrderWithNoShipment() {

  return await axios

    .get(`${apiUrl}/shipmentorder`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function UpdateStatusByShipmentId(id: string, data: ShipmentInterface) {
  console.log("Payload sent to API: ", data);
  try {
    const res = await axios.put(`${apiUrl}/shipmentstatus/${id}`, data, requestOptions);
    return res;
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      console.error("Error response from API:", e.response);
      return e.response;
    } else {
      console.error("Error:", e);
      throw new Error("An error occurred while updating the order status.");
    }
  }
}

async function DeleteShipmentById(id: string) {

  return await axios

    .delete(`${apiUrl}/shipment/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

//------------Order----------//

async function CreateOrder(data: OrderInterface) {
  return await axios
    .post(`${apiUrl}/order`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetAllOrder() {

  return await axios

    .get(`${apiUrl}/order`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetOrderById(id: string) {

  return await axios

    .get(`${apiUrl}/order/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetOrderLatest() {

  return await axios

    .get(`${apiUrl}/orderlatest`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllProductOrder() {

  return await axios

    .get(`${apiUrl}/productorder`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllCustomerOrder() {

  return await axios

    .get(`${apiUrl}/customerorder`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetOrderStatus() {

  return await axios

    .get(`${apiUrl}/orderstatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function UpdateOrderItemByOrderId(id: string, data: OrderSaveInterface) {
  return await axios
    .put(`${apiUrl}/orderitem/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateStatusByOrderId(id: string, data: OrderInterface) {
  console.log("Payload sent to API: ", data);
  try {

    const res = await axios.put(`${apiUrl}/orderstatus/${id}`, data, requestOptions);
    return res;
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      console.error("Error response from API:", e.response);
      return e.response;
    } else {
      console.error("Error:", e);
      throw new Error("An error occurred while updating the order status.");
    }
  }
}

async function DeleteOrderById(id: string) {

  return await axios

    .delete(`${apiUrl}/order/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

//------------Location----------//

async function GetAllLocation() {

  return await axios

    .get(`${apiUrl}/location`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllProductLocation() {

  return await axios

    .get(`${apiUrl}/productlocation`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetLocationById(id: string) {

  return await axios

    .get(`${apiUrl}/location/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetProductLocationByLocationId(id: string) {

  return await axios

    .get(`${apiUrl}/productlocation/${id}`, requestOptions)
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

async function CreateProductLocation(data: ProductLocationInterface) {
  return await axios
    .post(`${apiUrl}/productlocation`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateLocationById(id: string, data: LocationInterface) {
  return await axios
    .put(`${apiUrl}/location/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateProductLocationByLocationId(id: string, data: ProductLocationInterface) {
  return await axios
    .put(`${apiUrl}/productlocation/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteLocationById(id: string) {

  return await axios

    .delete(`${apiUrl}/location/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function DeleteProductLocationByLocationId(id: string) {

  return await axios

    .delete(`${apiUrl}/productlocation/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllZone() {

  return await axios

    .get(`${apiUrl}/zone`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}
//------------Supplier----------//

async function GetAllSupplier() {

  return await axios

    .get(`${apiUrl}/supplier`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}
async function GetSupplierById(id: string) {

  return await axios

    .get(`${apiUrl}/supplier/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}
async function CreateSupplier(data: SupplierInterface) {
  return await axios
    .post(`${apiUrl}/supplier`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
async function UpdateSupplierById(id: string, data: SupplierInterface) {
  return await axios
    .put(`${apiUrl}/supplier/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
async function DeleteSupplierById(id: string) {

  return await axios

    .delete(`${apiUrl}/supplier/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

//------------Category----------//
async function GetCategory() {

  return await axios

    .get(`${apiUrl}/category`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


//------------Product----------//

async function GetAllProduct() {

  return await axios

    .get(`${apiUrl}/product`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}
async function UpdateProduct(id: string, data: ProductInterface) {
  return await axios
    .put(`${apiUrl}/product/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((err) => err.response);
}

async function GetProductByID(id: string) {
  return await axios
    .get(`${apiUrl}/product/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateProduct(data: ProductInterface) {
  return await axios
    .post(`${apiUrl}/product`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteProductById(id: string) {
  return await axios
    .delete(`${apiUrl}/product/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
//------------Trasaction----------//
async function GetAllTransaction() {

  return await axios

    .get(`${apiUrl}/transaction`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetTransactionType() {

  return await axios

    .get(`${apiUrl}/transactiontype`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateTransaction(data: TransactionInterface) {
  return await axios
    .post(`${apiUrl}/transaction`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetTransactionByID(id: string) {
  return await axios
    .get(`${apiUrl}/transaction/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateTransaction(id: string, data: TransactionInterface) {
  return await axios
    .put(`${apiUrl}/transaction/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
//------------warehouse----------//

async function GetProvince() {
  return await axios
    .get(`${apiUrl}/provinces`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetWarehouseTypes() {
  return await axios
    .get(`${apiUrl}/warehouseTypes`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetWarehouseStatuses() {
  return await axios
    .get(`${apiUrl}/warehouseStatuses`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetWarehouses() {
  return await axios
    .get(`${apiUrl}/warehouses`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetWarehousesById(id: string) {
  return await axios
    .get(`${apiUrl}/warehouse/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateWarehousesById(id: string, data: WarehousesInterface) {
  return await axios
    .put(`${apiUrl}/warehouse/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteWarehousesById(id: string) {
  return await axios
    .delete(`${apiUrl}/warehouse/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateWarehouse(data: WarehousesInterface) {
  return await axios
    .post(`${apiUrl}/warehouses-create`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateInventoryCounts(data: InventoryCountsInterface) {
  return await axios
    .post(`${apiUrl}/count-create`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
async function GetCounts() {
  return await axios
    .get(`${apiUrl}/counts`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetCountsById(id: string) {
  return await axios
    .get(`${apiUrl}/count/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateCountsById(id: string, data: InventoryCountsInterface) {
  return await axios
    .put(`${apiUrl}/count/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetAvailableProducts() {
  return await axios
    .get(`${apiUrl}/available-product`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetAvailableWarehouses() {
  return await axios
    .get(`${apiUrl}/available-warehouses`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteCountsById(id: string) {
  return await axios
    .delete(`${apiUrl}/counts/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

//------------Employee----------//

async function GetAllEmployees() {

  return await axios

    .get(`${apiUrl}/users`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function GetEmployeesById(id: string) {

  return await axios

    .get(`${apiUrl}/user/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function UpdateEmployeeById(id: string, data: EmployeeInterface) {

  return await axios

    .put(`${apiUrl}/user/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function DeleteEmployeeById(id: string) {

  return await axios

    .delete(`${apiUrl}/user/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function CreateEmployee(data: EmployeeInterface) {

  return await axios

    .post(`${apiUrl}/signup_employee`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

//------------Customer----------//
async function CreateCustomer(data: CustomerInterface) {

  return await axios

    .post(`${apiUrl}/customer`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

async function GetAllCustomers() {

  return await axios

    .get(`${apiUrl}/customers`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function GetCustomersById(id: string) {

  return await axios

    .get(`${apiUrl}/customer/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function UpdateCustomersById(id: string, data: CustomerInterface) {

  return await axios

    .put(`${apiUrl}/customer/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


async function DeleteCustomersById(id: string) {

  return await axios

    .delete(`${apiUrl}/customer/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}



//------------Gender----------//
async function GetGender() {

  return await axios

    .get(`${apiUrl}/genders`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}


//------------Positions----------//
async function GetPositions() {

  return await axios

    .get(`${apiUrl}/positions`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);

}

export {

  SignIn,
  ChangePasswordEmployee,
  ChangePasswordCustomer,
  GetAllLocation,
  GetAllProductLocation,
  GetLocationById,
  GetProductLocationByLocationId,
  GetAllLocationStatus,
  CreateLocation,
  CreateProductLocation,
  UpdateLocationById,
  UpdateProductLocationByLocationId,
  DeleteLocationById,
  DeleteProductLocationByLocationId,
  GetAllZone,

  GetAllSupplier,
  GetSupplierById,
  CreateSupplier,
  UpdateSupplierById,
  DeleteSupplierById,

  GetCategory,
  GetAllProduct,
  UpdateProduct,
  GetProductByID,
  CreateProduct,
  DeleteProductById,

  GetTransactionType,
  GetAllTransaction,
  CreateTransaction,
  GetTransactionByID,
  UpdateTransaction,

  GetProvince,
  GetWarehouseTypes,
  GetWarehouseStatuses,
  GetWarehouses,
  GetWarehousesById,
  UpdateWarehousesById,
  DeleteWarehousesById,
  CreateWarehouse,

  CreateInventoryCounts,
  GetCounts,
  GetAvailableProducts,
  DeleteCountsById,
  GetCountsById,
  UpdateCountsById,
  GetAvailableWarehouses,

  GetAllOrder,
  GetOrderStatus,
  GetAllProductOrder,
  GetAllCustomerOrder,
  CreateOrder,
  GetOrderLatest,
  GetOrderById,
  UpdateOrderItemByOrderId,
  UpdateStatusByOrderId,
  DeleteOrderById,

  GetAllShipment,
  GetShipmentStatus,
  GetShipmentLatest,
  GetOrderByShipmentId,
  GetOrderWithNoShipment,
  CreateShipment,
  UpdateStatusByShipmentId,
  DeleteShipmentById,

  GetGender,
  GetPositions,
  GetAllEmployees,
  GetEmployeesById,
  UpdateEmployeeById,
  DeleteEmployeeById,
  CreateEmployee,
  CreateCustomer,
  GetAllCustomers,
  GetCustomersById,
  UpdateCustomersById,
  DeleteCustomersById,
};


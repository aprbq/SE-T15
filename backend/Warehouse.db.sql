BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "bills" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"amount"	real,
	"order_id"	integer,
	"customer_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_customers_bill" FOREIGN KEY("customer_id") REFERENCES "customers"("id"),
	CONSTRAINT "fk_bills_order" FOREIGN KEY("order_id") REFERENCES "orders"("id")
);
CREATE TABLE IF NOT EXISTS "categories" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"name_category"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "customers" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"first_name"	text NOT NULL,
	"last_name"	text NOT NULL,
	"avatar"	longtext,
	"number"	text,
	"email"	text,
	"password"	text NOT NULL,
	"address"	text NOT NULL,
	"gender_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_customers_gender" FOREIGN KEY("gender_id") REFERENCES "genders"("id")
);
CREATE TABLE IF NOT EXISTS "employees" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"e_first_name"	text NOT NULL,
	"e_last_name"	text NOT NULL,
	"avatar"	longtext,
	"number"	text,
	"email"	text,
	"password"	text NOT NULL,
	"address"	text NOT NULL,
	"start_date"	datetime NOT NULL,
	"access_level"	text NOT NULL,
	"gender_id"	integer,
	"position_id"	integer,
	"warehouse_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_genders_employees" FOREIGN KEY("gender_id") REFERENCES "genders"("id"),
	CONSTRAINT "fk_positions_employees" FOREIGN KEY("position_id") REFERENCES "positions"("id"),
	CONSTRAINT "fk_warehouses_employees" FOREIGN KEY("warehouse_id") REFERENCES "warehouses"("id")
);
CREATE TABLE IF NOT EXISTS "genders" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"gender"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "inventory_counts" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"product_id"	integer,
	"warehouse_id"	integer,
	"counted_quantity"	integer,
	"remark"	text,
	"transaction_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_inventory_counts_product_name" FOREIGN KEY("product_id") REFERENCES "products"("id"),
	CONSTRAINT "fk_inventory_counts_transaction" FOREIGN KEY("transaction_id") REFERENCES "transactions"("id"),
	CONSTRAINT "fk_inventory_counts_warehouse_name" FOREIGN KEY("warehouse_id") REFERENCES "warehouses"("id")
);
CREATE TABLE IF NOT EXISTS "location_statuses" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"status_name"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "locations" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"shelf"	integer,
	"block"	integer,
	"warehouses_id"	integer,
	"zone_id"	integer,
	"location_status_id"	integer,
	"employee_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_employees_location" FOREIGN KEY("employee_id") REFERENCES "employees"("id"),
	CONSTRAINT "fk_location_statuses_location" FOREIGN KEY("location_status_id") REFERENCES "location_statuses"("id"),
	CONSTRAINT "fk_warehouses_location" FOREIGN KEY("warehouses_id") REFERENCES "warehouses"("id"),
	CONSTRAINT "fk_zones_location" FOREIGN KEY("zone_id") REFERENCES "zones"("id")
);
CREATE TABLE IF NOT EXISTS "order_items" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"quantity"	integer,
	"price"	real,
	"order_id"	integer,
	"product_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_orders_order_item" FOREIGN KEY("order_id") REFERENCES "orders"("id"),
	CONSTRAINT "fk_products_order_item" FOREIGN KEY("product_id") REFERENCES "products"("id")
);
CREATE TABLE IF NOT EXISTS "order_statuses" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"order_name"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "orders" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"number"	text,
	"price"	real,
	"order_status_id"	integer,
	"employee_id"	integer,
	"shipment_id"	integer DEFAULT NULL,
	"customer_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_customers_order" FOREIGN KEY("customer_id") REFERENCES "customers"("id"),
	CONSTRAINT "fk_employees_order" FOREIGN KEY("employee_id") REFERENCES "employees"("id"),
	CONSTRAINT "fk_order_statuses_order" FOREIGN KEY("order_status_id") REFERENCES "order_statuses"("id"),
	CONSTRAINT "fk_shipments_order" FOREIGN KEY("shipment_id") REFERENCES "shipments"("id")
);
CREATE TABLE IF NOT EXISTS "positions" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"position"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "product_locations" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"quantity"	integer,
	"location_id"	integer,
	"product_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_locations_product_location" FOREIGN KEY("location_id") REFERENCES "locations"("id"),
	CONSTRAINT "fk_products_product_location" FOREIGN KEY("product_id") REFERENCES "products"("id")
);
CREATE TABLE IF NOT EXISTS "products" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"product_name"	text NOT NULL,
	"product_price"	real NOT NULL,
	"category_id"	integer,
	"employee_id"	integer,
	"supplier_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_categories_product" FOREIGN KEY("category_id") REFERENCES "categories"("id"),
	CONSTRAINT "fk_employees_product" FOREIGN KEY("employee_id") REFERENCES "employees"("id"),
	CONSTRAINT "fk_suppliers_product" FOREIGN KEY("supplier_id") REFERENCES "suppliers"("id")
);
CREATE TABLE IF NOT EXISTS "provinces" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"province"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "ship_statuses" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"ship_name"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "shipments" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"number"	text,
	"delivery_date"	datetime,
	"quantity"	integer,
	"ship_status_id"	integer,
	"employee_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_employees_shipment" FOREIGN KEY("employee_id") REFERENCES "employees"("id"),
	CONSTRAINT "fk_ship_statuses_shipment" FOREIGN KEY("ship_status_id") REFERENCES "ship_statuses"("id")
);
CREATE TABLE IF NOT EXISTS "suppliers" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"supplier_name"	text,
	"contact_name"	text,
	"supplier_address"	text,
	"supplier_tel"	text,
	"supplier_email"	text,
	"employee_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_employees_supplier" FOREIGN KEY("employee_id") REFERENCES "employees"("id")
);
CREATE TABLE IF NOT EXISTS "transaction_types" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"transaction_type_name"	text NOT NULL,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "uni_transaction_types_transaction_type_name" UNIQUE("transaction_type_name")
);
CREATE TABLE IF NOT EXISTS "transactions" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"quantity"	integer NOT NULL,
	"transaction_date"	datetime NOT NULL,
	"product_id"	integer,
	"employee_id"	integer,
	"transaction_type_id"	integer NOT NULL,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "fk_employees_trasaction" FOREIGN KEY("employee_id") REFERENCES "employees"("id"),
	CONSTRAINT "fk_products_trasaction" FOREIGN KEY("product_id") REFERENCES "products"("id"),
	CONSTRAINT "fk_transaction_types_transactions" FOREIGN KEY("transaction_type_id") REFERENCES "transaction_types"("id")
);
CREATE TABLE IF NOT EXISTS "warehouse_statuses" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"warehouse_status"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "warehouse_types" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"warehouse_type"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "warehouses" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"warehouse_name"	text NOT NULL,
	"capacity"	real,
	"address"	text,
	"zipcode"	text,
	"province_id"	integer,
	"warehouse_type_id"	integer,
	"warehouse_status_id"	integer,
	PRIMARY KEY("id" AUTOINCREMENT),
	CONSTRAINT "uni_warehouses_warehouse_name" UNIQUE("warehouse_name"),
	CONSTRAINT "fk_warehouses_province" FOREIGN KEY("province_id") REFERENCES "provinces"("id"),
	CONSTRAINT "fk_warehouses_warehouse_status" FOREIGN KEY("warehouse_status_id") REFERENCES "warehouse_statuses"("id"),
	CONSTRAINT "fk_warehouses_warehouse_type" FOREIGN KEY("warehouse_type_id") REFERENCES "warehouse_types"("id")
);
CREATE TABLE IF NOT EXISTS "zones" (
	"id"	integer,
	"created_at"	datetime,
	"updated_at"	datetime,
	"deleted_at"	datetime,
	"zone_name"	text,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE INDEX IF NOT EXISTS "idx_bills_deleted_at" ON "bills" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_categories_deleted_at" ON "categories" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_customers_deleted_at" ON "customers" (
	"deleted_at"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_customers_email" ON "customers" (
	"email"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_customers_number" ON "customers" (
	"number"
);
CREATE INDEX IF NOT EXISTS "idx_employees_deleted_at" ON "employees" (
	"deleted_at"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_employees_email" ON "employees" (
	"email"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_employees_number" ON "employees" (
	"number"
);
CREATE INDEX IF NOT EXISTS "idx_genders_deleted_at" ON "genders" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_inventory_counts_deleted_at" ON "inventory_counts" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_location_statuses_deleted_at" ON "location_statuses" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_locations_deleted_at" ON "locations" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_order_items_deleted_at" ON "order_items" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_order_statuses_deleted_at" ON "order_statuses" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_orders_deleted_at" ON "orders" (
	"deleted_at"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_orders_number" ON "orders" (
	"number"
);
CREATE INDEX IF NOT EXISTS "idx_positions_deleted_at" ON "positions" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_product_locations_deleted_at" ON "product_locations" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_products_deleted_at" ON "products" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_provinces_deleted_at" ON "provinces" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_ship_statuses_deleted_at" ON "ship_statuses" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_shipments_deleted_at" ON "shipments" (
	"deleted_at"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_shipments_number" ON "shipments" (
	"number"
);
CREATE INDEX IF NOT EXISTS "idx_suppliers_deleted_at" ON "suppliers" (
	"deleted_at"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_suppliers_supplier_email" ON "suppliers" (
	"supplier_email"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_suppliers_supplier_name" ON "suppliers" (
	"supplier_name"
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_suppliers_supplier_tel" ON "suppliers" (
	"supplier_tel"
);
CREATE INDEX IF NOT EXISTS "idx_transaction_types_deleted_at" ON "transaction_types" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_transactions_deleted_at" ON "transactions" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_warehouse_statuses_deleted_at" ON "warehouse_statuses" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_warehouse_types_deleted_at" ON "warehouse_types" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_warehouses_deleted_at" ON "warehouses" (
	"deleted_at"
);
CREATE INDEX IF NOT EXISTS "idx_zones_deleted_at" ON "zones" (
	"deleted_at"
);
COMMIT;

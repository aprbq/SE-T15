package config

import (
	"fmt"
	"log"
	"os"
	"path/filepath"
	"time"

	"github.com/sut67/team15/entity"

	"gorm.io/driver/sqlite"

	"gorm.io/gorm"
)

var db *gorm.DB

func DB() *gorm.DB {
	return db
}

func ConnectionDB() {
	database, err := gorm.Open(sqlite.Open("manageprofile.db?cache=shared"), &gorm.Config{})
	if err != nil {
		panic("failed to connect database")
	}
	fmt.Println("connected database")
	db = database
}

func SetupDatabase() {

	db.AutoMigrate(
		//--------warehouse-------//
		&entity.WarehouseStatuses{},
		&entity.Provinces{},
		&entity.WarehouseTypes{},
		&entity.Warehouses{},
		&entity.ShipStatus{},
		&entity.OrderStatus{},
		&entity.Employee{},
		&entity.Genders{},
		&entity.Positions{},
		&entity.LocationStatus{},
		&entity.Location{},
		&entity.ProductLocation{},
		&entity.Zone{},
		&entity.Shipment{},
		&entity.Order{},
		&entity.OrderItem{},
		&entity.Bill{},
		&entity.Trasaction{},
	)

	GenderMale := entity.Genders{Gender: "Male"}
	db.FirstOrCreate(&GenderMale, &entity.Genders{Gender: "Male"})

	GenderFemale := entity.Genders{Gender: "Female"}
	db.FirstOrCreate(&GenderFemale, &entity.Genders{Gender: "Female"})

	positions := []string{"Manager", "A", "B", "C", "D"}
	positionMap := make(map[string]uint)

	for _, pos := range positions {
		position := entity.Positions{Position: pos}
		db.FirstOrCreate(&position, &entity.Positions{Position: pos})
		positionMap[pos] = position.ID
	}

	managerPassword, _ := HashPassword("manager123")
	aPassword, _ := HashPassword("a123456")
	bPassword, _ := HashPassword("b123456")
	cPassword, _ := HashPassword("c123456")
	dPassword, _ := HashPassword("d123456")

	uploadPath := "./uploads/avatars/"
	if err := os.MkdirAll(uploadPath, os.ModePerm); err != nil {
		log.Fatalf("Failed to create upload directory: %v", err)
	}

	defaultAvatar := "pe.png"
	defaultAvatarPath := filepath.Join(uploadPath, defaultAvatar)
	if _, err := os.Stat(defaultAvatarPath); os.IsNotExist(err) {
		err := os.WriteFile(defaultAvatarPath, []byte{}, 0644)
		if err != nil {
			log.Fatalf("Failed to create default avatar file: %v", err)
		}
	}

	employee := []entity.Employee{
		{
			E_FirstName: "John",
			E_LastName:  "Doe",
			Email:       "Manager@gmail.com",
			Number:      "1234567890",
			Password:    managerPassword,
			Avatar:      "/uploads/avatars/" + defaultAvatar,
			Address:     "123 Main St",
			StartDate:   time.Date(2023, 10, 5, 9, 45, 0, 0, time.UTC),
			AccessLevel: "Manager",
			GenderID:    GenderMale.ID,
			PositionID:  positionMap["Manager"],
		},
		{
			E_FirstName: "Jane",
			E_LastName:  "Smith",
			Email:       "A@gmail.com",
			Number:      "0987654321",
			Password:    aPassword,
			Avatar:      "/uploads/avatars/" + defaultAvatar,
			Address:     "456 Elm St",
			StartDate:   time.Date(2023, 10, 5, 9, 45, 0, 0, time.UTC),
			AccessLevel: "A",
			GenderID:    GenderFemale.ID,
			PositionID:  positionMap["A"],
		},
		{
			E_FirstName: "Alice",
			E_LastName:  "Johnson",
			Email:       "B@gmail.com",
			Number:      "1122334455",
			Password:    bPassword,
			Avatar:      "/uploads/avatars/" + defaultAvatar,
			Address:     "789 Pine St",
			StartDate:   time.Date(2023, 10, 5, 9, 45, 0, 0, time.UTC),
			AccessLevel: "B",
			GenderID:    GenderFemale.ID,
			PositionID:  positionMap["B"],
		},
		{
			E_FirstName: "Bob",
			E_LastName:  "Brown",
			Email:       "C@gmail.com",
			Number:      "6677889900",
			Password:    cPassword,
			Avatar:      "/uploads/avatars/" + defaultAvatar,
			Address:     "321 Oak St",
			StartDate:   time.Date(2023, 10, 5, 9, 45, 0, 0, time.UTC),
			AccessLevel: "C",
			GenderID:    GenderMale.ID,
			PositionID:  positionMap["C"],
		},
		{
			E_FirstName: "Eve",
			E_LastName:  "Davis",
			Email:       "D@gmail.com",
			Number:      "4455667788",
			Password:    dPassword,
			Avatar:      "/uploads/avatars/" + defaultAvatar,
			Address:     "654 Maple St",
			StartDate:   time.Date(2023, 10, 5, 9, 45, 0, 0, time.UTC),
			AccessLevel: "D",
			GenderID:    GenderFemale.ID,
			PositionID:  positionMap["D"],
		},
	}
	for _, emp := range employee {
		db.FirstOrCreate(&emp, &entity.Employee{Email: emp.Email})
	}

	//----------------WarehouseType-------------//
	warehouseTypes := []string{"Dry Storage", "Cold Storage", "Hazardous Storage", "Bulk Storage"}
	for _, wType := range warehouseTypes {
		db.FirstOrCreate(&entity.WarehouseTypes{WarehouseType: wType}, &entity.WarehouseTypes{WarehouseType: wType})
	}

	//----------------WarehouseStatus-------------//
	warehouseStatuses := []string{"Available", "Full", "Nearly Full", "Empty"}
	for _, wStatus := range warehouseStatuses {
		db.FirstOrCreate(&entity.WarehouseStatuses{WarehouseStatus: wStatus}, &entity.WarehouseStatuses{WarehouseStatus: wStatus})
	}

	//----------------Provinces-------------//
	provinces := []string{
		"Amnat Charoen", "Ang Thong", "Bangkok", "Bueng Kan", "Buriram",
		"Chachoengsao", "Chainat", "Chaiyaphum", "Chanthaburi", "Chiang Mai",
		"Chiang Rai", "Chonburi", "Chumphon", "Kalasin", "Kamphaeng Phet",
		"Kanchanaburi", "Khon Kaen", "Krabi", "Lampang", "Lamphun",
		"Loei", "Lopburi", "Mae Hong Son", "Maha Sarakham", "Mukdahan",
		"Nakhon Nayok", "Nakhon Pathom", "Nakhon Phanom", "Nakhon Ratchasima", "Nakhon Sawan",
		"Nakhon Si Thammarat", "Nan", "Narathiwat", "Nong Bua Lamphu", "Nong Khai",
		"Nonthaburi", "Pathum Thani", "Pattani", "Phang Nga", "Phatthalung",
		"Phayao", "Phetchabun", "Phetchaburi", "Phichit", "Phitsanulok",
		"Phra Nakhon Si Ayutthaya", "Phrae", "Phuket", "Prachinburi", "Prachuap Khiri Khan",
		"Ranong", "Ratchaburi", "Rayong", "Roi Et", "Sa Kaeo",
		"Sakon Nakhon", "Samut Prakan", "Samut Sakhon", "Samut Songkhram", "Saraburi",
		"Satun", "Sing Buri", "Sisaket", "Songkhla", "Sukhothai",
		"Suphan Buri", "Surin", "Surat Thani", "Tak", "Trang",
		"Trat", "Ubon Ratchathani", "Udon Thani", "Uttaradit", "Uthai Thani",
		"Yala", "Yasothon",
	}

	for _, provinceName := range provinces {
		db.FirstOrCreate(&entity.Provinces{Province: provinceName}, &entity.Provinces{Province: provinceName})
	}

	warehouses := []*entity.Warehouses{
		{
			WarehouseName:     "Warehouse A",
			WarehouseTypeID:   3,
			Capacity:          500.00, // หน่วย: m³ (ลูกบาศก์เมตร)
			WarehouseStatusID: 1,
			Address:           "123/4 Sukhumvit 22, Khlong Tan Nuea, Watthana",
			Zipcode:           "10110",
			ProvinceID:        3,
		},
		{
			WarehouseName:     "Warehouse B",
			WarehouseTypeID:   3,
			Capacity:          1000.00,
			WarehouseStatusID: 2,
			Address:           "456/7 Sukhumvit 55, Khlong Tan Nuea, Watthana",
			Zipcode:           "10200",
			ProvinceID:        3,
		},
		{
			WarehouseName:     "Warehouse C",
			WarehouseTypeID:   4,
			Capacity:          2000.00,
			WarehouseStatusID: 3,
			Address:           "789/8 Sukhumvit 33, Khlong Tan Nuea, Watthana",
			Zipcode:           "10300",
			ProvinceID:        3,
		},
	}
	for _, warehouse := range warehouses {
		db.FirstOrCreate(warehouse, &entity.Warehouses{
			WarehouseName: warehouse.WarehouseName,
		})
	}

	category := []entity.Category{
		{NameCategory: "AAA"},
		{NameCategory: "CCC"},
		{NameCategory: "DDD"},
	}
	for _, category := range category {
		db.FirstOrCreate(&category, &entity.Category{
			NameCategory: category.NameCategory,
		})
	}

}

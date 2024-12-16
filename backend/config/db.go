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
		&entity.Employee{},
		&entity.Genders{},
		&entity.Positions{},
		&entity.Warehouses{},
	)

	GenderMale := entity.Genders{Gender: "Male"}
	db.FirstOrCreate(&GenderMale, &entity.Genders{Gender: "Male"})

	GenderFemale := entity.Genders{Gender: "Female"}
	db.FirstOrCreate(&GenderFemale, &entity.Genders{Gender: "Female"})

	Warehouse1 := entity.Warehouses{Warehouse_name: "F11"}
	db.FirstOrCreate(&Warehouse1, &entity.Warehouses{Warehouse_name: "F11"})

	Warehouse2 := entity.Warehouses{Warehouse_name: "F12"}
	db.FirstOrCreate(&Warehouse2, &entity.Warehouses{Warehouse_name: "F12"})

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
			WarehouseID: Warehouse1.ID,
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
			WarehouseID: Warehouse1.ID,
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
			WarehouseID: Warehouse2.ID,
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
			WarehouseID: Warehouse1.ID,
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
			WarehouseID: Warehouse2.ID,
		},
	}
	for _, emp := range employee {
		db.FirstOrCreate(&emp, &entity.Employee{Email: emp.Email})
	}

}

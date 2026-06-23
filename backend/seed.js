const mongoose = require("mongoose");
const Train = require("./models/Train");

const connectDB = async () => {
    await mongoose.connect("mongodb://localhost:27017/railway_db");
    console.log("MongoDB Connected for seeding");
};

const sampleTrains = [
    {
        name: "Rajdhani Express",
        number: "12301",
        source: "Mumbai",
        destination: "Delhi",
        seatsAvailable: 120,
        departure: "16:00",
        arrival: "08:30"
    },
    {
        name: "Shatabdi Express",
        number: "12002",
        source: "Delhi",
        destination: "Mumbai",
        seatsAvailable: 100,
        departure: "06:00",
        arrival: "22:30"
    },
    {
        name: "Chennai Express",
        number: "12163",
        source: "Chennai",
        destination: "Mumbai",
        seatsAvailable: 80,
        departure: "07:00",
        arrival: "23:00"
    },
    {
        name: "Karnataka Express",
        number: "12627",
        source: "Bangalore",
        destination: "Delhi",
        seatsAvailable: 150,
        departure: "20:00",
        arrival: "06:30"
    },
    {
        name: "Duronto Express",
        number: "12213",
        source: "Mumbai",
        destination: "Kolkata",
        seatsAvailable: 95,
        departure: "08:00",
        arrival: "22:00"
    },
    {
        name: "Garib Rath",
        number: "12909",
        source: "Bangalore",
        destination: "Chennai",
        seatsAvailable: 200,
        departure: "05:30",
        arrival: "11:30"
    },
    {
        name: "Coromandel Express",
        number: "12841",
        source: "Chennai",
        destination: "Kolkata",
        seatsAvailable: 110,
        departure: "09:00",
        arrival: "05:00"
    },
    {
        name: "Deccan Queen",
        number: "12123",
        source: "Mumbai",
        destination: "Pune",
        seatsAvailable: 75,
        departure: "07:15",
        arrival: "10:30"
    },
    {
        name: "Howrah Mail",
        number: "12839",
        source: "Chennai",
        destination: "Hyderabad",
        seatsAvailable: 130,
        departure: "14:00",
        arrival: "22:00"
    },
    {
        name: "Vande Bharat Express",
        number: "22436",
        source: "Delhi",
        destination: "Varanasi",
        seatsAvailable: 160,
        departure: "06:00",
        arrival: "14:00"
    }
];

const seedTrains = async () => {
    try {
        await connectDB();

        // Clear existing trains
        await Train.deleteMany({});
        console.log("Cleared existing trains");

        // Insert sample trains
        await Train.insertMany(sampleTrains);
        console.log(`Successfully seeded ${sampleTrains.length} trains!`);

        // List all trains
        const trains = await Train.find();
        console.log("\nSeeded trains:");
        trains.forEach(train => {
            console.log(`  - ${train.name} (${train.number}): ${train.source} → ${train.destination}`);
        });

        mongoose.connection.close();
        console.log("\nDatabase connection closed.");
    } catch (err) {
        console.error("Error seeding database:", err);
        process.exit(1);
    }
};

seedTrains();

require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
const User = require('../models/user.model');

dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function testQuery() {
    try {

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Đã kết nối để truy vấn dữ liệu...");

        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log("Các collection đang có trong DB:", collections.map(c => c.name));

        const db = mongoose.connection.db;
        const rawUsers = await db.collection('users').find({}).toArray();

        console.log("-----------------------------------------");
        console.log("Dữ liệu thô (Raw Data) trong collection 'users':");
        console.log(rawUsers);
        console.log("-----------------------------------------");

        const users = await User.find({}).lean();

        console.log("-----------------------------------------");
        console.log(`Tìm thấy ${users.length} người dùng:`);

        users.forEach((user, index) => {
            console.log(`${index + 1}. Username: ${user.username} | Email: ${user.email}`);
        });
        console.log("-----------------------------------------");

    } catch (err) {
        console.error("Lỗi khi truy vấn:", err.message);
    } finally {

        await mongoose.connection.close();
        console.log("Đã đóng kết nối.");
    }
}

testQuery();

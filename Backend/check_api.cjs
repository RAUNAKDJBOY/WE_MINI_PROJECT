
const axios = require('axios');

async function check() {
    try {
        const res = await axios.get("http://localhost:5011/api/announcement/get");
        console.log("Status:", res.status);
        console.log("Data:", JSON.stringify(res.data, null, 2));
    } catch (e) {
        console.error("Error:", e.message);
    }
}
check();

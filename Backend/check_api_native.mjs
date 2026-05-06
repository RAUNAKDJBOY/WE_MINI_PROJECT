
async function check() {
    try {
        const res = await fetch("http://localhost:5011/api/announcement/get");
        const data = await res.json();
        console.log("Status:", res.status);
        console.log("Data:", JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("Error:", e.message);
    }
}
check();

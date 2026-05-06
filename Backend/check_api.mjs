
import fs from 'fs';

async function check() {
    try {
        const res = await fetch("http://localhost:5011/api/announcement/get");
        const data = await res.json();
        fs.writeFileSync("debug_output.txt", JSON.stringify(data, null, 2));
    } catch (e) {
        fs.writeFileSync("debug_output.txt", "Error: " + e.message);
    }
}
check();

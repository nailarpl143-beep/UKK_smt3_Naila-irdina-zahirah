import { UserForm } from "../user-form";

export default function AddUserPage() {
    return (
        <UserForm/>
    )
}

// [env:featheresp32]
// platform = espressif32
// board = featheresp32
// framework = arduino
// monitor_speed = 115200

// lib_deps =
//     adafruit/DHT sensor library@^1.4.6
//     adafruit/Adafruit Unified Sensor@^1.1.14

    // <script>
    //      async function ambilData() {
    //         try {
    //             const response = await fetch("http://192.168.137.11/data");

    //             if (!response.ok) {
    //                 throw new Error("Gagal mengambil data");
    //             }

    //             const data = await response.json();

    //             document.getElementById("suhu").innerHTML =
    //                 data.temperature + " C";

    //             document.getElementById("humidity").innerHTML =
    //                 data.humidity + " %";

    //             document.getElementById("status").innerHTML =
    //                 "Status Sensor: Online";

    //             document.getElementById("status").style.color = "green";

    //             document.getElementById("update").innerHTML =
    //                 "Terakhir diperbarui: " +
    //                 new Date().toLocaleTimeString("id-ID");

    //         } catch (error) {
    //             document.getElementById("status").innerHTML =
    //                 "Status Sensor: Offline";

    //             document.getElementById("status").style.color = "red";

    //             console.log(error);
    //         }
    //     }

    //     ambilData();
    //     setInterval(ambilData, 2000);
    // </script>
// Megyek listája a foglalási űrlaphoz
const megyek = [
    // Magyarországi megyék
    "Bács-Kiskun", "Baranya", "Békés", "Borsod-Abaúj-Zemplén", "Budapest", 
    "Csongrád-Csanád", "Fejér", "Győr-Moson-Sopron", "Hajdú-Bihar", "Heves", 
    "Jász-Nagykun-Szolnok", "Komárom-Esztergom", "Nógrád", "Pest", "Somogy", 
    "Szabolcs-Szatmár-Bereg", "Tolna", "Vas", "Veszprém", "Zala",
    
    // Romániai megyék (példák a leggyakoribbakra a feladat alapján)
    "Alba (Fehér)", "Arad", "Bihor (Bihar)", "Bistrița-Năsăud (Beszterce-Naszód)", 
    "Brașov (Brassó)", "Cluj (Kolozs)", "Covasna (Kovászna)", "Harghita (Hargita)", 
    "Mureș (Maros)", "Satu Mare (Szatmár)", "Sibiu (Szeben)", "Timiș (Temes)"
];

// Opcionális: abc sorrendbe rendezés, hogy a listában szebben mutasson
megyek.sort((a, b) => a.localeCompare(b, 'hu'));
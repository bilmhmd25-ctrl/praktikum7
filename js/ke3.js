 function ubahTampilan() {
            const judul = document.getElementById("judul");
            judul.textContent = "Belajar dom javascript";
            judul.style.color = "blue";
        }

        document.getElementById("btnUbah")
        .addEventListener("click", ubahTampilan)

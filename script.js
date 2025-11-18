
        //  JavaScript di dalam blok ini tidak akan dijalankan sebelum elemen-elemen HTML siap diakses. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  const display sebagai layar output pada kalkulator, const statusImage digunakan untuk menampilkan gambar status, misalnya sukses atau error, dan conts buttons sebagai kumpulan dari tombol kalkulator yang berisikan angka, simbol, dan lainnya.  
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  const imgNormal untuk menampilkan gambar kalkulator, cost imgSuccess akan menampilkal gambar yang muncul saat operasi perhitungan berhasil atau sukses, dan const imgError akan muncul saat terjadi kesalahan dalam perhitungan.
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Kodingan changeImage(state) ini digunakan untuk mengubah tampilan gambar status kalkulator berdasarkan hasil, jika success maka tampilan gambar akan sukses, jika error maka akan menampilkan gambar error, selain itu akan menampilkan gambar normal atau default. 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Bagian ini dijalankan jika nilai state bukan success dan error, maka gambar akan berada pada kondisi normal dan biasanya digunakan ketika kalkulator baru dijalankan atau belum ada perhitungan yang dilakukan.
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Fungsi ini digunakan saat pengguna menekan tombol "C" (Clear) pada kalkulator, maka kondisi tampilan akan terhapus dan status gambar akan kembali ke kondisi awal.
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Fungsi ini dipakai saat mengguna menekan tombol "←" (backspace) untuk menghapus angka terakhir yang telah diinput.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Fungsi ini dipakai tiap kali pengguna menekan simbol (+, -, *, /) agar tetap ditampilkan di layar kalkulator. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Fungsi ini dipanggil saat pengguna ingin menghitung hasil dari operasi perhitungan matematika yang sudah dimasukkan ke dalam kalkulator. 
             */
            function calculateResult() {
                //  Mengecek apakah kotak input (display) kosong. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Menjalankan fungsi dari clearDisplay setelah 1,5 detik untuk menghapus pesan. 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Blok untuk menangani kemungkinan error agar program tidak berhenti tiba-tiba.
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Mengganti simbol % dengan /100. 
                    ); 
                    
                    //  Mengecek apakah hasilnya adalah angka yang valid. 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Mengubah gambar menjadi ikon “sukses”.
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Menampilkan gambar atau tanda error.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Kodingan ini akan melakukan loop/perulangan pada setiap elemen tombol (button) kalkulator
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  switch(value) digunakan untuk menentukan aksi yang harus dilakukan sesuai dengan nilai tombol yang diklik.
                    switch(value) {
                        case 'C':
                            //  case 'C' berfungsi untuk menghapus seluruh isi tampilan kalkulator. 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  case 'DEL' berfungsi untuk menghapus angka atau simbol terakhir yang dimasukkan ke dalam kalkulator (fungsi sama seperti backspace). 
                            deleteLastChar();
                            break;
                        case '=':
                            //  case '=' berfungsi untuk menghitung hasil dari perhitungan matematika yang diinput di kalkulator. 
                            calculateResult();
                            break;
                        default:
                            //  default akan dijalankan jika tombol yang diklik bukan "C", "DEL", atau "=".
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kodingan ini memungkinkan kalkulator dioperasikan lewat keyboard dengan menambahkan angka atau operator ke layar, menghitung hasil saat klik '=', menghapus karakter terakhir yang diinput dengan Backspace, dan membersihkan tampilan kalkulator dengan C, serta mencegah aksi default browser agar input tetap terkendali.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });

/* Bacaan contoh (kurasi manual) — memakai kosakata deck Kaishi.
   Skema sama dengan keluaran generate-teks.py. */
window.KAISHI_TEKS_BANK = {
  sumber: "kurasi",
  teks: [
    {
      judul: "私の一日",
      level: 5,
      paragraf: [
        "朝、私は六時に起きます。顔を洗って、パンを食べます。それから、学校へ行きます。",
        "学校で日本語を勉強します。先生の話を聞いて、ノートに書きます。",
        "夜、家族と食事をします。寝る前に、少し本を読みます。"
      ],
      arti: "Pagi hari, saya bangun pukul enam. Saya mencuci muka lalu makan roti. Setelah itu, saya pergi ke sekolah. Di sekolah saya belajar bahasa Jepang. Saya mendengarkan penjelasan guru lalu menulisnya di buku catatan. Malam hari, saya makan bersama keluarga. Sebelum tidur, saya membaca buku sebentar.",
      tataBahasa: [
        { pola: "〜に（時間）", level: 5, match: "六時に", arti: "pada (jam/waktu)", rumus: "Waktu berangka + に + KK", penjelasan: "Partikel に menandai titik waktu spesifik (jam 6) terjadinya suatu aktivitas.", contoh: "朝、私は六時に起きます。", contohArti: "Pagi hari, saya bangun pada pukul enam." },
        { pola: "〜て、〜", level: 5, match: "洗って", arti: "melakukan A, lalu B", rumus: "KK bentuk て + KK₂", penjelasan: "Menghubungkan dua tindakan yang terjadi secara berurutan (mencuci muka dulu, lalu makan roti).", contoh: "顔を洗って、パンを食べます。", contohArti: "Saya mencuci muka, lalu makan roti." },
        { pola: "〜へ（方向）", level: 5, match: "学校へ", arti: "ke (arah/tujuan)", rumus: "Tempat + へ + 行きます・来ます・帰ります", penjelasan: "Menunjukkan arah atau tempat tujuan kata kerja gerak (dibaca 'e').", contoh: "それから、学校へ行きます。", contohArti: "Setelah itu, saya pergi ke sekolah." },
        { pola: "〜で（場所）", level: 5, match: "学校で", arti: "di (tempat aktivitas)", rumus: "Tempat + で + KK aktivitas", penjelasan: "Menandai tempat di mana suatu aksi atau kegiatan (belajar) berlangsung.", contoh: "学校で日本語を勉強します。", contohArti: "Saya belajar bahasa Jepang di sekolah." },
        { pola: "〜前に", level: 5, match: "寝る前に", arti: "sebelum melakukan ...", rumus: "KK bentuk kamus + 前に", penjelasan: "Menyatakan suatu kegiatan dilakukan sebelum kegiatan lain. Kata kerja sebelum 前に selalu memakai bentuk kamus.", contoh: "寝る前に、少し本を読みます。", contohArti: "Sebelum tidur, saya membaca buku sebentar." }
      ],
      soal: [
        { q: "私は朝、何を食べますか。", o: ["パン", "肉", "魚", "ごはん"], a: 0, n: "「パンを食べます」= makan roti." },
        { q: "寝る前に何をしますか。", o: ["本を読みます", "日本語を勉強します", "家族と話します", "学校へ行きます"], a: 0, n: "「寝る前に、少し本を読みます」= sebelum tidur membaca buku." },
        { q: "この人は夜、だれと食事をしますか。", o: ["家族", "先生", "学生", "一人で"], a: 0, n: "「家族と食事をします」= makan bersama keluarga." }
      ]
    },
    {
      judul: "学校の教室",
      level: 5,
      paragraf: [
        "私の学校には、大きい教室があります。教室には、机と椅子があります。",
        "先生は日本語で話します。学生は、よく質問をします。",
        "授業の後で、私は学生と話します。学校は、とても楽しいです。"
      ],
      arti: "Di sekolah saya ada kelas yang besar. Di dalam kelas ada meja dan kursi. Guru berbicara dalam bahasa Jepang. Para siswa sering bertanya. Setelah pelajaran, saya berbicara dengan siswa lain. Sekolah sangat menyenangkan.",
      tataBahasa: [
        { pola: "〜に〜があります", level: 5, match: "教室があります", arti: "di [tempat] ada [benda]", rumus: "Tempat + に(は) + Benda + が + あります", penjelasan: "Menyatakan keberadaan benda mati atau tempat. Partikel は setelah に menekankan topik lokasi.", contoh: "私の学校には、大きい教室があります。", contohArti: "Di sekolah saya ada ruang kelas yang besar." },
        { pola: "〜と〜", level: 5, match: "机と椅子", arti: "... dan ...", rumus: "KB₁ + と + KB₂", penjelasan: "Menghubungkan dua kata benda secara lengkap.", contoh: "教室には、机と椅子があります。", contohArti: "Di dalam kelas ada meja dan kursi." },
        { pola: "〜で（言語・手段）", level: 5, match: "日本語で", arti: "dengan / dalam (bahasa)", rumus: "Bahasa / Alat + で + KK", penjelasan: "Menunjukkan alat, cara, atau bahasa yang dipakai saat melakukan sesuatu.", contoh: "先生は日本語で話します。", contohArti: "Guru berbicara dalam bahasa Jepang." },
        { pola: "〜の後で", level: 4, match: "授業の後で", arti: "setelah ...", rumus: "KB + の後で ／ KK bentuk た + 後で", penjelasan: "Menunjukkan urutan waktu bahwa suatu hal dilakukan setelah kegiatan sebelumnya selesai.", contoh: "授業の後で、私は学生と話します。", contohArti: "Setelah pelajaran, saya berbicara dengan siswa lain." }
      ],
      soal: [
        { q: "教室に何がありますか。", o: ["机と椅子", "パンと水", "本と花", "先生だけ"], a: 0, n: "「教室には、机と椅子があります」= di kelas ada meja dan kursi." },
        { q: "先生は何で話しますか。", o: ["日本語", "英語", "インドネシア語", "中国語"], a: 0, n: "「先生は日本語で話します」= guru berbicara dalam bahasa Jepang." },
        { q: "授業の後で、私は何をしますか。", o: ["学生と話します", "家へ帰ります", "本を読みます", "寝ます"], a: 0, n: "「授業の後で、私は学生と話します」= setelah pelajaran, berbicara dengan siswa." }
      ]
    },
    {
      judul: "雨の日",
      level: 4,
      paragraf: [
        "今日は朝から雨が降っています。空は暗くて、少し寒いです。",
        "私は家で本を読みます。雨の音は静かです。",
        "夜は、家族と料理を作ります。雨の日も、私は好きです。"
      ],
      arti: "Hari ini hujan turun sejak pagi. Langit gelap dan agak dingin. Saya membaca buku di rumah. Suara hujan tenang. Malam hari, saya memasak bersama keluarga. Hari hujan pun saya suka.",
      tataBahasa: [
        { pola: "〜から（起点）", level: 5, match: "朝から", arti: "sejak / dari ...", rumus: "Waktu/Tempat + から", penjelasan: "Menunjukkan titik awal waktu dimulainya suatu kejadian (hujan sejak pagi).", contoh: "今日は朝から雨が降っています。", contohArti: "Hari ini hujan turun sejak pagi." },
        { pola: "〜ています", level: 5, match: "降っています", arti: "sedang ...", rumus: "KK bentuk て + います", penjelasan: "Menyatakan peristiwa atau tindakan yang sedang berlangsung saat ini.", contoh: "今日は朝から雨が降っています。", contohArti: "Hari ini hujan sedang turun sejak pagi." },
        { pola: "〜くて（い形容詞接続）", level: 5, match: "暗くて", arti: "... dan ... (sambung kata sifat-i)", rumus: "KS-i (hapus い) + くて", penjelasan: "Menghubungkan dua kata sifat-i dalam satu kalimat (gelap dan dingin).", contoh: "空は暗くて、少し寒いです。", contohArti: "Langit gelap dan agak dingin." },
        { pola: "〜と（相手）", level: 5, match: "家族と", arti: "bersama ...", rumus: "Orang + と + KK", penjelasan: "Menunjukkan orang yang diajak melakukan kegiatan bersama.", contoh: "夜は、家族と料理を作ります。", contohArti: "Malam hari, saya memasak bersama keluarga." }
      ],
      soal: [
        { q: "今日の天気はどうですか。", o: ["雨です", "雪です", "晴れです", "風が強いです"], a: 0, n: "「朝から雨が降っています」= hujan sejak pagi." },
        { q: "私は家で何をしますか。", o: ["本を読みます", "料理を作ります", "学校へ行きます", "寝ます"], a: 0, n: "「私は家で本を読みます」= di rumah membaca buku." },
        { q: "夜、だれと料理を作りますか。", o: ["家族", "先生", "学生", "一人で"], a: 0, n: "「家族と料理を作ります」= memasak bersama keluarga." }
      ]
    },
    {
      judul: "買い物",
      level: 4,
      paragraf: [
        "昨日、母と店へ行きました。店には、いろいろな物がありました。",
        "私は新しい本を買いました。母は、赤い花を買いました。",
        "買い物の後で、私たちはお茶を飲みました。とても楽しい一日でした。"
      ],
      arti: "Kemarin saya pergi ke toko bersama ibu. Di toko ada berbagai macam barang. Saya membeli buku baru. Ibu membeli bunga merah. Setelah berbelanja, kami minum teh. Hari yang sangat menyenangkan.",
      tataBahasa: [
        { pola: "〜ました", level: 5, match: "行きました", arti: "bentuk lampau sopan (sudah/tadi)", rumus: "KK bentuk ます → ました", penjelasan: "Menyatakan kegiatan yang sudah terjadi di masa lampau (kemarin).", contoh: "昨日、母と店へ行きました。", contohArti: "Kemarin saya pergi ke toko bersama ibu." },
        { pola: "〜の後で", level: 4, match: "買い物の後で", arti: "setelah ...", rumus: "KB + の後で", penjelasan: "Menunjukkan aktivitas berikutnya yang dilakukan sesudah aktivitas pertama selesai.", contoh: "買い物の後で、私たちはお茶を飲みました。", contohArti: "Setelah berbelanja, kami minum teh." },
        { pola: "〜でした", level: 5, match: "一日でした", arti: "adalah ... (lampau sopan)", rumus: "KB / KS-na + でした", penjelasan: "Bentuk lampau sopan dari です untuk menyimpulkan suasana atau kejadian yang telah berlalu.", contoh: "とても楽しい一日でした。", contohArti: "Hari yang sangat menyenangkan." }
      ],
      soal: [
        { q: "私は何を買いましたか。", o: ["新しい本", "赤い花", "お茶", "パン"], a: 0, n: "「私は新しい本を買いました」= membeli buku baru." },
        { q: "母は何を買いましたか。", o: ["赤い花", "新しい本", "お茶", "肉"], a: 0, n: "「母は、赤い花を買いました」= ibu membeli bunga merah." },
        { q: "買い物の後で何をしましたか。", o: ["お茶を飲みました", "本を読みました", "家へ帰りました", "寝ました"], a: 0, n: "「私たちはお茶を飲みました」= minum teh." }
      ]
    },
    {
      judul: "山と海",
      level: 4,
      paragraf: [
        "日本には、高い山がたくさんあります。夏は、海で遊ぶ人が多いです。",
        "冬は、雪が降って、とても寒いです。",
        "私は、山を歩くのが好きです。でも、海も好きです。"
      ],
      arti: "Di Jepang ada banyak gunung tinggi. Pada musim panas, banyak orang bermain di laut. Pada musim dingin, salju turun dan sangat dingin. Saya suka berjalan di gunung. Tetapi, laut juga saya suka.",
      tataBahasa: [
        { pola: "〜人が多い", level: 4, match: "遊ぶ人が多いです", arti: "banyak orang yang ...", rumus: "KK bentuk biasa + 人が多いです", penjelasan: "Anak kalimat (海で遊ぶ) menerangkan kata benda 人 (orang yang bermain di laut).", contoh: "夏は、海で遊ぶ人が多いです。", contohArti: "Pada musim panas, banyak orang yang bermain di laut." },
        { pola: "〜て（原因・並列）", level: 5, match: "降って", arti: "... dan / sehingga ...", rumus: "KK bentuk て + klausa berikut", penjelasan: "Menyambungkan kejadian turun salju dengan kondisi cuaca yang menjadi sangat dingin.", contoh: "冬は、雪が降って、とても寒いです。", contohArti: "Pada musim dingin, salju turun dan sangat dingin." },
        { pola: "〜のが好きです", level: 4, match: "歩くのが好きです", arti: "suka melakukan ...", rumus: "KK bentuk kamus + のが好きです", penjelasan: "Partikel の membendakan kata kerja (berjalan → hal berjalan) agar bisa diikuti が好きです.", contoh: "私は、山を歩くのが好きです。", contohArti: "Saya suka berjalan di gunung." }
      ],
      soal: [
        { q: "夏、人はどこで遊びますか。", o: ["海", "山", "学校", "店"], a: 0, n: "「夏は、海で遊ぶ人が多いです」= musim panas banyak orang bermain di laut." },
        { q: "冬はどうですか。", o: ["雪が降って寒いです", "雨が降って暑いです", "花が咲きます", "風が強いです"], a: 0, n: "「冬は、雪が降って、とても寒いです」= musim dingin turun salju dan sangat dingin." },
        { q: "私は何が好きですか。", o: ["山を歩くこと", "海で泳ぐこと", "雪を見ること", "本を読むこと"], a: 0, n: "「私は、山を歩くのが好きです」= suka berjalan di gunung." }
      ]
    }
  ]
};

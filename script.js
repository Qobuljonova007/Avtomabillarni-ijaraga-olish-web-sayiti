$(document).ready(function () {

    const carsInfoData = {
        "Chevrolet Cobalt": [
            "1-bo'lim (Tavsif): Shahar va uzoq masofali safarlar uchun tejamkor va qulay avtomobil. Konditsioner, keng yukxona, toza holat.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 350 000 so'm. 5 kundan ortiq — 310 000 so'm/kun. Uzoq muddatli ijaraga chegirma mavjud.",
            "3-bo'lim (Shartlar): Pasport yoki ID karta hamda haydovchilik guvohnomasi talab qilinadi. Minimal yosh: 21 yosh."
        ],
        "Kia K5": [
            "1-bo'lim (Tavsif): Biznes-klass sedani, yumshoq yurish, orqa ko'rinish kamerasi, kruiz-kontrol va yuqori darajadagi qulaylik.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 750 000 so'm. 3 kundan ortiq — 690 000 so'm/kun.",
            "3-bo'lim (Shartlar): Haydovchilik staji kamida 2 yil bo'lishi kerak. Avtomobil toza holatda topshiriladi va qabul qilinadi."
        ],
        "Hyundai Tucson": [
            "1-bo'lim (Tavsif): Oilaviy sayohatlar va noqulayroq yo'llar uchun keng krossover. Baland klirens va qulay salon.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 650 000 so'm. Haftalik ijara — 4 200 000 so'm.",
            "3-bo'lim (Shartlar): Sug'urta va texnik xizmat ko'rsatilgan. Kunlik yurish limiti shartnoma asosida belgilanadi."
        ],
        "Chevrolet Malibu 2": [
            "1-bo'lim (Tavsif): Turbo dvigatelli keng va nufuzli biznes sedan. Panorama tom, charm salon va zamonaviy multimedia.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 700 000 so'm. 4 kundan ortiq — 640 000 so'm/kun.",
            "3-bo'lim (Shartlar): Minimal yosh 23 yosh, haydovchilik staji kamida 2 yil bo'lishi lozim."
        ],
        "Chevrolet Onix": [
            "1-bo'lim (Tavsif): Zamonaviy dizayn va kam yoqilg'i sarfiga ega shahar avtomobili. Avtomat uzatmalar qutisi.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 400 000 so'm. Haftalik ijara — 2 500 000 so'm.",
            "3-bo'lim (Shartlar): Pasport va haydovchilik guvohnomasi talab etiladi. Minimal yosh: 21 yosh."
        ],
        "Chevrolet Tracker": [
            "1-bo'lim (Tavsif): Shahar va tog'li hududlar uchun ixcham va baquvvat krossover. Qulay o'rindiqlar va xavfsizlik tizimlari.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 500 000 so'm. 5 kundan ortiq — 450 000 so'm/kun.",
            "3-bo'lim (Shartlar): Sug'urtalangan, texnik ko'rikdan o'tgan. Yoqilg'i to'la bakda beriladi."
        ],
        "BYD Song Plus": [
            "1-bo'lim (Tavsif): Zamonaviy gibrid/elektro krossover. Tinch yurish, katta sensorli ekran va yuqori texnologiyalar.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 720 000 so'm. 3 kundan ortiq — 670 000 so'm/kun.",
            "3-bo'lim (Shartlar): Haydovchilik staji kamida 2 yil. Maxsus zaryadlash kabeli bilan birga beriladi."
        ],
        "BYD Chazor": [
            "1-bo'lim (Tavsif): Juda tejamkor gibrid sedan. Uzoq safarlar va kundalik qatnovlar uchun ajoyib tanlov.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 550 000 so'm. Haftalik ijara — 3 500 000 so'm.",
            "3-bo'lim (Shartlar): Pasport va haydovchilik guvohnomasi asosida 15 daqiqada rasmiylashtiriladi."
        ],
        "Toyota Camry": [
            "1-bo'lim (Tavsif): Ishonchlilik va qulaylik ramzi. Maxsus uchrashuvlar, mehmon kutish va uzoq yo'llar uchun ideal.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 800 000 so'm. 3 kundan ortiq — 740 000 so'm/kun.",
            "3-bo'lim (Shartlar): Minimal yosh 24 yosh, haydovchilik tajribasi kamida 3 yil bo'lishi kerak."
        ],
        "Kia Carnival": [
            "1-bo'lim (Tavsif): 7-8 o'rinli keng oilaviy miniven. Katta oilalar, sayohatlar va delegatsiyalar uchun juda qulay.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 950 000 so'm. 3 kundan ortiq — 880 000 so'm/kun.",
            "3-bo'lim (Shartlar): B toifadagi haydovchilik guvohnomasi va kamida 3 yillik staj talab qilinadi."
        ],
        "Chevrolet Gentra": [
            "1-bo'lim (Tavsif): Oddiy, ishonchli va hamyonbop sedan. Kundalik ishlar va shahar bo'ylab harakatlanish uchun qulay.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 320 000 so'm. Haftalik ijara — 2 000 000 so'm.",
            "3-bo'lim (Shartlar): Pasport va haydovchilik guvohnomasi kerak. Minimal yosh: 20 yosh."
        ],
        "Hyundai Sonata": [
            "1-bo'lim (Tavsif): Nafis ko'rinishga ega zamonaviy sedan. Yumshoq podveska va keng salon.",
            "2-bo'lim (Tariflar): 1 kunlik ijara — 680 000 so'm. 4 kundan ortiq — 620 000 so'm/kun.",
            "3-bo'lim (Shartlar): Minimal yosh 22 yosh, haydovchilik staji kamida 2 yil."
        ]
    };

    let currentCarSections = [];
    let currentSectionIndex = 0;

    function renderCarSection() {
        if (currentCarSections.length === 0) return;

        $("#modalCarText").text(currentCarSections[currentSectionIndex]);
        $("#carTabIndicator").text((currentSectionIndex + 1) + " / " + currentCarSections.length);

        $("#prevCarTabBtn").prop("disabled", currentSectionIndex === 0);
        $("#nextCarTabBtn").prop("disabled", currentSectionIndex === currentCarSections.length - 1);
    }

    // 1. JONLI QIDIRUV
    $("#searchInput").on("keyup", function () {
        let value = $(this).val().toLowerCase();
        $(".car-card").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    // 2. BATAFSIL MODAL OYNANI OCHISH
    $(".rent-btn").click(function (e) {
        e.preventDefault();

        let card = $(this).closest(".car-card");
        let carName = card.find("h3").text().trim();
        let carSubtitle = card.find("p").first().text().trim();

        $("#modalCarTitle").text(carName);
        $("#modalCarSubtitle").text(carSubtitle);

        currentCarSections = carsInfoData[carName] || [
            "1-bo'lim (Tavsif): Ushbu avtomobil ijaraga beriladi.",
            "2-bo'lim (Shartlar): Hujjatlar asosida rasmiylashtiriladi."
        ];
        currentSectionIndex = 0;
        renderCarSection();

        $("#carModal").addClass("open-modal");
    });

    // 3. BO'LIMLARNI VARAQLASH
    $("#nextCarTabBtn").click(function () {
        if (currentSectionIndex < currentCarSections.length - 1) {
            currentSectionIndex++;
            renderCarSection();
        }
    });

    $("#prevCarTabBtn").click(function () {
        if (currentSectionIndex > 0) {
            currentSectionIndex--;
            renderCarSection();
        }
    });

    // 4. BATAFSIL MODALNI YOPISH
    $(".close-btn").click(function () {
        $("#carModal").removeClass("open-modal");
    });

    // 5. IJARAGA OLISH (BRON QILISH) MODALINI OCHISH
    $(".book-btn").click(function (e) {
        e.preventDefault();
        let card = $(this).closest(".car-card");
        let carName = card.find("h3").text().trim();
        let carPrice = card.find("p").first().text().trim();

        $("#bookCarName").text(carName + " (" + carPrice + ")");
        $("#bookMessage").text("");
        $("#bookModal").addClass("open-modal");
    });

    // BRONNI TASDIQLASH
    $("#confirmBookBtn").click(function () {
        let name = $("#clientName").val().trim();
        let phone = $("#clientPhone").val().trim();
        let days = $("#rentDays").val().trim();
        let msg = $("#bookMessage");

        if (name === "" || phone === "" || days === "" || days <= 0) {
            msg.css("color", "red").text("Iltimos, barcha maydonlarni to'g'ri to'ldiring!");
        } else {
            msg.css("color", "green").text("Rahmat, " + name + "! So'rovingiz qabul qilindi. Tez orada bog'lanamiz.");
            $("#clientName").val("");
            $("#clientPhone").val("");
            $("#rentDays").val("");
        }
    });

    // BRON MODALINI YOPISH
    $(".close-book-btn").click(function () {
        $("#bookModal").removeClass("open-modal");
    });

    // TASHQARI BOSILGANDA MODALLARNI YOPISH
    $(window).click(function (e) {
        if ($(e.target).is("#carModal")) {
            $("#carModal").removeClass("open-modal");
        }
        if ($(e.target).is("#bookModal")) {
            $("#bookModal").removeClass("open-modal");
        }
    });

    // 6. SEVIMLILAR TUGMASI
    $(".like-btn").click(function () {
        if ($(this).text() === "🤍") {
            $(this).text("❤️");
        } else {
            $(this).text("🤍");
        }
    });

    // 7. LOGIN TEKSHIRISH
    $("#loginBtn").click(function (e) {
        e.preventDefault();

        let login = $("#loginInput").val().trim();
        let password = $("#passInput").val().trim();
        let messageBox = $("#loginMessage");

        if (login === "" || password === "") {
            messageBox.css("color", "red").text("Iltimos, login va parolni to'liq kiriting!");
        } else {
            messageBox.css("color", "green").text("Xush kelibsiz, " + login + "! Kabinetga kirdingiz.");
            $("#loginInput").val("");
            $("#passInput").val("");
        }
    });

});
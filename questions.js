const questions = [
    {
        question: "2, 4, 8, 16, ? - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["24", "32", "28", "30"],
        correct: 1,
        explanation: "Her sayı bir öncekinin 2 katıdır. 2×2=4, 4×2=8, 8×2=16, 16×2=32"
    },
    {
        question: "Bir göl üzerinde bir nilüfer yaprağı vardır. Her gün 2 katı kadar büyür. 30 günde göl tamamen kaplarsa, kaç gün sonra göl yarısı kapalı olur?",
        options: ["15", "10", "29", "20"],
        correct: 2
    },
    {
        question: "Üç arkadaş pizza sipariş eder. 8 parçalı pizza varsa ve her biri eşit pay alırsa, bir kişiye kaç parça düşer?",
        options: ["2,67 parça", "2 parça", "3 parça", "2,5 parça"],
        correct: 0
    },
    {
        question: "Saatte 60 km hızla giden bir araba 2 saat giderse kaç km yolculuk yapılır?",
        options: ["30 km", "120 km", "90 km", "150 km"],
        correct: 1
    },
    {
        question: "5, 10, 20, 40, ? - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["80", "60", "50", "70"],
        correct: 0
    },
    {
        question: "Bir sınıfta 25 öğrenci var. %40'ı kız ise, kaç erkek öğrenci vardır?",
        options: ["10", "15", "20", "5"],
        correct: 1
    },
    {
        question: "Kütüphanede 150 kitap varsa ve bunun %30'u romanlarsa, kaç roman vardır?",
        options: ["45", "50", "55", "60"],
        correct: 0
    },
    {
        question: "1, 4, 9, 16, 25, ? - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["35", "36", "40", "49"],
        correct: 1
    },
    {
        question: "Bir ürünün fiyatı 100 TL'dir. %25 indirim yapılırsa yeni fiyat kaç TL olur?",
        options: ["75 TL", "85 TL", "70 TL", "80 TL"],
        correct: 0
    },
    {
        question: "A, B, C, D, ? - Soru işareti yerinde hangi harf olmalıdır?",
        options: ["E", "F", "G", "H"],
        correct: 0
    },
    {
        question: "100'den başlayıp 7'şer sayarsak (100, 93, 86...) sıfır veya altına ilk inen sayı kaçtır?",
        options: ["-3", "-1", "-5", "-2"],
        correct: 0
    },
    {
        question: "8'in karekökü kaçtır? (yaklaşık olarak)",
        options: ["2.83", "2.5", "3.2", "3"],
        correct: 0
    },
    {
        question: "Bir kitap 3 gün sonra teslim edilerse geç kalıyor. 2 kitap 5 gün sonra teslim edilirse toplam geç kalma günü kaçtır?",
        options: ["6", "10", "5", "8"],
        correct: 1
    },
    {
        question: "3, 6, 5, 10, 9, 18, ? - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["17", "36", "18", "19"],
        correct: 0
    },
    {
        question: "Bir mağazada gömlek 50 TL, pantolon 80 TL'dir. 2 gömlek ve 1 pantolon alırsa toplam fiyat kaç TL?",
        options: ["180 TL", "160 TL", "200 TL", "130 TL"],
        correct: 0
    },
    {
        question: "Saat 15:30'da başlayan bir film 2 saat 15 dakika sürerse, saat kaçta biter?",
        options: ["17:45", "18:00", "17:50", "17:30"],
        correct: 0
    },
    {
        question: "36 sayısının çarpanlarından kaç tanesi vardır?",
        options: ["9", "6", "8", "7"],
        correct: 0
    },
    {
        question: "2⁴ (2 üzeri 4) kaçtır?",
        options: ["16", "8", "32", "12"],
        correct: 0
    },
    {
        question: "Bir sınıfta 15 öğrenci matematik, 12 öğrenci fen bilimleri dersine girer. 8 kişi her iki dersi alırsa, toplam kaç farklı öğrenci derslere girer?",
        options: ["19", "27", "23", "35"],
        correct: 0
    },
    {
        question: "50'nin %20'si kaçtır?",
        options: ["10", "15", "20", "25"],
        correct: 0
    },
    {
        question: "Z, Y, X, ?, V - Soru işareti yerinde hangi harf olmalıdır?",
        options: ["W", "U", "T", "S"],
        correct: 0
    },
    {
        question: "Bir ürün 200 TL'den satın alınıp 250 TL'ye satılırsa, kar yüzdesi kaçtır?",
        options: ["25%", "20%", "30%", "15%"],
        correct: 1
    },
    {
        question: "7, 14, 28, 56, ? - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["112", "84", "100", "98"],
        correct: 0
    },
    {
        question: "Bir dönemin notları: 70, 80, 90, 100. Sınıf ortalaması kaçtır?",
        options: ["85", "80", "90", "75"],
        correct: 0
    },
    {
        question: "2, 3, 5, 7, 11, ?, 17 - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["13", "14", "15", "16"],
        correct: 0
    },
    {
        question: "1 lira kaç kuruş?",
        options: ["100 kuruş", "50 kuruş", "10 kuruş", "1000 kuruş"],
        correct: 0
    },
    {
        question: "Bir at merdiveninde 10 basamak varsa, en altan başlayarak 3 basamak çıkarsanız sonra 2 basamak inerseniz kaçıncı basamakta olursunuz?",
        options: ["1. basamak", "2. basamak", "3. basamak", "4. basamak"],
        correct: 1
    },
    {
        question: "√144 kaçtır?",
        options: ["12", "10", "14", "11"],
        correct: 0
    },
    {
        question: "Saatte 45 km'de giden araba 3 saatte kaç km gider?",
        options: ["135 km", "150 km", "120 km", "180 km"],
        correct: 0
    },
    {
        question: "5! (5 faktöriyel) kaçtır? (5×4×3×2×1)",
        options: ["120", "100", "110", "130"],
        correct: 0
    },
    {
        question: "İki sayının toplamı 50, farkı 10'dur. Büyük sayı kaçtır?",
        options: ["30", "20", "35", "40"],
        correct: 0
    },
    {
        question: "Bir kutuda 24 çikolata varsa ve 8'i leblebi çikolatası ise, yüzde kaçı leblebi çikolatası değildir?",
        options: ["66.67%", "50%", "75%", "33.33%"],
        correct: 0
    },
    {
        question: "3 × 7 + 5 - 2 = ?",
        options: ["24", "22", "26", "20"],
        correct: 0
    },
    {
        question: "Bir kitabın 300 sayfası vardır. 45 sayfa okuduktan sonra, kaç sayfa kaldı?",
        options: ["255 sayfa", "250 sayfa", "260 sayfa", "245 sayfa"],
        correct: 0
    },
    {
        question: "0, 1, 1, 2, 3, 5, 8, ?, 21 - Soru işareti yerinde hangi sayı olmalıdır? (Fibonacci dizisi)",
        options: ["13", "12", "11", "14"],
        correct: 0
    },
    {
        question: "Bir pazardan birinci hafta 12, ikinci hafta 16, üçüncü hafta 20 kişi geçerse, dördüncü hafta kaç kişi geçmesi beklenir?",
        options: ["24", "25", "22", "26"],
        correct: 0
    },
    {
        question: "Gözlükçü: : Gözlük : ?",
        options: ["Kuaför", "Saç", "Ayna", "Gözlük"],
        correct: 1
    },
    {
        question: "2³ (2 üzeri 3) kaçtır?",
        options: ["8", "6", "9", "12"],
        correct: 0
    },
    {
        question: "12 ÷ 4 × 3 + 2 = ?",
        options: ["11", "9", "18", "8"],
        correct: 0
    },
    {
        question: "Bir dikdörtgenin uzunluğu 8 cm, genişliği 5 cm ise alanı kaç cm²?",
        options: ["40 cm²", "35 cm²", "45 cm²", "50 cm²"],
        correct: 0
    },
    {
        question: "15, 30, 60, 120, ? - Soru işareti yerinde hangi sayı olmalıdır?",
        options: ["240", "180", "200", "220"],
        correct: 0
    }
];

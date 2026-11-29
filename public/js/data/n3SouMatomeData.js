// n3SouMatomeData.js - คลังคำศัพท์และข้อสอบ JLPT N3 อ้างอิงหนังสือ 日本語総まとめ N3 (Nihongo Sou Matome N3)

const n3SouMatomeData = {
  // ========================================================
  // 第 1 週 1 日目: 総まとめ 1-1 家事をしましょう (キッチンで／リビングで)
  // ========================================================
  "n3_soumatome_1_1": {
    id: "n3_soumatome_1_1",
    title: "総まとめ 1-1: 家事をしましょう (キッチン／リビング)",
    sub: "日本語総まとめ N3 語彙 • สัปดาห์ที่ 1 วันที่ 1 (ห้องครัว & ห้องนั่งเล่น)",
    emoji: "🍳",
    book: 6,
    lessonNum: 1,
    level: "N3",
    colorClass: "from-blue-100 to-indigo-200/50 border-blue-200 text-blue-800 hover:border-blue-300 hover:from-blue-200/60 hover:to-indigo-200/70",
    questions: [
      {
        kanji: "台所",
        character: "<ruby>台所<rt>だいどころ</rt></ruby>",
        hint: "ห้องครัว",
        choices: ["だいどころ", "しょくどう", "だいしょ", "べんじょ"],
        correct: 0,
        japaneseText: "だいどころ",
        explanation: "「台所 (だいどころ)」 แปลว่า ห้องครัว (Kitchen)"
      },
      {
        kanji: "電子レンジ",
        character: "<ruby>電子<rt>でんし</rt></ruby>レンジ",
        hint: "เตาไมโครเวฟ",
        choices: ["れいぞうこ", "でんしレンジ", "すいはんき", "せんたくき"],
        correct: 1,
        japaneseText: "でんしレンジ",
        explanation: "「電子レンジ (でんしレンジ)」 แปลว่า เตาอบไมโครเวฟ"
      },
      {
        kanji: "冷蔵庫",
        character: "<ruby>冷蔵庫<rt>れいぞうこ</rt></ruby>",
        hint: "ตู้เย็น",
        choices: ["れいきゃくき", "れいぞうこ", "とうぞうこ", "れいとうこ"],
        correct: 1,
        japaneseText: "れいぞうこ",
        explanation: "「冷蔵庫 (れいぞうこ)」 แปลว่า ตู้เย็น (Refrigerator)"
      },
      {
        kanji: "ガスコンロ",
        character: "ガスコンロ",
        hint: "เตาแก๊ส",
        choices: ["ガスコンロ", "ストーブ", "アイロン", "ポット"],
        correct: 0,
        japaneseText: "ガスコンロ",
        explanation: "「ガスコンロ」 แปลว่า เตาแก๊สสำหรับปรุงอาหาร"
      },
      {
        kanji: "流し",
        character: "<ruby>流<rt>なが</rt></ruby>し",
        hint: "อ่างล้างจาน / ซิงก์ล้างจาน",
        choices: ["ながし", "ほがし", "はがし", "おとし"],
        correct: 0,
        japaneseText: "ながし",
        explanation: "「流し (ながし)」 แปลว่า อ่างล้างจานในห้องครัว"
      },
      {
        kanji: "水道の蛇口",
        character: "<ruby>水道<rt>すいどう</rt></ruby>の <ruby>蛇口<rt>じゃぐち</rt></ruby>",
        hint: "ก๊อกน้ำประปา",
        choices: ["すいどうのじゃぐち", "すいどうのかわ", "すいどうのいけ", "すいどうのみち"],
        correct: 0,
        japaneseText: "すいどうのじゃぐち",
        explanation: "「蛇口 (じゃぐち)」 แปลว่า ก๊อกน้ำประปา"
      },
      {
        kanji: "茶わん",
        character: "<ruby>茶<rt>ちゃ</rt></ruby>わん",
        hint: "ชามข้าว / ถ้วยชา",
        choices: ["ちゃわん", "ゆのみ", "おさら", "コップ"],
        correct: 0,
        japaneseText: "ちゃわん",
        explanation: "「茶わん (ちゃわん)」 แปลว่า ชามข้าวหรือถ้วยใส่ข้าวสวย"
      },
      {
        kanji: "お湯飲み",
        character: "お<ruby>湯飲<rt>ゆの</rt></ruby>み",
        hint: "ถ้วยน้ำชา (ถ้วยชาญี่ปุ่นไม่มีหู)",
        choices: ["おさけのみ", "おゆのみ", "みずのみ", "ちゃのみ"],
        correct: 1,
        japaneseText: "おゆのみ",
        explanation: "「お湯飲み (おゆのみ)」 แปลว่า ถ้วยน้ำชาสไตล์ญี่ปุ่น"
      },
      {
        kanji: "グラス",
        character: "グラス / ガラスのコップ",
        hint: "แก้วน้ำ (แก้วกระจกใส)",
        choices: ["グラス", "ボトル", "カップ", "ビン"],
        correct: 0,
        japaneseText: "グラス",
        explanation: "「グラス」 หรือ 「ガラスのコップ」 แปลว่า แก้วน้ำทำจากแก้ว"
      },
      {
        kanji: "ワイングラス",
        character: "ワイングラス",
        hint: "แก้วไวน์ (แก้วก้านทรงสูง)",
        choices: ["ビールジョッキ", "ワイングラス", "ティーカップ", "マグカップ"],
        correct: 1,
        japaneseText: "ワイングラス",
        explanation: "「ワイングラス」 แปลว่า แก้วสำหรับดื่มไวน์"
      },
      {
        kanji: "コーヒーカップ",
        character: "コーヒーカップ",
        hint: "ถ้วยกาแฟ",
        choices: ["コーヒーカップ", "ティーポット", "コースター", "スプーン"],
        correct: 0,
        japaneseText: "コーヒーカップ",
        explanation: "「コーヒーカップ」 แปลว่า ถ้วยกาแฟพร้อมจานรอง"
      },
      {
        kanji: "居間",
        character: "<ruby>居間<rt>いま</rt></ruby>",
        hint: "ห้องนั่งเล่น / ห้องรับแขก",
        choices: ["いま", "きょま", "おま", "まど"],
        correct: 0,
        japaneseText: "いま",
        explanation: "「居間 (いま)」 แปลว่า ห้องนั่งเล่นที่สมาชิกในครอบครัวใช้เวลาร่วมกัน (Living room)"
      },
      {
        kanji: "窓ガラス",
        character: "<ruby>窓<rt>まど</rt></ruby>ガラス",
        hint: "กระจกหน้าต่าง",
        choices: ["まどガラス", "ドアガラス", "かがみ", "かべ"],
        correct: 0,
        japaneseText: "まどガラス",
        explanation: "「窓ガラス (まどガラス)」 แปลว่า กระจกบานหน้าต่าง"
      },
      {
        kanji: "雨戸",
        character: "<ruby>雨戸<rt>あまど</rt></ruby>",
        hint: "บานประตูกันพายุ / ประตูกันฝนภายนอก",
        choices: ["あめど", "あまど", "うど", "ゆきど"],
        correct: 1,
        japaneseText: "あまど",
        explanation: "「雨戸 (あまど)」 แปลว่า บานประตูกันพายุฝนชั้นนอกสุดของบ้านญี่ปุ่น"
      },
      {
        kanji: "網戸",
        character: "<ruby>網戸<rt>あみど</rt></ruby>",
        hint: "มุ้งลวดหน้าต่าง",
        choices: ["あみど", "あみこ", "もうど", "いとど"],
        correct: 0,
        japaneseText: "あみど",
        explanation: "「網戸 (あみど)」 แปลว่า บานมุ้งลวดกันแมลง"
      },
      {
        kanji: "天井",
        character: "<ruby>天井<rt>てんじょう</rt></ruby>",
        hint: "เพดาน",
        choices: ["てんじょう", "やね", "ゆか", "かべ"],
        correct: 0,
        japaneseText: "てんじょう",
        explanation: "「天井 (てんじょう)」 แปลว่า เพดานห้อง (Ceiling)"
      },
      {
        kanji: "床",
        character: "<ruby>床<rt>ゆか</rt></ruby>",
        hint: "พื้นห้อง",
        choices: ["ゆか", "とこ", "かべ", "いた"],
        correct: 0,
        japaneseText: "ゆか",
        explanation: "「床 (ゆか)」 แปลว่า พื้นห้อง (Floor)"
      },
      {
        kanji: "コンセント",
        character: "コンセント",
        hint: "เต้ารับไฟฟ้า / ปลั๊กตัวเมียที่ฝาผนัง",
        choices: ["コンセント", "コード", "スイッチ", "プラグ"],
        correct: 0,
        japaneseText: "コンセント",
        explanation: "「コンセント」 ในภาษาญี่ปุ่นหมายถึง เต้ารับไฟฟ้าบนผนัง (Electrical outlet)"
      },
      {
        kanji: "コード",
        character: "コード",
        hint: "สายไฟ",
        choices: ["コード", "ロープ", "テープ", "ヒモ"],
        correct: 0,
        japaneseText: "コード",
        explanation: "「コード」 แปลว่า สายไฟของเครื่องใช้ไฟฟ้า (Electric cord)"
      },
      {
        kanji: "エアコン",
        character: "エアコン",
        hint: "เครื่องปรับอากาศ / แอร์",
        choices: ["エアコン", "ファン", "ストーブ", "ドライヤー"],
        correct: 0,
        japaneseText: "エアコン",
        explanation: "「エアコン」 ย่อมาจาก Air conditioner แปลว่า เครื่องปรับอากาศ"
      },
      {
        kanji: "リモコン",
        character: "エアコンの リモコン",
        hint: "รีโมทแอร์",
        choices: ["リモコン", "パソコン", "ボタン", "コントローラー"],
        correct: 0,
        japaneseText: "リモコン",
        explanation: "「リモコン」 ย่อมาจาก Remote control หมายถึง รีโมทคอนโทรล"
      },
      {
        kanji: "ヒーター",
        character: "ヒーター",
        hint: "เครื่องทำความร้อน / ฮีตเตอร์",
        choices: ["ヒーター", "クーラー", "ボイラー", "トースター"],
        correct: 0,
        japaneseText: "ヒーター",
        explanation: "「ヒーター」 แปลว่า เครื่องทำความร้อน (Heater)"
      },
      {
        kanji: "スイッチ",
        character: "スイッチ",
        hint: "สวิตช์ไฟ / ปุ่มเปิดปิด",
        choices: ["スイッチ", "ハンドル", "レバー", "フック"],
        correct: 0,
        japaneseText: "スイッチ",
        explanation: "「スイッチ」 แปลว่า สวิตช์สำหรับเปิด-ปิดไฟฟ้า"
      },
      {
        kanji: "じゅうたん",
        character: "じゅうたん / カーペット",
        hint: "พรมปูพื้น",
        choices: ["じゅうたん", "たたみ", "カーテン", "クッション"],
        correct: 0,
        japaneseText: "じゅうたん",
        explanation: "「じゅうたん」 หรือ 「カーペット」 แปลว่า พรมผืนใหญ่ปูพื้นห้อง"
      },
      {
        kanji: "ひねる",
        character: "<ruby>水道<rt>すいどう</rt></ruby>の <ruby>蛇口<rt>じゃぐち</rt></ruby>を ひねる",
        hint: "บิด/หมุนก๊อกน้ำประปา",
        choices: ["ひねる", "おす", "ひく", "まわす"],
        correct: 0,
        japaneseText: "じゃぐちをひねる",
        explanation: "「ひねる」 แปลว่า บิดหรือหมุนด้วยนิ้วมือ เช่น บิดก๊อกน้ำ"
      },
      {
        kanji: "凍る",
        character: "<ruby>水<rt>みず</rt></ruby>が <ruby>凍<rt>こお</rt></ruby>る",
        hint: "น้ำกลายเป็นน้ำแข็ง / น้ำแข็งตัว",
        choices: ["こおる", "とける", "わく", "ながれる"],
        correct: 0,
        japaneseText: "みずがこおる",
        explanation: "「凍る (こおる)」 แปลว่า แข็งตัวเป็นน้ำแข็ง"
      },
      {
        kanji: "氷",
        character: "<ruby>氷<rt>こおり</rt></ruby>になる",
        hint: "กลายเป็นน้ำแข็ง",
        choices: ["こおりになる", "ゆきになる", "あめになる", "ゆになる"],
        correct: 0,
        japaneseText: "こおりになる",
        explanation: "「氷 (こおり)」 แปลว่า ก้อนน้ำแข็ง"
      },
      {
        kanji: "冷凍",
        character: "<ruby>冷凍<rt>れいとう</rt></ruby>して <ruby>保存<rt>ほぞん</rt></ruby>する",
        hint: "แช่แข็งเพื่อเก็บรักษาอาหาร",
        choices: ["れいとうしてほぞんする", "かいとうしてほぞんする", "かねつしてほぞんする", "れいぞうしてすてる"],
        correct: 0,
        japaneseText: "れいとうしてほぞんする",
        explanation: "「冷凍 (れいとう)」 แปลว่า แช่แข็งในช่องฟรีซ และ 「保存 (ほぞん)」 แปลว่า เก็บรักษา"
      },
      {
        kanji: "残り物",
        character: "<ruby>残<rt>のこ</rt></ruby>り<ruby>物<rt>もの</rt></ruby>を <ruby>温<rt>あたた</rt></ruby>める",
        hint: "อุ่นอาหารที่เหลือ",
        choices: ["のこりものをあたためる", "のこりものをひやす", "のこりものをすてる", "のこりものをかう"],
        correct: 0,
        japaneseText: "のこりものをあたためる",
        explanation: "「残り物 (のこりもの)」 แปลว่า อาหารที่เหลือ และ 「温める (あたためる)」 แปลว่า อุ่นให้ร้อน"
      },
      {
        kanji: "冷やす",
        character: "ビールを <ruby>冷<rt>ひ</rt></ruby>やす",
        hint: "แช่เบียร์ให้เย็น",
        choices: ["ひやす", "あたためる", "わかす", "こおらせる"],
        correct: 0,
        japaneseText: "ビールをひやす",
        explanation: "「冷やす (ひやす)」 แปลว่า ทำสิ่งของให้เย็นลง เช่น แช่เครื่องดื่มในตู้เย็น"
      },
      {
        kanji: "冷えている",
        character: "ビールが <ruby>冷<rt>ひ</rt></ruby>えている",
        hint: "เบียร์เย็นเจี๊ยบ / แช่เย็นอยู่",
        choices: ["ひえている", "あたたまっている", "こおっている", "くさっている"],
        correct: 0,
        japaneseText: "ビールがひえている",
        explanation: "「冷えている (ひえている)」 เป็นรูปสภาพ แปลว่า เย็นพร้อมดื่ม"
      },
      {
        kanji: "電源",
        character: "<ruby>電源<rt>でんげん</rt></ruby>を <ruby>入<rt>い</rt></ruby>れる",
        hint: "เปิดสวิตช์ไฟ / เสียบปลั๊กเปิดเครื่อง",
        choices: ["でんげんをいれる", "でんげんをきる", "でんげんをぬく", "でんげんをこわす"],
        correct: 0,
        japaneseText: "でんげんをいれる",
        explanation: "「電源を入れる (でんげんをいれる)」 แปลว่า เปิดเครื่อง / สับสวิตช์ไฟเข้าเครื่อง"
      },
      {
        kanji: "切る",
        character: "<ruby>電源<rt>でんげん</rt></ruby>を <ruby>切<rt>き</rt></ruby>る",
        hint: "ปิดเครื่อง / ดับสวิตช์ไฟ",
        choices: ["でんげんをきる", "でんげんをいれる", "でんげんをつける", "でんげんをあける"],
        correct: 0,
        japaneseText: "でんげんをきる",
        explanation: "「電源を切る (でんげんをきる)」 แปลว่า ปิดเครื่อง / ปิดสวิตช์ไฟ"
      },
      {
        kanji: "敷く",
        character: "じゅうたんを <ruby>敷<rt>し</rt></ruby>く",
        hint: "ปูพรม",
        choices: ["しく", "はく", "ぬぐ", "かける"],
        correct: 0,
        japaneseText: "じゅうたんをしく",
        explanation: "「敷く (しく)」 แปลว่า ปู (พรม, ฟูก, เสื่อ)"
      },
      {
        kanji: "暖める",
        character: "<ruby>部屋<rt>へや</rt></ruby>を <ruby>暖<rt>あたた</rt></ruby>める",
        hint: "ทำห้องให้อบอุ่น",
        choices: ["あたためる", "ひやす", "すずしくする", "くらくする"],
        correct: 0,
        japaneseText: "へやをあたためる",
        explanation: "「暖める (あたためる)」 ใช้กับการทำอุณหภูมิอากาศในห้องให้อบอุ่นขึ้น"
      },
      {
        kanji: "暖房",
        character: "<ruby>暖房<rt>だんぼう</rt></ruby>を つける",
        hint: "เปิดเครื่องทำความร้อน (ฮีตเตอร์)",
        choices: ["だんぼうをつける", "れいぼうをつける", "クーラーをつける", "せんぷうきをつける"],
        correct: 0,
        japaneseText: "だんぼうをつける",
        explanation: "「暖房 (だんぼう)」 แปลว่า ระบบทำความร้อน / ฮีตเตอร์"
      },
      {
        kanji: "効いている",
        character: "<ruby>冷房<rt>れいぼう</rt></ruby>が <ruby>効<rt>き</rt></ruby>いている",
        hint: "แอร์เย็นฉ่ำ (ระบบปรับอากาศทำงานได้ผลดีเยี่ยม)",
        choices: ["きいている", "こわれている", "とまっている", "きれている"],
        correct: 0,
        japaneseText: "れいぼうがきいている",
        explanation: "「効く (きく)」 แปลว่า ได้ผล / ออกฤทธิ์ได้ดี เช่น แอร์เย็นฉ่ำ"
      },
      {
        kanji: "日当たり",
        character: "<ruby>日当<rt>ひあ</rt></ruby>たりが いい",
        hint: "แสงแดดส่องถึงดี / ทิศทางรับแสงแดดดี",
        choices: ["ひあたりがいい", "ひあたりがわるい", "つきあたりがいい", "かぜあたりがいい"],
        correct: 0,
        japaneseText: "ひあたりがいい",
        explanation: "「日当たり (ひあたり)」 แปลว่า การที่แสงแดดส่องถึงห้อง"
      },
      {
        kanji: "日当たりが悪い",
        character: "<ruby>日当<rt>ひあ</rt></ruby>たりが <ruby>悪<rt>わる</rt></ruby>い",
        hint: "แดดส่องไม่ถึง / ห้องอับแสง",
        choices: ["ひあたりがわるい", "ひあたりがいい", "けしきがわるい", "へやがわるい"],
        correct: 0,
        japaneseText: "ひあたりがわるい",
        explanation: "「日当たりが悪い」 แปลว่า ทิศทางแสงแดดไม่ดีหรือแดดส่องไม่ถึงตัวห้อง"
      }
    ]
  }
};

// Expose to window and global
if (typeof window !== 'undefined') {
  window.n3SouMatomeData = n3SouMatomeData;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = n3SouMatomeData;
}

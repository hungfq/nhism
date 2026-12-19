/* =============================================================
 *  CONFIG — Sửa MỌI nội dung ở file này. Không cần đụng file khác.
 *  Lưu file, mở lại trang là thấy đổi ngay.
 * ============================================================= */
window.GIFT_CONFIG = {

    /* --- Tên gọi --- */
    herName: 'Nhism',          // tên/biệt danh của nàng
    myName: 'Hwng',               // tên bạn ký ở cuối thư

    /* --- Ngày bắt đầu yêu nhau (giờ Việt Nam +07:00) ---
       Định dạng: 'YYYY-MM-DDTHH:mm:ss+07:00'                       */
    startDate: '2023-05-13T20:00:00+07:00',

    /* --- Dòng chữ chạy ở đầu trang (gõ từng chữ) --- */
    taglines: [
        'Cảm ơn em vì đã ở đây.',
        'Mỗi ngày có em đều là ngày đẹp.',
        'Trang này anh làm riêng cho iem ❤️'
    ],

    /* --- Mốc kỷ niệm --- */
    timeline: [
        {date: '2022-11-29', title: 'Lần đầu gặp em', text: 'Ngầu quó'},
        {date: '2023-05-13', title: 'Ngày mình bắt đầu', text: 'Câu trả lời “ừ” của em là câu hay nhất anh từng nghe.'},
        {date: '2023-06-02', title: 'Chuyến đi đầu tiên', text: 'Có núi, có biển và có iemmm'},
        {date: '2024-10-18', title: 'Thăm baria', text: 'É hè hè, của ta....'}
    ],

    /* --- Ảnh ---
       Bỏ ảnh vào thư mục assets/photos/ rồi khai báo ở đây.
       Ảnh chưa có sẽ tự hiện khung placeholder dễ thương, không vỡ layout. */
    photos: [
        {src: 'assets/photos/1.png', caption: 'iem Nhím 2 tủi nè'},
        {src: 'assets/photos/2.png', caption: 'iem Nhím nữa nè'},
        {src: 'assets/photos/3.png', caption: 'Đi en nè'},
        {src: 'assets/photos/4.png', caption: 'Dallas nè'},
        {src: 'assets/photos/5.png', caption: 'Xinh quó hẹ hẹ'},
        {src: 'assets/photos/6.png', caption: 'Kĩ sư Nhism'}
    ],

    /* --- Lý do thương em (bấm nút rút ngẫu nhiên) --- */
    reasons: [
        'Vì em cười là anh hết mệt.',
        'Vì em kiên nhẫn với anh cả những lúc anh khó ưa.',
        'Vì em ăn gì cũng khen ngon, kể cả món anh nấu hỏng.',
        'Vì em nhớ những chi tiết nhỏ mà anh kể qua loa.',
        'Vì bên em anh được là chính mình, không cần cố gắng.',
        'Vì em làm những ngày bình thường trở nên đáng nhớ.',
        'Vì em dỗi rất nhanh mà làm lành còn nhanh hơn.',
        'Vì em là người anh muốn kể đầu tiên khi có chuyện vui.'
    ],

    /* --- Các dịp đặc biệt (Noel, 20/10, 29/11, ...) ---
       Chạm vào biểu tượng để hiện lời chúc. Mỗi dòng wish là một đoạn.
       hidden: true  -> ẩn mục đó (giữ nguyên nội dung để dùng lại năm sau).
       Xoá cả khối (hoặc để wish rỗng) thì mục cũng tự ẩn đi. */

    /* Giáng sinh — năm nay iem Nhím về quê, không ở cạnh anh.
       until: ngày cần đếm ngược tới; untilText dùng {n} cho số ngày còn lại;
       todayText hiện khi đã tới ngày (bỏ trống thì ẩn dòng đếm).
       flourish: hoạ tiết đầu thiệp; glyphs: những thứ rơi ra khi chạm. */
    xmas: {
        hidden: false,
        until: '2026-12-24',
        untilText: 'Còn {n} ngày nữa là Noel 🎄',
        todayText: 'Giáng sinh an lành nha iem 🎄',
        badge: '🎄 24 · 12 🎄',
        title: 'Giáng sinh xa iem',
        sub: 'Năm nay iem Nhím về quê rồi, Noel này anh đón một mình ❄️',
        emoji: '🎄',
        cta: 'Chạm để mở quà Noel 🎁',
        flourish: '❄ ✦ ❄',
        glyphs: ['❄️', '🎄', '⭐', '🎁', '💜'],
        wish: [
            'Noel năm nay iem Nhím về quê, phố vẫn sáng đèn mà bên cạnh anh lại trống mất một chỗ.',
            'Anh không được nắm tay iem đi xem cây thông, không được cùng iem ăn gì đó nóng hổi giữa trời lạnh — nên anh gửi tạm trang này, thay anh ở cạnh iem.',
            'Mong iem có một mùa Giáng sinh thật ấm ở nhà: ăn thật nhiều đồ mẹ nấu, ngủ thật ngon, và cười thật nhiều bên gia đình.',
            'Xa một chút thôi mà nhớ thì nhiều lắm. Iem nhớ giữ ấm, rồi về với anh nha. Noel sau mình đón cùng nhau 🎄'
        ]
    },

    /* Kỷ niệm ngày gặp nhau 29/11 — đã qua, đang ẩn.
       date là ngày gốc, dùng để đếm số năm/ngày còn lại */
    day2911: {
        hidden: true,
        date: '2022-11-29',
        badge: '💜 29 · 11 💜',
        title: 'Ngày mình gặp nhau',
        sub: '29/11 — ngày anh lần đầu gặp iem Nhím ✨',
        emoji: '💌',
        cta: 'Chạm để mở thư 💜',
        wish: [
            'Mấy năm trước, vào đúng ngày này, anh gặp một cô gái ngầu quó — và mọi thứ bắt đầu từ đó.',
            'Cảm ơn iem vì đã xuất hiện, đã ở lại, và đã cùng anh đi qua từng ấy ngày.',
            'Chúc mừng kỷ niệm ngày mình gặp nhau. Mong năm nào mình cũng cùng nhau nhớ lại ngày này nhé.'
        ]
    },

    /* Ngày Phụ nữ Việt Nam 20/10 — đã qua, đang ẩn */
    day2010: {
        hidden: true,
        badge: '🌸 20 · 10 🌸',
        title: 'Chúc mừng 20/10',
        sub: 'Một ngày của riêng iem — Ngày Phụ nữ Việt Nam 🌷',
        cta: 'Chạm để nhận hoa 💐',
        wish: [
            'Gửi tới người con gái anh thương nhất: chúc iem ngày 20/10 thật nhiều niềm vui.',
            'Cảm ơn em đã vừa dịu dàng vừa mạnh mẽ, đáng yêu theo cách của riêng mình.',
            'Mong em luôn được yêu thương, được chiều, và luôn cười thật tươi như hôm nay nhé.'
        ]
    },

    /* --- Lá thư trong hộp quà (mỗi dòng là một đoạn) --- */
    letter: {
        title: 'Gửi em,',
        paragraphs: [
            'Anh không giỏi nói mấy lời ngọt ngào, nên anh ngồi gõ từng dòng này cho iem.',
            'Cảm ơn em vì đã đi cùng anh qua những ngày dễ và cả những ngày không dễ chút nào. Có em, mọi thứ nhẹ đi rất nhiều.',
            'Anh không hứa những điều to tát. Anh chỉ hứa sẽ cố gắng mỗi ngày, để em luôn thấy mình được thương.',
            'Yêu em, nhiều hơn hôm qua một chút.'
        ]
    },

    /* --- Dòng cuối trang --- */
    footerNote: 'Làm bằng tay, bằng HTML, và bằng thương em.',

    /* --- Nhạc nền (tuỳ chọn) ---
       Để null nếu không dùng. Nếu dùng: bỏ file vào assets/song.mp3
       rồi đổi thành 'assets/song.mp3' — nút bật nhạc sẽ tự hiện. */
    music: null
};

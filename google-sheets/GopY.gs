/**
 * Nhận góp ý từ trang "Tuyến đường Nguyễn Thị Lầu" và ghi vào Google Sheets.
 *
 * Cách dùng:
 * 1. Mở script.google.com → Dự án mới (hoặc từ bảng tính: Tiện ích → Apps Script).
 * 2. Xóa hết mã có sẵn, dán toàn bộ file này vào, bấm Lưu.
 * 3. Sửa MA_BI_MAT bên dưới thành một chuỗi do bạn tự đặt (giống giá trị SHEETS_TOKEN trên Render).
 * 4. (Tùy chọn) Điền EMAIL_BAO_TIN để nhận email mỗi khi có góp ý mới.
 * 5. Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web
 *    - Thực thi với tư cách: Tôi
 *    - Người có quyền truy cập: Bất kỳ ai
 *    Bấm Triển khai, cấp quyền, rồi sao chép "URL ứng dụng web".
 */

const MA_BI_MAT = 'DOI_THANH_MA_BI_MAT_CUA_BAN';
const EMAIL_BAO_TIN = ''; // ví dụ: 'nhuttaodtn01072025@gmail.com' ; để trống nếu không cần
const ID_BANG_TINH = '1X0napxDGg8YcF3eOC9I5uHt39Oip8ZBYYFVT4kAbevk';
const TEN_TRANG_TINH = 'Góp ý';
const TIEU_DE_COT = ['Thời gian', 'Họ tên', 'SĐT / Đơn vị', 'Nội dung góp ý', 'Trạng thái xử lý', 'Người xử lý', 'Ghi chú'];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    if (data.token !== MA_BI_MAT) {
      return traVe_({ok: false, error: 'unauthorized'});
    }

    const sheet = layTrangTinh_();
    const thoiGian = data.createdAt ? new Date(data.createdAt) : new Date();
    sheet.appendRow([
      thoiGian,
      chongCongThuc_(data.author),
      chongCongThuc_(data.phoneOrUnit),
      chongCongThuc_(data.message),
      'Mới',
      '',
      '',
    ]);

    if (EMAIL_BAO_TIN) {
      MailApp.sendEmail({
        to: EMAIL_BAO_TIN,
        subject: '[Góp ý tuyến đường Nguyễn Thị Lầu] ' + (data.author || 'Người dân'),
        body:
          'Có góp ý mới trên trang tuyến đường Nguyễn Thị Lầu:\n\n' +
          'Họ tên: ' + (data.author || '') + '\n' +
          'SĐT / Đơn vị: ' + (data.phoneOrUnit || '') + '\n' +
          'Nội dung: ' + (data.message || '') + '\n\n' +
          'Xem toàn bộ góp ý: ' + SpreadsheetApp.openById(ID_BANG_TINH).getUrl(),
      });
    }

    return traVe_({ok: true});
  } catch (err) {
    return traVe_({ok: false, error: String(err)});
  }
}

function layTrangTinh_() {
  const ss = SpreadsheetApp.openById(ID_BANG_TINH);
  let sheet = ss.getSheetByName(TEN_TRANG_TINH);
  if (!sheet) sheet = ss.insertSheet(TEN_TRANG_TINH);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(TIEU_DE_COT);
    sheet.getRange(1, 1, 1, TIEU_DE_COT.length).setFontWeight('bold').setBackground('#0B4EA2').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(4, 420);
  }
  return sheet;
}

/** Không cho nội dung người dân gửi bị Sheets hiểu là công thức. */
function chongCongThuc_(value) {
  const s = String(value == null ? '' : value);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

/** Chạy hàm này một lần trong trình chỉnh sửa để cấp quyền và tạo dòng tiêu đề. */
function kiemTra() {
  const sheet = layTrangTinh_();
  Logger.log('Đã sẵn sàng: ' + sheet.getParent().getName() + ' / ' + sheet.getName());
}

function traVe_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

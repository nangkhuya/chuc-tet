# Thiệp Tết

Ứng dụng web cài đặt được để chỉnh sửa và xuất thiệp Tết. Ảnh và font được nhúng trong `index.html`.

## Chạy tại máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000/ . Sau lần tải đầu tiên, ứng dụng có thể mở offline khi service worker đã kích hoạt.

## GitHub Pages

Trong Settings → Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/(root)` rồi Save. Địa chỉ dự kiến là https://nangkhuya.github.io/chuc-tet/ .

## Cập nhật

Chỉnh `index.html` và tăng `VERSION` trong `sw.js` (ví dụ từ `v1` lên `v2`) mỗi khi phát hành thay đổi để trình duyệt tải phiên bản mới. Manifest và biểu tượng nằm trong `manifest.webmanifest` và `icons/`.

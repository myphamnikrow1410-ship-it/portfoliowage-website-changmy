# Pham Hong Chang My — Research & Data Analysis Portfolio

Website portfolio tĩnh dành cho định hướng **Data Analysis & Visualization, Market Research và Research & Data Analysis**. Hai trang dùng HTML5, CSS3 và JavaScript thuần. Tất cả nội dung có sẵn trong HTML; website không cần framework, npm, backend, database hay bước build trên Vercel.

## Bản bàn giao

- Trang chủ: `/`.
- Case study HiTalent: `/projects/hitalent/`.
- Tám section: Profile → About Me → Education → projects → achievements → Skills & Tools → Certifications & Languages → Contact.
- **Chỉ HiTalent có nút View**, dẫn trực tiếp đến `https://hitalent-portfolio.vercel.app/`. Case study nội bộ vẫn được giữ nguyên tại `/projects/hitalent/`. Sân Vui và StepUpEdu là card trình bày tĩnh, không có liên kết, trang con hoặc sự kiện điều hướng.
- CV PDF, chân dung, ba ảnh dự án, favicon và font Inter đều được lưu trong dự án. Không cần tải font từ Google Fonts/CDN khi mở trang.
- Theme sáng/tối, menu mobile, liên kết section, sao chép email và email/điện thoại được giữ nguyên. Hai nút Explore projects và Download CV đã được bỏ khỏi hero theo yêu cầu; CV PDF vẫn có đầy đủ trong assets.

## 1. Xem trên máy tính

Giải nén `Chang_My_Research_Data_Portfolio_Updated.zip`. Ngay bên trong sẽ thấy `public/`, `src/`, `scripts/`, `vercel.json` và tài liệu hướng dẫn; không có thư mục ngoài lồng thêm.

Có thể mở nhanh `public/index.html` bằng trình duyệt. Để thử đường dẫn giống website online, mở terminal tại thư mục chứa `vercel.json` và chạy một trong hai lệnh nếu máy đã có Python 3:

| Hệ điều hành | Lệnh |
| --- | --- |
| Windows | `py -m http.server 8000 --bind 127.0.0.1 --directory public` |
| macOS / Linux | `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` |

Mở http://localhost:8000/ và http://localhost:8000/projects/hitalent/. Nhấn Ctrl+C trong terminal để dừng. Không cần `npm install` hay `npm run build`. Chế độ mở file trực tiếp có thể bị trình duyệt hạn chế font, clipboard hoặc lưu theme; preview qua localhost phù hợp hơn để kiểm tra đầy đủ.

## 2. Cấu trúc dự án

| Đường dẫn | Nội dung |
| --- | --- |
| `public/index.html` | Trang chủ hoàn chỉnh |
| `public/projects/hitalent/index.html` | Case study HiTalent |
| `public/assets/styles.css` | Design system, responsive, theme sáng/tối |
| `public/assets/site.js` | Menu mobile, trạng thái navigation, theme, copy email, hỗ trợ mở file local |
| `public/assets/theme-init.js` | Khôi phục theme đã chọn trước khi CSS tải |
| `public/assets/favicon.svg` | Monogram MY |
| `public/assets/images/portrait.webp` | Chân dung trích từ CV mới, 280 × 420 |
| `public/assets/images/hitalent.webp` | Ảnh HiTalent gốc từ portfolio trước |
| `public/assets/images/san-vui.webp` | Ảnh Sân Vui gốc từ portfolio trước |
| `public/assets/images/stepupedu.webp` | Ảnh đính kèm StepUpEdu nguyên bản, 1600 × 1280 |
| `public/assets/documents/Pham-Hong-Chang-My-CV.pdf` | CV PDF mới nguyên bản, đủ ba trang |
| `public/assets/fonts/InterVariable.woff2` | Font Inter được host cục bộ |
| `public/assets/fonts/OFL.txt` | Giấy phép font |
| `src/content.json` | Dữ liệu nội dung để biên tập về sau |
| `scripts/build.mjs` | Công cụ tạo lại hai HTML, chỉ dùng khi biên tập dữ liệu |
| `vercel.json` | Cấu hình publish `public/`, không chạy install/build |
| `.gitignore` | Bỏ qua thư mục công cụ và tệp hệ điều hành |
| `DEPLOYMENT-QA.txt` | Các kiểm tra đã thực hiện và giới hạn |
| `README.md` | Tài liệu này |

Chỉ `public/` được Vercel phục vụ cho người xem. Source, công cụ biên tập và tài liệu ở ngoài thư mục này không được publish như tài nguyên website.

## 3. Đưa lên GitHub

### Nếu dùng repository hiện có

1. Mở repository trên GitHub, chọn nhánh `main`, rồi **Code → Download ZIP** để sao lưu. Giữ bản sao này riêng trước khi cập nhật.
2. Dùng GitHub Desktop để clone repository, chọn `main`, rồi **Fetch origin / Pull origin**. Nếu đang có thay đổi chưa lưu trên máy, lưu riêng trước khi thay nội dung website.
3. Trong bản clone đã sao lưu, thay bộ tệp website cũ bằng **toàn bộ nội dung đã giải nén** của ZIP mới. Giữ thư mục `.git/`. Chuyển các tệp riêng chưa rõ mục đích sang bản sao lưu thay vì xóa chúng. Không giữ bản website cũ trùng ở root, output `dist` cũ, `package.json`/script build hoặc `.npmrc` cũ chỉ dành cho phiên bản trước; bản bàn giao này không sử dụng chúng.
4. Kiểm tra `vercel.json` nằm cùng cấp với `public/`, `src/`, `scripts/`. Không đặt tất cả trong một folder ngoài khác, không upload chỉ file ZIP, và không kéo nội dung của `public/` ra root.
5. Kiểm tra danh sách thay đổi trong GitHub Desktop, **Commit to main**, rồi **Push origin**. Nếu main được bảo vệ, commit qua một branch mới và merge pull request.

### Nếu dùng repository mới

Tạo repository trống, clone bằng GitHub Desktop, sao chép toàn bộ nội dung đã giải nén vào đó, commit và push. Có thể dùng **Add file → Upload files** trên GitHub nếu trình duyệt giữ nguyên cấu trúc thư mục; kiểm tra lại hai đường dẫn `public/index.html` và `public/projects/hitalent/index.html` sau khi upload.

## 4. Deploy bằng Vercel

Chọn **Add New → Project** rồi import GitHub repository, hoặc dùng project Vercel hiện có.

| Thiết lập | Giá trị |
| --- | --- |
| Production Branch | `main` |
| Root Directory | Gốc repository, nơi có `vercel.json` — để trống hoặc `.` tùy giao diện; không chọn `public` ở đây |
| Framework Preset | `Other` |
| Output Directory | `public` |
| Build Command | Để trống |
| Install Command | Để trống |

File `vercel.json` đã đặt `framework: null`, output `public`, hai command rỗng và `trailingSlash: true`. Không thêm command trỏ tới `scripts/build...`, không chọn Next.js/Vite và không cần khai báo Node engine cho việc phục vụ website này.

Nếu dashboard còn các lệnh cũ như `npm run build:deploy`, xóa override đó hoặc đặt đúng bảng trên. Nếu còn biến môi trường npm cũ như `npm_config_cache_dir`, chỉ bỏ biến đó nếu nó thuộc cấu hình cũ của portfolio; dự án mới không dùng npm cache.

Sau khi push, kiểm tra Vercel deploy **đúng commit mới**. Nếu cần Redeploy, chọn deployment của commit vừa cập nhật; redeploy commit cũ sẽ tiếp tục xuất bản nội dung cũ. Sau trạng thái **Ready**, mở Production URL và kiểm tra:

1. `/` tải đủ tám section, ảnh, theme và navigation.
2. `/projects/hitalent/` mở trực tiếp được và Back to Projects quay về trang chủ.
3. Nút View của HiTalent mở đúng `https://hitalent-portfolio.vercel.app/`; Sân Vui và StepUpEdu không mở trang nào khi click. Mục Achievements trên navigation cuộn đến `#achievements`.
4. CV vẫn mở được tại `/assets/documents/Pham-Hong-Chang-My-CV.pdf`; Email Me dùng `mailto:myphamnikrow1410@gmail.com` để mở ứng dụng email đã cấu hình trên thiết bị.
5. Thử cửa sổ riêng tư chưa đăng nhập và màn hình mobile trước khi chia sẻ link. Nếu URL preview bị yêu cầu đăng nhập, kiểm tra Deployment Protection của Vercel; website không tự yêu cầu tài khoản.

Cấu hình được đối chiếu với tài liệu chính thức:
- https://vercel.com/docs/builds/configure-a-build#skip-build-step
- https://vercel.com/docs/project-configuration/vercel-json

Bản bàn giao này chưa được publish vào tài khoản Vercel của bạn. URL portfolio dùng cho canonical/Open Graph lấy từ CV: `https://portfolio-website-changmy.vercel.app/`. Metadata này không tự tạo deployment. Các liên kết nội bộ dùng đường dẫn tương đối nên vẫn hoạt động khi Vercel cấp một domain khác.

## 5. Cập nhật nội dung về sau — tùy chọn

Bản ZIP đã có hai HTML hoàn chỉnh, không cần chạy bước này để deploy.

Khi muốn biên tập bằng dữ liệu, sửa `src/content.json`, rồi chạy tại gốc dự án:

```sh
node scripts/build.mjs
```

Công cụ chỉ sử dụng module tích hợp của Node, đã chạy kiểm tra bằng Node 24.22.3. Nó đọc JSON, xác nhận assets được tham chiếu và ghi hai trang vào `public/`. Commit cả dữ liệu lẫn HTML sau khi tạo lại. CSS và JavaScript được chỉnh trực tiếp trong `public/assets/`.

Nếu sau này thay domain chính, cập nhật `profile.portfolio` và chạy lại công cụ để canonical/Open Graph khớp domain mới. Đây là bước bảo trì metadata tùy chọn, không phải yêu cầu để bản bàn giao chạy trên Vercel.

## 6. Nguồn nội dung và tài nguyên

- **CV Pham Hong Chang My.pdf** mới là nguồn chuẩn cho thông tin cá nhân, định hướng, About Me, education, trách nhiệm của ba dự án, thành tích, kỹ năng, chứng chỉ, TOEIC và các liên kết được nhúng trong PDF.
- Chân dung được trích trực tiếp từ CV và chuyển sang WebP lossless, giữ đủ ảnh gốc. Hai ảnh HiTalent/Sân Vui được giữ nguyên từ source portfolio được cung cấp.
- `stepupedu.webp` giống hệt file `image(4).webp` đính kèm, không chỉnh màu, nội dung, bố cục hay tỷ lệ. Đây là **UI design artifact**, không phải LMS đang hoạt động.
- Case study HiTalent giữ sáu phần phân tích, chín mục deliverable và công cụ dự án từ portfolio trước. Các số lượng artifacts là nội dung nguồn đã có, không phải kết quả mới tự bổ sung từ CV hiện tại. Bốn trách nhiệm nghiên cứu trên trang này đã đồng bộ CV mới.
- User Story Map, ERD, AS-IS/TO-BE BPMN, SRS và UI mockups dẫn tới website tài liệu HiTalent đã có. Use Cases, User Flows và State Diagrams giữ tên/số lượng nhưng không có link riêng do chưa có URL độc lập được xác nhận. Không có link placeholder.
- Sáu link chứng chỉ và link TOEIC giữ đúng PDF. Quyền truy cập ở Google Drive do chủ tài liệu quản lý.
- Font Inter lấy từ https://github.com/rsms/inter/tree/master/docs/font-files, dùng giấy phép SIL Open Font License đi kèm trong `public/assets/fonts/OFL.txt`. Font được phân phối nguyên bản, không thay đổi.

Không có ảnh placeholder cần thay thế. Không có analytics, API key, secret, OAuth, backend hay form gửi email trên server. Nút email sử dụng `mailto:` và phụ thuộc ứng dụng email của người xem.

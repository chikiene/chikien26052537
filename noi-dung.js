/* Nội dung học phần. Mỗi mục minh chứng gồm tên tệp (trong media) và chú thích.
   Có thể thay ảnh cùng tên hoặc khai báo thêm một cặp [tệp, chú thích].
   Ảnh từ báo cáo chỉ được trích phần liên quan. */
const duAn = [
  {
    short:'Quản lý tệp',name:'Quản lý tệp và thư mục',chapter:'Máy tính và các thiết bị ngoại vi',ref:'Bài tập 1 · Mục 1.4',
    title:'Thao tác cơ bản với tệp tin và thư mục',desc:"Từ lúc mở File Explorer đến khi khôi phục bản ghi chú, mình đã vướng hai lỗi về vị trí và loại tệp.",
    goal:"Mình tập quản lý tệp trên Windows. Sau mỗi lần sao chép, di chuyển hay xóa, mình cần biết bản gốc còn ở đâu và có thể lấy lại bản vừa xóa bằng cách nào.",
    tools:["File Explorer", "Recycle Bin"],
    steps:[
      ["Mở File Explorer", "Mình nhấn Windows + E. Cửa sổ mở ở Quick access, bên trái là các lối tắt, bên phải là những thư mục thường dùng.", 1],
      ["Kiểm tra ổ đĩa D", "Trong This PC, mình nhấp đúp vào New Volume (D:) và nhìn lại đường dẫn trên thanh địa chỉ. Sau đó mình chuyển sang Downloads để làm bài.", 2],
      ["Tạo thư mục thực hành", "Ở khoảng trống trong Downloads, mình nhấp chuột phải, chọn New → Folder, nhập tên ThucHanh_HaChiKien rồi nhấn Enter.", 3],
      ["Kiểm tra thư mục vừa tạo", "Khi mở ThucHanh_HaChiKien, mình thấy tên thư mục ở cuối đường dẫn. Dòng “This folder is empty” cho biết bên trong còn trống.", 4],
      ["Tạo tệp văn bản GhiChu.txt", "Mình chọn New → Text Document và đặt tên GhiChu.txt. Nhìn lại ảnh, mình mới thấy tệp 0 KB nằm ngay trong Downloads, cùng cấp với ThucHanh_HaChiKien. Muốn tạo tệp bên trong, mình cần mở thư mục thực hành trước.", 5],
      ["Đổi tên tệp ghi chú", "Mình chọn GhiChu.txt, nhấn F2, đổi tên thành GhiChuQuanTrong.txt rồi nhấn Enter. Cột Type vẫn ghi Text Document. Nếu Windows ẩn đuôi tệp, chỉ cần nhập GhiChuQuanTrong để tránh lặp đuôi .txt.", 6],
      ["Tạo thư mục con TaiLieu", "Mình mở lại ThucHanh_HaChiKien và chọn New → Folder để tạo TaiLieu. Thanh địa chỉ cho biết thư mục cha, còn cột Type ghi File folder.", 7],
      ["Sao chép tệp ghi chú vào TaiLieu", "Tại Downloads, mình chọn GhiChuQuanTrong.txt và nhấn Ctrl + C. Mình mở ThucHanh_HaChiKien → TaiLieu, nhấn Ctrl + V rồi kiểm tra cả hai nơi. Bản gốc vẫn ở Downloads.", 8],
      ["Di chuyển bằng Cut và Paste", "Mình tạo mục DiChuyen.txt trong ThucHanh_HaChiKien, nhấn Ctrl + X rồi mở TaiLieu và nhấn Ctrl + V. Lúc kiểm tra, mình thấy cột Type ghi File folder. Hóa ra mình đã tạo nhầm thư mục. Cách sửa là tạo lại bằng New → Text Document, kiểm tra loại tệp rồi mới di chuyển.", 9],
      ["Đưa bản sao vào Thùng rác", "Trong TaiLieu, mình chọn bản sao GhiChuQuanTrong.txt và nhấn Delete. Lúc này thư mục chỉ còn DiChuyen.txt. Bản ghi chú gốc ở Downloads vẫn nguyên vẹn.", 10],
      ["Kiểm tra trước khi xóa vĩnh viễn", "Mình chọn DiChuyen.txt và nhấn Shift + Delete. Hộp thoại hiện “Delete Folder”, trong khi mục cần xóa là tệp văn bản. Lúc này cần chọn No để hủy, tạo lại đúng tệp rồi kiểm tra hộp thoại “Delete File”. Nếu chọn Yes, Windows sẽ xóa mục đó mà không qua Thùng rác.", 11],
      ["Khôi phục tệp ghi chú", "Trong Recycle Bin, mình tìm GhiChuQuanTrong.txt và xem cột Original Location để chọn đúng bản đã xóa từ TaiLieu. Mình nhấp chuột phải, chọn Restore rồi mở lại TaiLieu. Tệp đã trở về đúng chỗ, cột Type ghi Text Document.", 12]
    ],
    analysis:"Sau khi khôi phục, mình có hai bản GhiChuQuanTrong.txt, một ở Downloads và một ở TaiLieu. Với thao tác Copy, đây là kết quả mình cần. Còn với Cut, mình phải quay lại thư mục nguồn để chắc rằng mục vừa chuyển đã rời khỏi đó.",
    lesson:"Trước đây mình chỉ nhìn tên tệp. Từ lần tạo nhầm thư mục DiChuyen.txt, mình có thói quen nhìn thêm thanh địa chỉ và cột Type, nhất là trước khi nhấn Delete.",
    evidence:'Cấu trúc thư mục trên Windows',description:'12 thao tác trên Windows, từ mở File Explorer đến khôi phục tệp.',type:'anh',
    media:[
      ["truy-cap-nhanh.webp", "Mở File Explorer ở mục Quick access để xem các thư mục thường dùng."],
      ["o-dia-d.webp", "Truy cập ổ D và kiểm tra vị trí trên thanh địa chỉ."],
      ["thu-muc.webp", "Tạo thư mục ThucHanh_HaChiKien trong Downloads."],
      ["thu-muc-trong.webp", "Mở thư mục vừa tạo và kiểm tra thư mục còn trống."],
      ["ghi-chu.webp", "Tệp GhiChu.txt đang ở Downloads, cùng cấp với thư mục thực hành."],
      ["doi-ten.webp", "Đổi tên thành GhiChuQuanTrong.txt và giữ nguyên loại tệp văn bản."],
      ["tai-lieu.webp", "Tạo thư mục con TaiLieu bên trong ThucHanh_HaChiKien."],
      ["sao-chep.webp", "Kiểm tra bản sao của GhiChuQuanTrong.txt trong TaiLieu."],
      ["kieu-tep.webp", "Cột Type cho thấy DiChuyen.txt là thư mục dù tên có đuôi .txt."],
      ["xoa-ban-sao.webp", "Sau khi xóa bản sao ghi chú, trong TaiLieu chỉ còn thư mục DiChuyen.txt."],
      ["xac-nhan.webp", "Hộp thoại Delete Folder cảnh báo thao tác xóa vĩnh viễn một thư mục."],
      ["khoi-phuc.webp", "GhiChuQuanTrong.txt trở lại TaiLieu sau khi khôi phục từ Thùng rác."]
    ]
  },
  {
    short:'Tìm kiếm học thuật',name:'Tìm kiếm và đánh giá thông tin',chapter:'Khai thác dữ liệu và thông tin',ref:'Bài tập 2 · Mục 2.4',
    title:'Tìm kiếm và đánh giá thông tin học thuật',desc:'Đối chiếu 12 nguồn về điện mặt trời để chọn tài liệu có thể trả lời một câu hỏi kỹ thuật cụ thể.',
    goal:"Mình tìm tài liệu về hai thuật toán bám điểm công suất cực đại (MPPT) trong hệ thống điện mặt trời. Mình muốn biết phương pháp nhiễu và quan sát (P&O) khác phương pháp điện dẫn gia tăng (INC) thế nào về độ chính xác và độ phức tạp.",
    tools:['Google Scholar','IEEE Xplore','Google Search'],
    steps:[
      ["Xác định câu hỏi tìm kiếm", "Công suất của tấm pin thay đổi theo bức xạ và nhiệt độ. Mình tập trung vào cách hai thuật toán điều khiển bộ biến đổi DC–DC để khai thác công suất của tấm pin."],
      ["Tra bài báo trên Google Scholar và IEEE Xplore", "Mình tìm bằng bốn cụm “maximum power point tracking”, “perturb and observe”, “incremental conductance” và “photovoltaic array modeling”. Mình ưu tiên bài trên tạp chí IEEE từ năm 2005 trở đi, được trích dẫn nhiều hoặc mô tả rõ phương pháp so sánh."],
      ["Bổ sung sách và nguồn mở", "Để hiểu nguyên lý của dàn pin và bộ biến đổi, mình tra thêm sách chuyên khảo. Với nguồn web, mình đọc biểu đồ của NREL, báo cáo thị trường của IEA PVPS và mục MPPT trên Wikipedia."],
      ["Lập danh mục 12 tài liệu", "Mình đánh mã A1–A6 cho sáu bài báo, B1–B3 cho ba cuốn sách và W1–W3 cho ba nguồn web. Mỗi mã giúp mình tra lại tác giả, năm xuất bản hoặc đường dẫn khi chấm điểm."],
      ["Chấm điểm từng nguồn", "Năm tiêu chí gồm chuyên môn của tác giả, cơ quan xuất bản, phương pháp nghiên cứu, mức độ được trích dẫn trên Google Scholar và tính cập nhật. Mỗi tiêu chí từ 1 đến 5 điểm, tối đa 25 điểm cho một tài liệu."],
      ["Xếp hạng và chọn tài liệu để đối chiếu", "Mình cộng điểm, xếp các nguồn bằng điểm vào cùng hạng và ghi nhận xét. Bài A3 của Sera và cộng sự đứng đầu với 23/25 điểm. Bài này có cả phân tích lẫn thực nghiệm so sánh P&O với INC.", 1]
    ],
    analysis:"Năm nguồn A1, A2, A4, A5 và W1 cùng đạt 22/25 điểm. Nếu chỉ nhìn thứ hạng, mình dễ chọn nhầm W1. Biểu đồ của NREL cho biết hiệu suất tế bào quang điện, còn câu hỏi của mình liên quan đến thuật toán điều khiển. Bài A3 phù hợp hơn vì đặt hai thuật toán trong cùng một nghiên cứu.",
    lesson:"Mình dùng sách để học nguyên lý, bài tổng quan để tìm thuật ngữ và bài thực nghiệm để so sánh. Wikipedia được 11/25 điểm, nên mình chỉ tra cách gọi rồi kiểm tra lại trong bài báo. Điểm xếp hạng nguồn chưa cho mình kết luận thuật toán nào tốt hơn.",
    evidence:'Bảng đánh giá 12 nguồn về MPPT',description:'Bảng xếp hạng 12 tài liệu và kết quả lọc theo từ khóa trong danh mục.',type:'bang',
    media:[
      ["bang-nguon.webp", "Bảng xếp hạng 12 nguồn trong báo cáo, gồm điểm thành phần, tổng điểm và nhận xét."],
      ["tra-cuu.webp", "Kết quả lọc theo từ khóa “MPPT” trong danh mục 12 tài liệu của bài thực hành."]
    ]
  },
  {
    short:'Viết prompt',name:'Viết prompt hiệu quả',chapter:'Tổng quan về trí tuệ nhân tạo',ref:'Bài tập 2 · Mục 3.4',
    title:'Viết prompt hiệu quả cho các tác vụ học tập',desc:'So sánh chín lượt thử trên ChatGPT để tóm tắt, giải thích và tạo câu hỏi về hiệu ứng nhà kính.',
    goal:"Cùng một chủ đề là hiệu ứng nhà kính, mình muốn dùng ChatGPT để tóm tắt bài đọc, giải thích hai dạng hiệu ứng và tạo câu hỏi ôn tập. Với mỗi việc, mình thử ba cách đặt câu lệnh rồi so sánh kết quả.",
    tools:['ChatGPT','Bảng đối chiếu'],
    steps:[
      ["Chuẩn bị bài đọc và ba tác vụ", "Mình mở ChatGPT, chọn đoạn tài liệu về hiệu ứng nhà kính và ghi lại kết quả theo từng phiên bản của câu lệnh.", 1],
      ["Đối chiếu với đoạn đọc ban đầu", "Yêu cầu ban đầu khá ngắn. Theo ghi chép trong báo cáo, câu trả lời chỉ khoảng hai câu, chưa tách rõ nguyên nhân và giải pháp.", 2],
      ["Thử giới hạn độ dài và cách trình bày", "Mình yêu cầu tóm tắt bằng tiếng Việt trong 100–120 từ, chia thành năm ý cho sinh viên. Ở lần thứ ba, mình giao vai chuyên gia, chia nhỏ yêu cầu và đưa mẫu trình bày để so sánh hai dạng hiệu ứng nhà kính.", 3],
      ["Thay đổi cách giải thích khái niệm", "Bản giải thích đầu khá dài nên mình yêu cầu bảng ba cột. Ở lượt nâng cao, ChatGPT ví khí quyển như chiếc chăn bông quanh Trái Đất và kết thúc bằng một câu đố."],
      ["Thử làm đề ôn tập", "Lần đầu mình nhận được năm câu trắc nghiệm nhưng thiếu đáp án. Mình bổ sung yêu cầu giải thích đáp án rồi thử chia câu hỏi theo trình độ. Đề cuối có thêm hai câu tự luận gắn với tình huống thực tế."],
      ["Đối chiếu chín kết quả", "Mình so từng phiên bản theo mục đích sử dụng. Bảng giúp phân biệt hai khái niệm, còn phần giải thích đáp án giúp mình biết vì sao một lựa chọn sai. Khi tóm tắt, mình còn phải kiểm tra từng ý với đoạn đọc."]
    ],
    analysis:"Khi xem lại lượt tóm tắt thứ hai, mình nhận ra đã yêu cầu nêu giải pháp trong khi đoạn đọc chỉ trình bày hiện tượng, nguyên nhân và hệ quả. Mình còn yêu cầu chỉ dùng thông tin có trong đoạn đó. Một bản trả lời đủ năm ý vẫn có thể làm mình bỏ qua chỗ mâu thuẫn này.",
    lesson:"Trước khi gửi câu lệnh, mình đọc lại tài liệu và thử tự trả lời từng yêu cầu. Nếu đoạn đọc thiếu thông tin, mình muốn ChatGPT đánh dấu chỗ thiếu để mình tra thêm.",
    evidence:'Thử nghiệm prompt trên ChatGPT',description:'Đoạn đọc ban đầu, câu lệnh cụ thể và phần trả lời theo từng ý.',type:'anh',
    media:[
      ["bat-dau-chatgpt.webp", "Giao diện ChatGPT khi bắt đầu thử nghiệm."],
      ["tai-lieu-goc.webp", "Đoạn đọc về hiệu ứng nhà kính và hình ChatGPT tạo. Các tỷ lệ trong hình không có trong đoạn gốc."],
      ["cau-lenh.webp", "Yêu cầu tóm tắt 100–120 từ và phần trả lời theo từng ý."],
      ["cho-phan-hoi.webp", "Ảnh chụp trong lúc ChatGPT đang xử lý lượt tiếp theo. Đoạn đầu vào xuất hiện hai lần."]
    ]
  },
  {
    short:'Hợp tác trực tuyến',name:'Hợp tác trực tuyến',chapter:'Giao tiếp và hợp tác trong môi trường số',ref:'Bài tập 3 · Mục 4.4',
    title:'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',desc:'Phối hợp với ba bạn để làm tài liệu ôn tập Nguyên lý kế toán và kiểm tra lời giải do AI tạo.',
    goal:'Trong dự án “Ứng dụng AI hỗ trợ ôn tập học phần Nguyên lý kế toán”, bốn thành viên lớp Kế toán kiểm toán 1 làm việc từ xa trong một tuần. Nhóm dùng AI để soạn tài liệu ôn tập chương “Tài khoản và ghi sổ kép”. Mình phụ trách kiểm chứng nội dung theo giáo trình, lập bảng đối chiếu và tổng hợp báo cáo.',
    tools:['Trello','Google Docs','Google Drive','Microsoft Teams'],
    steps:[
      ["Nhận việc và đặt hạn", "Nhóm họp trên Teams để chốt đề tài và phân công. Mình lập bốn thẻ Trello cho việc đối chiếu bản tóm tắt, kiểm tra 20 câu hỏi, lập bảng đối chiếu và tổng hợp báo cáo. Mỗi thẻ có tên mình, hạn hoàn thành và các mục cần kiểm tra.", 1],
      ["Sắp xếp tài liệu trên Drive", "Mình tạo ba thư mục 01_GiaoTrinh, 02_NoiDungAI và 03_BangDoiChieu. Giáo trình và tài liệu chuẩn được lưu riêng để mình luôn có bản gốc khi đối chiếu.", 4],
      ["Lập bảng đối chiếu", "Trong Google Docs, mình dựng khung bảng rồi đọc bản tóm tắt lý thuyết của Tuấn Anh. Với từng chỗ cần xem lại, mình tìm phần tương ứng trong chương “Tài khoản và ghi sổ kép”."],
      ["Trao đổi các lỗi với bạn phụ trách", "Mình kiểm tra bản tóm tắt của Tuấn Anh và 20 câu trắc nghiệm của Kim Long. Khi gặp lỗi định khoản hoặc dùng sai thuật ngữ, mình ghi nhận xét trong Docs, báo cho bạn phụ trách qua Teams rồi kiểm tra lần hai sau khi bạn sửa."],
      ["Lưu bảng đã kiểm tra", "Mình hoàn thiện bảng ghi rõ lỗi và cách sửa, sau đó lưu bản chính thức lên Drive. Tên tệp theo mẫu Tên phần_Phiên bản_Ngày để cả nhóm tìm được đúng bản."],
      ["Tổng hợp báo cáo", "Mình chuyển các thẻ đã kiểm tra sang cột “Hoàn thành” trên Trello rồi tập hợp phần việc của cả nhóm. Trong báo cáo, mình ghi lại những chỗ nội dung do AI tạo khác với giáo trình."],
      ["Duyệt bản nộp", "Cả bốn thành viên họp tổng kết trên Teams. Sau khi rà lại báo cáo chung và hướng dẫn dùng AI khi ôn tập, nhóm đã chốt bản nộp và hoàn thành toàn bộ công việc."]
    ],
    analysis:"Có hôm mình chưa biết bản tóm tắt đã sẵn sàng để kiểm tra vì các bạn cập nhật thẻ vào những lúc khác nhau. Mình đề nghị cả nhóm cập nhật Trello cuối ngày và gửi kèm liên kết thẻ khi nhắc hạn trên Teams. Trên Docs, chế độ Đề xuất giữ lại cả câu cũ để người viết thấy mình đã sửa chỗ nào.",
    lesson:"Mình cần dành thời gian kiểm tra lại sau khi nhận bản sửa. Chỉ khi giải thích được một định khoản sai ở đâu, mình mới có thể góp ý cụ thể cho bạn viết câu hỏi.",
    evidence:'Quá trình làm việc nhóm',description:'Ảnh Trello cá nhân, bản nháp phân công, cuộc họp Zoom và các thư mục trên Drive.',type:'anh',
    media:[
      ["trello.webp", "Bảng Trello cá nhân sắp xếp công việc theo Hôm nay, Tuần này và Sau này."],
      ["soan-bao-cao.webp", "Bản nháp bảng phân công trong WPS Writer. Danh sách chính thức nằm trong báo cáo cuối tuần."],
      ["trao-doi-nhom.webp", "Trao đổi qua Zoom khi rà soát mục II. Danh sách trong bản nháp phía sau cửa sổ trò chuyện còn khác với bản nộp."],
      ["phan-viec.webp", "Tách riêng giáo trình, nội dung AI và bảng đối chiếu trên Google Drive."]
    ]
  },
  {
    short:'Sáng tạo với AI',name:'Sáng tạo nội dung với AI',chapter:'Sáng tạo nội dung số',ref:'Bài tập 2 · Mục 5.4',
    title:'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',desc:'Bài trình chiếu bảy trang về kiểm toán và video phân tích hai khoản chi cùng số tiền.',
    goal:"Mình chọn làm bài trình chiếu “AI trong Kế toán – Kiểm toán” để giải thích AI hỗ trợ khâu nào trong một cuộc kiểm toán và vì sao kiểm toán viên vẫn phải kiểm tra từng cảnh báo.",
    tools:['ChatGPT','Claude','Canva AI'],
    steps:[
      ["Tìm đề tài gần với ngành học", "Mình hỏi ChatGPT “Những vấn đề có liên quan đến ngành kế toán kiểm toán”. Bảng gợi ý có các chủ đề về gian lận, sai sót trong báo cáo tài chính, chuyển đổi số và an toàn dữ liệu.", 1],
      ["Chọn vấn đề thứ sáu trong danh sách", "Khi mình gửi danh sách cho Claude, công cụ gợi ý đề tài “AI trong Kế toán – Kiểm toán”. Đề tài này thuộc mục chuyển đổi số và cho mình cơ hội tìm hiểu việc đối chiếu chứng từ."],
      ["Sắp xếp nội dung thành bảy trang", "Mình dùng bản nháp của Claude làm khung. Sau bìa và phần bối cảnh là các tác vụ AI có thể hỗ trợ, quy trình kiểm toán, lợi ích và hạn chế, vấn đề đạo đức rồi đến kết luận."],
      ["Thiết kế trên Canva", "Mình tạo bìa, đưa nội dung vào từng trang rồi chỉnh lại bố cục. Mình cũng dùng Canva để chèn hình minh họa vào báo cáo.", 2],
      ["Rà lại kiến thức chuyên ngành", "Mình xem lại từng trang theo kiến thức đã học. Riêng trang 4, mình kiểm tra trình tự từ lập kế hoạch, thu thập bằng chứng đến đánh giá và lập báo cáo."],
      ["Hoàn thiện bài trình chiếu", "Sau khi chỉnh xong bảy trang, mình lưu liên kết đến sản phẩm trên Claude. Trong báo cáo, mình ghi rõ phần việc của từng công cụ và những gì mình đã sửa.", 3]
    ],
    analysis:"Phần tìm đề tài nhanh hơn mình nghĩ. Khâu mất công hơn là đọc lại từng trang vì bản nháp còn thiếu số liệu và ví dụ thực tế ở Việt Nam. Chẳng hạn, câu “AI phát hiện bất thường” chưa nói rõ người kiểm tra cần làm gì khi hai khoản chi có cùng số tiền.",
    lesson:"Trong video, hai khoản chi có cùng số tiền nhưng khác số hóa đơn, đơn hàng và phiếu giao. Mình cần kiểm tra cả ba căn cứ trước khi quyết định giữ hay loại một dòng.",
    evidence:'AI trong kế toán và kiểm toán',description:'Ba ảnh quá trình thực hiện và video 38 giây về cách kiểm tra khoản chi trùng.',type:'anh video',
    media:[
      ["chon-de-tai.webp", "ChatGPT gợi ý các hướng đề tài liên quan đến kế toán và kiểm toán."],
      ["thiet-ke-canva.webp", "Giao diện Canva với lựa chọn thiết kế bài thuyết trình."],
      ["bia.webp", "Trang bìa và dải trang chiếu của bài “AI trong Kế toán – Kiểm toán” trên Claude."],
      ["ai-ke-toan.mp4", "Hai khoản chi bằng nhau có bị ghi trùng? Video minh họa bổ sung cho Bài 5, dài 38 giây."]
    ]
  },
  {
    short:'AI có trách nhiệm',name:'Sử dụng AI có trách nhiệm',chapter:'An toàn và liêm chính học thuật trong môi trường số',ref:'Bài tập 4 · Mục 6.4',
    title:'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',desc:'Đặt giới hạn khi nhờ AI góp ý bài luận và xây dựng bảy nguyên tắc dùng AI trong học tập.',
    goal:"Với bài luận khoảng 350 từ về vai trò của kiểm toán nội bộ trong phòng ngừa gian lận, mình muốn xác định phần nào có thể tham khảo từ Claude và phần nào mình phải tự lập luận.",
    tools:['Claude','Giáo trình','Hướng dẫn UNESCO'],
    steps:[
      ["Đọc yêu cầu về sử dụng AI", "Mình đối chiếu các nguyên tắc trong học tập với hướng dẫn năm 2023 của UNESCO. Trước khi dùng công cụ, mình cần xem giảng viên cho phép hỗ trợ đến đâu và cần khai báo những gì."],
      ["Lượt 1 · Xin gợi ý dàn ý", "Mình nêu chủ đề, độ dài và đối tượng là sinh viên năm nhất ngành kế toán. Claude gợi ý năm phần gồm khái niệm, tam giác gian lận, vai trò của kiểm toán nội bộ, hạn chế và kết luận."],
      ["Lượt 2 · Xem một đoạn mẫu", "Mình yêu cầu đoạn 80–100 từ về cách giảm yếu tố “cơ hội” trong tam giác gian lận. Claude lấy ví dụ một người vừa lập vừa duyệt phiếu chi và đề nghị tách hai nhiệm vụ."],
      ["Lượt 3 · Tìm tài liệu để kiểm chứng", "Mình đề nghị Claude gợi ý ba nguồn và chỉ rõ chi tiết nào chưa chắc chắn. Danh sách gồm sách của Cressey (1953), chuẩn mực của IIA (2024) và báo cáo về gian lận nghề nghiệp của ACFE."],
      ["Đối chiếu và tự viết bài", "Mình đọc các phần liên quan trong tài liệu gốc, so dàn ý với giáo trình Kiểm toán căn bản và bài giảng, rồi bỏ những nhận định thiếu căn cứ. Khi viết lại, mình đổi ví dụ thành tình huống thủ quỹ vừa giữ quỹ vừa ghi sổ."],
      ["Ghi rõ phạm vi hỗ trợ", "Trong lời khai báo, mình ghi ngày sử dụng Claude là 04/12/2026 và liệt kê ba phần đã tham khảo. Mình chịu trách nhiệm về lập luận, nguồn dẫn và bài nộp cuối cùng."],
      ["Đúc kết sáu nguyên tắc", "Từ những vấn đề về gian lận, quyền tác giả và nguy cơ lệ thuộc vào công cụ, mình viết sáu nguyên tắc cá nhân. Mình đưa chúng vào infographic cùng bốn bước hỏi, kiểm chứng, chỉnh sửa và khai báo.", 1]
    ],
    analysis:"Với ví dụ thủ quỹ kiêm ghi sổ, câu hỏi mình phải tự trả lời là ai sẽ phát hiện khi tiền thực tế và sổ quỹ chênh nhau. Nếu cùng một người giữ tiền và ghi nhận số tiền đó, nhóm kiểm tra thiếu một nguồn đối chiếu độc lập. Tự đổi ví dụ giúp mình hiểu lý do phải tách nhiệm vụ.",
    lesson:"Nếu đóng cửa sổ trò chuyện mà mình vẫn giải thích được ví dụ, chỉ ra căn cứ trong giáo trình và biết ý nào còn thiếu nguồn, mình mới yên tâm đưa phần đó vào bài.",
    evidence:'Nguyên tắc sử dụng AI',description:'Infographic gốc gồm sáu nguyên tắc, quy trình bốn bước và câu hỏi tự kiểm tra.',type:'anh',
    media:[
      ["nguyen-tac.webp", "Infographic gốc của Bài 6. Trong portfolio, mình tách trách nhiệm cuối cùng thành điều thứ bảy."]
    ]
  }
];

/* Dữ liệu Bài 2. Điểm do sinh viên tự đánh giá trong báo cáo. */
const nguon = [
 ['A3 · So sánh P&O và INC trong hệ quang điện','D. Sera và cộng sự','2013',23,'So sánh MPPT bằng phân tích và thử nghiệm.','Phải xét điều kiện thử trước khi khái quát.','https://doi.org/10.1109/JPHOTOV.2013.2261118'],
 ['A1 · Mô hình hóa và mô phỏng dàn pin','M. G. Villalva và cộng sự','2009',22,'Đối chiếu mô hình với dữ liệu thực.','Không so sánh trực tiếp P&O với INC.','https://doi.org/10.1109/TPEL.2009.2013862'],
 ['A2 · Tổng quan kỹ thuật MPPT','T. Esram và P. L. Chapman','2007',22,'Có nhiều phương pháp và tiêu chí đối chiếu.','Không bao quát các nghiên cứu sau năm 2007.','https://ieeexplore.ieee.org/document/4207429/'],
 ['A4 · Tối ưu phương pháp P&O','N. Femia và cộng sự','2005',22,'Phân tích và đo kiểm tham số điều khiển MPPT.','Kết quả phụ thuộc bộ biến đổi.','https://doi.org/10.1109/TPEL.2005.850975'],
 ['A5 · Nghiên cứu so sánh kỹ thuật MPPT','B. Subudhi và R. Pradhan','2013',22,'Đối chiếu cách tiếp cận của nhiều thuật toán.','Cần đọc nghiên cứu gốc cho từng phép đo.'],
 ['W1 · Biểu đồ hiệu suất tế bào quang điện','NREL','Cập nhật định kỳ',22,'Theo dõi dữ liệu hiệu suất từ phòng thí nghiệm.','Không đo hiệu quả của thuật toán điều khiển.','https://www.nrel.gov/pv/cell-efficiency.html'],
 ['A6 · Điều khiển và đồng bộ lưới','F. Blaabjerg và cộng sự','2006',21,'Bổ sung bối cảnh cho hệ thống nối lưới.','Chỉ liên quan gián tiếp đến MPPT.'],
 ['B1 · Giáo trình điện tử công suất','N. Mohan và cộng sự','2003',20,'Giúp hiểu bộ biến đổi DC–DC.','Ấn bản cũ, ít thông tin về kỹ thuật mới.'],
 ['B2 · Cẩm nang khoa học quang điện','A. Luque và S. Hegedus','2011',20,'Kết nối kiến thức về vật liệu và hệ thống.','Cần chọn đúng chương cho câu hỏi hẹp.'],
 ['W2 · Toàn cảnh thị trường quang điện','IEA PVPS','Hằng năm',20,'Dùng để hiểu quy mô thị trường.','Số liệu thị trường không đo độ chính xác của thuật toán.','https://iea-pvps.org/'],
 ['B3 · Hệ thống năng lượng tái tạo','G. M. Masters','2013',19,'Thuận tiện khi học khái niệm và nguyên lý.','Chưa đủ chi tiết để chọn thuật toán cho một thiết bị.'],
 ['W3 · Bám điểm công suất cực đại (MPPT)','Cộng đồng Wikipedia','Nhiều phiên bản',11,'Tra nhanh cách gọi và từ khóa tiếng Anh.','Nhiều người có thể sửa. Cần kiểm tra tài liệu dẫn.','https://en.wikipedia.org/wiki/Maximum_power_point_tracking']
];
const truyVan=[
 ['site:vbn.aau.dk "incremental conductance" "perturb" after:2012-12-31 Sera','Giới hạn tên miền của Đại học Aalborg, ghép hai cụm chính xác và lọc theo thời gian để tìm nghiên cứu của Sera. Mình vẫn kiểm tra năm trên ấn phẩm.'],
 ['intitle:"Comparison of photovoltaic array" "MPPT" OR "maximum power point tracking" -patent Esram','Tìm cụm trong tiêu đề, thử cả tên đầy đủ lẫn tên viết tắt và loại từ “patent”. Bản đăng lại có thể trùng tên nên phải kiểm tra tác giả và nơi xuất bản.'],
 ['filetype:pdf "Optimization of Perturb and Observe" Femia','Tìm bản PDF để đọc chi tiết phương pháp. Định dạng PDF chỉ cho biết kiểu tệp. Mình tra thêm mã DOI trước khi dùng.']
];
const bangPrompt=[
 ['Độ rõ ràng','Chỉ nêu việc tóm tắt.','Chỉ rõ nội dung, độ dài và giới hạn nguồn.','Dễ nhận ra yêu cầu nào còn thiếu.'],
 ['Vai trò','Không giao vai.','Xác định người đọc là sinh viên, chưa giao vai cụ thể.','Ở lần tiếp theo có thể giao vai trợ giảng.'],
 ['Bối cảnh','Có đoạn đọc, chưa nêu mục đích.','Tóm tắt bằng tiếng Việt để sinh viên ôn tập.','Cách diễn đạt gần với mục tiêu học hơn.'],
 ['Đầu ra','Khoảng hai câu theo nhật ký.','Năm gạch đầu dòng, yêu cầu 100–120 từ.','Dễ đối chiếu từng mục với bản gốc.'],
 ['Độ chính xác','Khó thấy ý bị lược bỏ.','Có ràng buộc dùng nguồn nhưng yêu cầu thêm giải pháp.','Phải đối chiếu thủ công, chưa thể kết luận bản sau đúng hơn.'],
 ['Kiểm soát kết quả','Khó lặp lại cùng bố cục.','Kiểm tra được số ý và phạm vi.','Cần cho phép ghi “tài liệu chưa nêu”.']
];
const phanCong=[
 ['Hoàng Phan Thanh Hải','Điều phối, lập bảng công việc, đặt hạn và tổ chức họp nhóm.','Ngày 1','Hoàn thành','Nhóm thống nhất mục tiêu và phân công.'],
 ['Bàng Tuấn Anh','Dùng AI tóm tắt lý thuyết và lập sơ đồ kiến thức.','Ngày 3–4','Hoàn thành','Mình đọc và đối chiếu bản tóm tắt với giáo trình.'],
 ['Hoàng Kim Long','Dùng AI soạn 20 câu trắc nghiệm và bộ thẻ ghi nhớ thuật ngữ.','Ngày 4','Hoàn thành','Mình kiểm tra các câu hỏi, đáp án và lời giải thích.'],
 ['Hà Chí Kiên','Kiểm chứng nội dung AI, lập bảng đối chiếu và tổng hợp báo cáo.','Ngày 3–7','Hoàn thành','Bảng đối chiếu ghi rõ từng lỗi và cách sửa.'],
 ['Cả nhóm','Rà soát báo cáo chung và chốt bản nộp.','Ngày 7','Hoàn thành','Báo cáo kèm hướng dẫn dùng AI an toàn khi ôn tập.']
];
const thuNghiem=[
 ['Tóm tắt','Khoảng hai câu, chưa tách rõ nguyên nhân và giải pháp.','Năm gạch đầu dòng, có giới hạn 100–120 từ.','Đóng vai chuyên gia và trình bày bảng so sánh hai dạng hiệu ứng nhà kính.'],
 ['Giải thích','Đúng ý chính nhưng đoạn văn dài, khó đối chiếu.','Bảng ba cột đặt hai hiện tượng cạnh nhau theo cùng tiêu chí.','Ví dụ chiếc chăn bông quanh Trái Đất và câu đố ở cuối bài.'],
 ['Ôn tập','Năm câu trắc nghiệm, thiếu đáp án.','Có đáp án kèm giải thích chi tiết ở cuối bài.','Nhiều mức độ, có hai câu tự luận gắn với thực tế.']
];
const sanXuat=[
 ['ChatGPT','Bảng các vấn đề trong ngành để chọn đề tài.','Mình phải chọn một hướng vừa sức cho bảy trang trình chiếu.'],
 ['Claude','Dàn ý và bản nháp cho từng trang.','Các nhận định còn chung chung. Mình xem lại nội dung theo bài giảng.'],
 ['Canva AI','Mẫu bố cục, trang bìa và cách sắp xếp hình ảnh.','Mẫu có sẵn giới hạn vị trí đặt chữ và ảnh. Mình chỉnh lại từng trang.']
];
const trangChieu=[
 ['Bìa','AI trong Kế toán – Kiểm toán.'],
 ['Bối cảnh','Dữ liệu ngày càng nhiều và yêu cầu về độ chính xác khi xử lý chứng từ.'],
 ['AI làm được gì?','Đọc chứng từ, đối chiếu số liệu, nhận diện bất thường, phân tích và dự báo.'],
 ['Quy trình kiểm toán','Lập kế hoạch, thu thập bằng chứng, đánh giá và lập báo cáo.'],
 ['Lợi ích và hạn chế','Tiết kiệm thời gian khi đối chiếu, nhưng kết quả có thể sai và khó giải thích nếu dữ liệu đầu vào kém.'],
 ['Đạo đức nghề nghiệp','Giữ bí mật dữ liệu, nhận diện thiên lệch, duy trì tính độc lập và công khai cách dùng AI.'],
 ['Kết luận','Kiểm toán viên quyết định cách xử lý từng cảnh báo và chịu trách nhiệm về nhận định của mình.']
];
const daoDuc=[
 ['Đạo văn','Chép lời giải hoặc ý tưởng mà không ghi nguồn.','Đọc bản gốc, diễn giải theo cách hiểu của mình và dẫn đúng tác giả.'],
 ['Gian lận học thuật','Nhờ AI làm phần phải tự thực hiện.','Đọc yêu cầu từng bài, hỏi giảng viên khi chưa rõ và lưu bản nháp của mình.'],
 ['Thông tin sai','Tên tài liệu nghe hợp lý nhưng nội dung không khớp.','Mở ấn phẩm, đối chiếu đoạn liên quan với giáo trình hoặc một nguồn độc lập.'],
 ['Thiên kiến','Ví dụ chỉ xét doanh nghiệp lớn có dữ liệu đồng bộ.','Thử lại với doanh nghiệp nhỏ còn dùng chứng từ giấy, ghi điều kiện áp dụng.'],
 ['Quyền riêng tư','Hóa đơn có tên, số tài khoản và thông tin nội bộ.','Dùng dữ liệu giả định. Không tải chứng từ thực lên công cụ công cộng.'],
 ['Phụ thuộc AI','Có thể đọc lời giải nhưng không tự giải thích được.','Tự làm trước, đóng công cụ và giải lại bằng một tình huống khác.']
];
const camKet=[
 '<b>Minh bạch.</b> Mình ghi tên công cụ, thời điểm và phần việc đã nhờ hỗ trợ.',
 '<b>Kiểm chứng.</b> Mình tìm đọc tài liệu gốc để kiểm tra các nhận định, số liệu và trích dẫn.',
 '<b>Tự nghĩ trước.</b> Mình tự phác ý rồi mới nhờ công cụ góp ý hoặc tìm phản ví dụ.',
 '<b>Trung thực học thuật.</b> Mình tuân thủ yêu cầu của học phần, hỏi giảng viên nếu chưa rõ và tự viết bài nộp.',
 '<b>Bảo mật.</b> Mình giữ kín đề thi, dữ liệu cá nhân và chứng từ nội bộ. Khi cần minh họa, mình dùng dữ liệu giả định.',
 '<b>Trích dẫn đúng.</b> Mình ghi tên tác giả và tài liệu đã đọc, kể cả khi diễn đạt lại một ý bằng lời của mình.',
 '<b>Chịu trách nhiệm.</b> Mình phải giải thích được từng nhận định trong bài nộp và chủ động sửa nếu phát hiện sai sót.'
];
// Thứ tự cột tương ứng với bảng tổng hợp trên trang chủ.
const kyNang=[
 ['folder','Quản lý tệp và dữ liệu số','Kiểm tra đường dẫn, loại tệp và phiên bản.','Thành thạo','Tách bản nháp và sổ đã khóa theo kỳ.'],
 ['search','Tìm kiếm học thuật','Kết hợp từ khóa chuyên ngành với bộ lọc.','Thành thạo','Tìm nghiên cứu và giáo trình cho tiểu luận.'],
 ['checkCircle','Đánh giá độ tin cậy','Xét phương pháp và mức độ liên quan của nguồn.','Khá – đang củng cố','Chọn dẫn chứng có thể kiểm tra lại.'],
 ['bot','Viết prompt hiệu quả','Quy định ngữ cảnh, phạm vi và định dạng.','Khá – đang củng cố','Tạo bộ câu hỏi ôn tập kèm giải thích.'],
 ['users','Làm việc nhóm trực tuyến','Giao việc, theo dõi hạn và phản hồi trên bản chung.','Thành thạo','Rà soát báo cáo nhóm trước khi nộp.'],
 ['pen','Sáng tạo nội dung với AI','Chọn ý tưởng, viết kịch bản và biên tập.','Thành thạo','Giải thích nghiệp vụ bằng hình ảnh.'],
 ['shield','Sử dụng AI có trách nhiệm','Bảo vệ dữ liệu và khai báo phạm vi hỗ trợ.','Thành thạo','Dùng dữ liệu mô phỏng khi thử công cụ.'],
 ['compass','Tự đánh giá và cải thiện','Đối chiếu bản đầu với bản sửa, tìm lỗi lặp lại.','Thành thạo','Lập danh sách kiểm tra cho lần làm sau.']
];

// Nối máy chủ tài khoản. Để trống thì game chạy như cũ, chỉ lưu trong trình duyệt.
// Lấy ở Supabase: Project Settings > API Keys. Chỉ dùng "publishable key" (hoặc "anon key" cũ).
// Tuyệt đối không dán "secret key" hay "service_role key" vào đây: ai mở web cũng đọc được file này.
const CONFIG={supabaseUrl:'',supabaseKey:''};

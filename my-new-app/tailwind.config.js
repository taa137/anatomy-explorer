/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // تفعيل الوضع المظلم عند إضافة الكلاس
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],  // هذه هي المسارات التي يجب أن يتم تتبعها من Tailwind
  theme: {
    container: {
      center: true,
      padding: "2rem", // إضافة padding تلقائي للـ container
      screens: {
        "2xl": "1400px", // ضبط حجم الشاشة عند 2xl
      },
    },
    extend: {
      colors: {
        primary: "#0070f3", // إضافة لون مخصص باسم primary
        // يمكنك إضافة ألوان أخرى حسب احتياجاتك
      },
      borderRadius: {
        lg: "10px", // تغيير قيمة border radius الافتراضية
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),  // إضافة دعم لعناصر النماذج
    require('@tailwindcss/typography'), // إضافة دعم للتنسيقات النصية
  ],
}

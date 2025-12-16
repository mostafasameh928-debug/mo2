document.getElementById('whatsappForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // --- تعديل رقم الهاتف هنا ---
    // ضع رقمك بالكود الدولي بدون + (مثلاً لمصر ابدأ بـ 20)
    const myPhoneNumber = "201012345678";

    const name = document.getElementById('name').value;
    const type = document.getElementById('type').value;
    const time = document.getElementById('time').value;

    // بناء الرسالة
    const message = `السلام عليكم، حجز جديد من الموقع:%0A` +
        `👤 الاسم: ${name}%0A` +
        `🎮 النوع: ${type}%0A` +
        `⏰ التوقيت: ${time}`;

    // رابط الواتساب
    const whatsappUrl = `https://wa.me/${myPhoneNumber}?text=${message}`;

    // فتح الرابط في نافذة جديدة
    window.open(whatsappUrl, '_blank');
});
function filterMenu(category) {
    const items = document.querySelectorAll('.menu-item');
    const buttons = document.querySelectorAll('.tab-btn');

    // تغيير شكل الأزرار
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // فلترة العناصر
    items.forEach(item => {
        if (category === 'all') {
            item.classList.remove('hidden');
        } else {
            if (item.classList.contains(category)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        }
    });
}
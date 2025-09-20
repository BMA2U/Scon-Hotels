// وظائف عامة للموقع

// وظيفة البحث عن الفنادق
function searchHotels() {
    const destination = document.getElementById('destination').value;
    const checkIn = document.getElementById('check-in').value;
    const checkOut = document.getElementById('check-out').value;
    const guests = document.getElementById('guests').value;
    
    // تخزين بيانات البحث للاستخدام في صفحة الفنادق
    sessionStorage.setItem('searchDestination', destination);
    sessionStorage.setItem('searchCheckIn', checkIn);
    sessionStorage.setItem('searchCheckOut', checkOut);
    sessionStorage.setItem('searchGuests', guests);
    
    // الانتقال إلى صفحة الفنادق
    window.location.href = 'hotels.html';
}

// وظيفة البحث عن أقرب فندق
function findNearestHotel() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                // هنا سيتم البحث عن أقرب فندق بناءً على الموقع
                // في هذه النسخة الأولية، سنقوم بتخزين الإحداثيات والانتقال لصفحة الفنادق
                sessionStorage.setItem('userLat', userLat);
                sessionStorage.setItem('userLng', userLng);
                
                window.location.href = 'hotels.html?nearby=true';
            },
            function(error) {
                alert('تعذر الحصول على موقعك. يرجى التأكد من تفعيل خدمة الموقع.');
                console.error('Geolocation error:', error);
            }
        );
    } else {
        alert('متصفحك لا يدعم خدمة تحديد الموقع.');
    }
}

// وظيفة لتنسيق التواريخ
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-YE', options);
}

// وظيفة لتقييد تاريخ البدء ليوم الحالي أو بعده
function setMinCheckInDate() {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    
    const minDate = yyyy + '-' + mm + '-' + dd;
    document.getElementById('check-in').setAttribute('min', minDate);
}

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تعيين الحد الأدنى لتاريخ الوصول
    if (document.getElementById('check-in')) {
        setMinCheckInDate();
    }
    
    // عند تغيير تاريخ الوصول، تحديث الحد الأدنى لتاريخ المغادرة
    const checkInInput = document.getElementById('check-in');
    const checkOutInput = document.getElementById('check-out');
    
    if (checkInInput && checkOutInput) {
        checkInInput.addEventListener('change', function() {
            checkOutInput.setAttribute('min', this.value);
        });
    }
    
    // تهيئة القائمة المتنقلة
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
});

// وظائف محاكاة قاعدة البيانات (لتخزين البيانات مؤقتًا)
const hotelDB = {
    hotels: [
        {
            id: 1,
            name: "فندق صنعاء الدولي",
            location: "صنعاء، اليمن",
            price: 50000,
            rating: 4.2,
            images: [
                "https://placehold.co/600x400/cccccc/666666?text=فندق+صنعاء+1",
                "https://placehold.co/600x400/cccccc/666666?text=فندق+صنعاء+2",
                "https://placehold.co/600x400/cccccc/666666?text=فندق+صنعاء+3"
            ],
            description: "فندق فاخر يقع في قلب العاصمة صنعاء، يوفر غرفًا مريحة وخدمة ممتازة.",
            amenities: ["واي فاي مجاني", "موقف سيارات", "مطعم", "غرف لغير المدخنين"],
            coordinates: { lat: 15.3694, lng: 44.1910 }
        },
        {
            id: 2,
            name: "منتجع عدن السياحي",
            location: "عدن، اليمن",
            price: 75000,
            rating: 4.8,
            images: [
                "https://placehold.co/600x400/cccccc/666666?text=فندق+عدن+1",
                "https://placehold.co/600x400/cccccc/666666?text=فندق+عدن+2",
                "https://placehold.co/600x400/cccccc/666666?text=فندق+عدن+3"
            ],
            description: "منتجع سياحي رائع على شاطئ البحر في عدن، يوفر إطلالات خلابة وخدمات متكاملة.",
            amenities: ["مسبح", "سبا","شاطئ خاص", "واي فاي مجاني", "مطعم"],
            coordinates: { lat: 12.7855, lng: 45.0187 }
        },
        {
            id: 3,
            name: "فندق تعز الجديد",
            location: "تعز، اليمن",
            price: 35000,
            rating: 3.9,
            images: [
                "https://placehold.co/600x400/cccccc/666666?text=فندق+تعز+1",
                "https://placehold.co/600x400/cccccc/666666?text=فندق+تعز+2",
                "https://placehold.co/600x400/cccccc/666666?text=فندق+تعز+3"
            ],
            description: "فندق مريح في مدينة تعز، مناسب للسياح والعائلات على حد سواء.",
            amenities: ["واي فاي مجاني", "موقف سيارات", "مطعم", "خدمة الغرف"],
            coordinates: { lat: 13.5789, lng: 44.0219 }
        }
    ],
    
    // الحصول على فندق بواسطة ID
    getHotelById: function(id) {
        return this.hotels.find(hotel => hotel.id === parseInt(id));
    },
    
    // الحصول على جميع الفنادق
    getAllHotels: function() {
        return this.hotels;
    },
    
    // إضافة فندق جديد
    addHotel: function(hotelData) {
        const newId = this.hotels.length > 0 ? Math.max(...this.hotels.map(h => h.id)) + 1 : 1;
        hotelData.id = newId;
        this.hotels.push(hotelData);
        return newId;
    }
};

// تخزين بيانات الحجوزات
const bookings = [];

// إضافة حجز جديد
function addBooking(bookingData) {
    const newId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1;
    bookingData.id = newId;
    bookingData.status = "مؤكد";
    bookingData.bookingDate = new Date().toISOString();
    bookings.push(bookingData);
    return newId;
}

// الحصول على حجز بواسطة ID
function getBookingById(id) {
    return bookings.find(booking => booking.id === parseInt(id));
}
// كود خاص بصفحة تفاصيل الفندق
        document.addEventListener('DOMContentLoaded', function() {
            // تهيئة القائمة المتنقلة
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            if (hamburger && navMenu) {
                hamburger.addEventListener('click', function() {
                    hamburger.classList.toggle('active');
                    navMenu.classList.toggle('active');
                });
            }
            
            // معاينة الصور المصغرة
            const thumbnails = document.querySelectorAll('.thumbnail');
            thumbnails.forEach(thumb => {
                thumb.addEventListener('click', function() {
                    thumbnails.forEach(t => t.style.border = 'none');
                    this.style.border = '3px solid #3498db';
                });
            });
        });
        
        // تغيير الصورة الرئيسية
        function changeImage(imgNumber) {
            const mainGallery = document.getElementById('main-gallery');
            const images = [
                "صورة رئيسية للفندق",
                "صورة الواجهة الأمامية",
                "صورة الغرفة الداخلية",
                "صورة المسبح والمنطقة الخارجية"
            ];
            
            mainGallery.textContent = images[imgNumber - 1];
        }
// كود خاص بصفحة الحجز
        document.addEventListener('DOMContentLoaded', function() {
            // تهيئة القائمة المتنقلة
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');
            
            if (hamburger && navMenu) {
                hamburger.addEventListener('click', function() {
                    hamburger.classList.toggle('active');
                    navMenu.classList.toggle('active');
                });
            }
            
            // تحديث معلومات الحجز عند تغيير عدد الضيوف
            const adultsSelect = document.getElementById('adults');
            const childrenSelect = document.getElementById('children');
            
            function updateGuestsCount() {
                const adults = parseInt(adultsSelect.value);
                const children = parseInt(childrenSelect.value);
                const totalGuests = adults + children;
                
                document.getElementById('guests-count').textContent = 
                    totalGuests + (totalGuests === 1 ? ' ضيف' : ' ضيوف');
            }
            
            adultsSelect.addEventListener('change', updateGuestsCount);
            childrenSelect.addEventListener('change', updateGuestsCount);
            
            // معالجة إرسال النموذج
            const bookingForm = document.getElementById('bookingForm');
            
            bookingForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // التحقق من صحة البيانات
                const firstName = document.getElementById('firstName').value;
                const lastName = document.getElementById('lastName').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                const roomType = document.getElementById('roomType').value;
                
                if (!firstName || !lastName || !email || !phone || !roomType) {
                    alert('يرجى ملء جميع الحقول الإلزامية');
                    return;
                }
                
                // التحقق من صحة البريد الإلكتروني
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(email)) {
                    alert('يرجى إدخال بريد إلكتروني صحيح');
                    return;
                }
                
                // إذا كانت جميع البيانات صحيحة، انتقل إلى صفحة التأكيد
                alert('تم تأكيد حجزك بنجاح! سيتم توجيهك إلى صفحة التأكيد.');
                setTimeout(() => {
                    window.location.href = 'confirmation.html';
                }, 1000);
                
            });
            
            // تحميل بيانات الحجز من التخزين المحلي (إن وجدت)
            const checkInDate = localStorage.getItem('checkInDate');
            const checkOutDate = localStorage.getItem('checkOutDate');
            const nights = localStorage.getItem('nights');
            
            if (checkInDate && checkOutDate && nights) {
                document.getElementById('check-in-date').textContent = formatDate(checkInDate);
                document.getElementById('check-out-date').textContent = formatDate(checkOutDate);
                document.getElementById('nights-count').textContent = nights + (nights === '1' ? ' ليلة' : ' ليالي');
            }
        });
        
        // دالة لتنسيق التاريخ
        function formatDate(dateString) {
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const date = new Date(dateString);
            return date.toLocaleDateString('ar-YE', options);
        }
        
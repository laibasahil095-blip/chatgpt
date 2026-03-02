document.addEventListener("DOMContentLoaded", () => {
    // Inject Header and Footer if containers exist
    const headerContainer = document.getElementById("header-container");
    const footerContainer = document.getElementById("footer-container");

    if (headerContainer) {
        headerContainer.innerHTML = `
        <header class="site-header">
            <!-- Top Bar -->
            <div class="header-top">
                <div class="container d-flex justify-content-between align-items-center">
                    <div class="header-top-info">
                        <span><i class="fas fa-envelope"></i> info@qasmialilbanat.edu.pk</span>
                        <span><i class="fas fa-phone"></i> +92 300 1234567</span>
                    </div>
                    <div class="social-links d-flex">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
            </div>

            <!-- Main Navigation -->
            <div class="container nav-container">
                <a href="index.html" class="logo">
                    <!-- Placeholder logo icon for demo -->
                    <i class="fas fa-mosque" style="font-size: 2.5rem; color: var(--primary-color);"></i>
                    <div class="logo-text">جامعہ انوار العلوم<br>قاسمیہ للبنات</div>
                </a>

                <button class="mobile-menu-btn" id="mobile-btn">
                    <i class="fas fa-bars"></i>
                </button>

                <nav class="main-nav" id="main-nav">
                    <ul>
                        <li><a href="index.html">ہوم</a></li>
                        <li><a href="about.html">ہمارے بارے میں</a></li>
                        <li class="dropdown">
                            <a href="courses.html">کورسز <i class="fas fa-angle-down"></i></a>
                            <ul class="dropdown-menu">
                                <li><a href="courses.html#darse-nizami">درس نظامی (عالمہ کورس)</a></li>
                                <li><a href="courses.html#hifz">حفظ و ناظرہ</a></li>
                                <li><a href="courses.html#tajweed">تجوید و قرأت</a></li>
                                <li><a href="courses.html#online">آن لائن کلاسز</a></li>
                            </ul>
                        </li>
                        <li><a href="admission.html">داخلہ</a></li>
                        <li><a href="fee-payment.html">فیس</a></li>
                        <li><a href="teachers.html">اساتذہ</a></li>
                        <li><a href="gallery.html">گیلری</a></li>
                        <li class="dropdown">
                            <a href="login.html">پورٹل <i class="fas fa-angle-down"></i></a>
                            <ul class="dropdown-menu">
                                <li><a href="portal-student.html">طالب علم پورٹل</a></li>
                                <li><a href="portal-teacher.html">استاد پورٹل</a></li>
                                <li><a href="portal-parent.html">سرپرست پورٹل</a></li>
                                <li><a href="portal-admin.html">ایڈمن ڈیش بورڈ</a></li>
                            </ul>
                        </li>
                        <li><a href="contact.html">رابطہ</a></li>
                    </ul>
                </nav>
            </div>
            <!-- Overlay for mobile menu -->
            <div class="nav-overlay" id="nav-overlay"></div>
        </header>
        `;
    }

    if (footerContainer) {
        footerContainer.innerHTML = `
        <footer class="site-footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col content-col">
                        <h3>جامعہ انوار العلوم قاسمیہ للبنات</h3>
                        <p class="mb-3">ایک مستند اسلامی تعلیمی ادارہ جو خاص طور پر طالبات کے لیے دینی اور عصری تعلیم کا بہترین امتزاج پیش کرتا ہے۔ ہمارا مقصد اعلیٰ اخلاقی اقدار کے ساتھ معاشرے کی بہترین رہنمائی پیدا کرنا ہے۔</p>
                        <div class="social-links mt-3">
                            <a href="#"><i class="fab fa-facebook-f"></i></a>
                            <a href="#"><i class="fab fa-instagram"></i></a>
                            <a href="#"><i class="fab fa-youtube"></i></a>
                        </div>
                    </div>
                    
                    <div class="footer-col links-col">
                        <h3>اہم لنکس</h3>
                        <ul class="footer-links">
                            <li><a href="about.html">ہمارے بارے میں</a></li>
                            <li><a href="courses.html">ہمارے کورسز</a></li>
                            <li><a href="admission.html">آن لائن داخلہ</a></li>
                            <li><a href="news-events.html">خبریں اور اعلانات</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-col links-col">
                        <h3>مدد اور معلومات</h3>
                        <ul class="footer-links">
                            <li><a href="fee-payment.html">طریقہ کار فیس</a></li>
                            <li><a href="#">قواعد و ضوابط</a></li>
                            <li><a href="#">پرائیویسی پالیسی</a></li>
                            <li><a href="contact.html">ہم سے رابطہ کریں</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-col contact-col">
                        <h3>رابطہ کی تفصیلات</h3>
                        <ul class="footer-contact">
                            <li>
                                <i class="fas fa-map-marker-alt"></i>
                                <span>جامعہ انوار العلوم قاسمیہ للبنات، مین سٹریٹ، شاہ فیصل کالونی، پاکستان</span>
                            </li>
                            <li>
                                <i class="fas fa-phone"></i>
                                <span style="direction: ltr;">+92 300 1234567</span>
                            </li>
                            <li>
                                <i class="fas fa-envelope"></i>
                                <span style="direction: ltr;">info@qasmialilbanat.edu.pk</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p>&copy; 2026 جامعہ انوار العلوم قاسمیہ للبنات۔ تمام حقوق محفوظ ہیں۔</p>
                </div>
            </div>
        </footer>
        `;
    }
});

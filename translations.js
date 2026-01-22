// Language Translations
const translations = {
    ar: {
        // Logo
        logo_name: "شركة مسام",
        
        // Navigation
        nav_home: "الرئيسية",
        nav_services: "خدماتنا",
        nav_about: "من نحن",
        nav_projects: "مشاريعنا",
        nav_investors: "للمستثمرين",
        nav_contact: "اتصل بنا",
        
        // Hero Section
        hero_title: "شريكك الموثوق في النجاح",
        hero_subtitle: "نقدم حلولاً متكاملة في الإنشاءات، الصيانة، النظافة، والتأمين",
        hero_btn_services: "استكشف خدماتنا",
        hero_btn_contact: "تواصل معنا",
        
        // Services Section
        services_title: "خدماتنا المتميزة",
        services_subtitle: "نوفر مجموعة شاملة من الخدمات الاحترافية لتلبية جميع احتياجاتك",
        services_badge: "ما نقدمه",
        
        // Service 1: Construction
        service1_title: "الخدمات الإنشائية",
        service1_desc: "نتخصص في تنفيذ المشاريع الإنشائية من الألف إلى الياء، بدءاً من التصميم الهندسي وحتى التسليم النهائي. نلتزم بأعلى معايير الجودة والسلامة في جميع مراحل البناء.",
        service1_item1: "بناء المباني السكنية والتجارية والفلل",
        service1_item2: "تنفيذ المشاريع الصناعية والمستودعات",
        service1_item3: "التصميم المعماري والإشراف الهندسي",
        service1_item4: "أعمال البنية التحتية والطرق",
        
        // Service 2: Maintenance
        service2_title: "خدمات الصيانة",
        service2_desc: "نوفر خدمات صيانة متكاملة للمباني والمنشآت بفريق فني متخصص ومعدات حديثة. نضمن استمرارية عمل جميع الأنظمة بكفاءة عالية من خلال برامج صيانة وقائية ودورية.",
        service2_item1: "الصيانة الوقائية والعلاجية للمباني",
        service2_item2: "صيانة الأنظمة الكهربائية والإنارة",
        service2_item3: "صيانة أنظمة التكييف والتبريد",
        service2_item4: "عقود الصيانة الشاملة السنوية",
        
        // Service 3: Cleaning
        service3_title: "خدمات النظافة",
        service3_desc: "نقدم حلول نظافة احترافية ومتكاملة للمنشآت السكنية والتجارية والصناعية. فريقنا المدرب يستخدم أحدث المعدات والمواد الصديقة للبيئة لضمان بيئة نظيفة وصحية.",
        service3_item1: "النظافة اليومية والدورية للمنشآت",
        service3_item2: "التنظيف العميق والتعقيم الشامل",
        service3_item3: "تنظيف الواجهات والزجاج الخارجي",
        service3_item4: "إدارة النفايات والتخلص الآمن منها",
        
        // Service 4: Insurance
        service4_title: "وساطة التأمين",
        service4_desc: "كوسيط تأمين معتمد، نساعدك في اختيار أفضل الحلول التأمينية التي تناسب احتياجاتك. نتعامل مع أفضل شركات التأمين لتوفير تغطية شاملة وأسعار تنافسية.",
        service4_item1: "التأمين على المشاريع والمقاولات",
        service4_item2: "التأمين الطبي الجماعي للموظفين",
        service4_item3: "التأمين على الممتلكات والمعدات",
        service4_item4: "تأمين المسؤولية المهنية والعامة",
        
        // Service 5: General Services
        service5_title: "الخدمات العامة",
        service5_desc: "نوفر باقة متنوعة من الخدمات المساندة التي تساعد في تشغيل وإدارة منشأتك بكفاءة. حلول متكاملة تغطي جميع احتياجاتك التشغيلية اليومية.",
        service5_item1: "إدارة المرافق والتشغيل الكامل",
        service5_item2: "خدمات الأمن والحراسة المتخصصة",
        service5_item3: "خدمات النقل واللوجستيات",
        service5_item4: "خدمات الضيافة والاستقبال",
        
        // Service 6: Car Wash
        service6_title: "توريد وتركيب مغاسل السيارات",
        service6_desc: "نقدم حلول متكاملة لتوريد وتركيب مغاسل السيارات الحديثة بأحدث التقنيات والمعدات العالمية. نوفر أنظمة غسيل متطورة تناسب جميع الاحتياجات التجارية.",
        service6_item1: "مغاسل أوتوماتيكية متطورة بأحدث التقنيات",
        service6_item2: "أنظمة غسيل يدوي احترافية ومعدات متكاملة",
        service6_item3: "معدات تلميع وتجفيف عالية الجودة",
        service6_item4: "خدمات الصيانة الدورية وتوفير قطع الغيار",
        
        service_link: "اطلب الخدمة",
        
        // About Section
        about_badge: "من نحن",
        about_title: "نبني الثقة مع كل مشروع",
        about_desc1: "مؤسسة وطنية تأسست وفقاً لمعايير فريدة وخبرة عميقة نستلهم منها رؤيتنا الراسخة لتقديم منتجات وخدمات إنشائية تتسم بأعلى درجات الجودة والإتقان",
        about_desc2: "نمتلك فريقاً من المهندسين والفنيين المؤهلين، ونستخدم أحدث التقنيات والمعدات لضمان تنفيذ المشاريع وفق أعلى المعايير العالمية",
        about_feature1_title: "جودة معتمدة",
        about_feature1_desc: "نلتزم بأعلى معايير الجودة العالمية",
        about_feature2_title: "فريق محترف",
        about_feature2_desc: "خبراء متخصصون في جميع المجالات",
        about_years: "سنة من الخبرة",
        
        // Projects Section
        projects_badge: "مشاريعنا",
        projects_title: "مشاريع منفذة بنجاح",
        projects_subtitle: "نفخر بإنجازاتنا في تنفيذ مشاريع متنوعة بأعلى معايير الجودة",
        project1_title: "المعهد العالي التقني للبنات",
        project1_desc: "مشروع متكامل بوادي الدواسر يشمل المباني التعليمية والبنية التحتية",
        project2_title: "البنية التحتية - جامعة الجوف",
        project2_desc: "المرحلة الثانية - شبكات كهرباء ومياه وطرق",
        project3_title: "البنية التحتية - جامعة الجوف",
        project3_desc: "المرحلة الثالثة والرابعة - شبكات كهربائية متطورة",
        project4_title: "مشاريع متنوعة",
        project4_desc: "أكثر من 500 مشروع سكني وتجاري وصناعي",
        projects_btn: "عرض جميع المشاريع",
        
        // Stats
        stat_projects: "مشروع",
        stat_clients: "عميل",
        stat_experience: "سنة خبرة",
        
        // Investors Section
        investors_badge: "للمستثمرين",
        investors_title: "خدمات المستثمرين الأجانب",
        investors_subtitle: "نوفر حلولاً متكاملة للمستثمرين الأجانب الراغبين في دخول السوق السعودي. نرافقك في كل خطوة من تأسيس الشركة وحتى بدء النشاط التجاري بنجاح.",
        investor1_title: "تأسيس الشركات والتراخيص",
        investor1_desc: "نساعدك في إنهاء جميع إجراءات تأسيس الشركة، استخراج السجل التجاري، والحصول على التراخيص اللازمة من الجهات المختصة بسرعة وسهولة.",
        investor2_title: "الاستشارات القانونية والتجارية",
        investor2_desc: "نقدم استشارات قانونية متخصصة في الأنظمة واللوائح السعودية، ونساعدك في فهم البيئة التجارية والقوانين المنظمة للاستثمار الأجنبي.",
        investor3_title: "دراسات الجدوى الاقتصادية",
        investor3_desc: "إعداد دراسات جدوى تفصيلية لمشاريعك الاستثمارية، تشمل تحليل السوق، التكاليف المتوقعة، والعوائد المحتملة لضمان نجاح استثمارك.",
        investor4_title: "إدارة وتنفيذ المشاريع",
        investor4_desc: "نوفر خدمات إدارة متكاملة لمشاريعك من مرحلة التخطيط والتنفيذ وحتى التشغيل، مع متابعة دقيقة لضمان تحقيق أهدافك.",
        
        // Contact Section
        contact_title: "تواصل معنا",
        contact_subtitle: "نحن هنا للإجابة على استفساراتك وتقديم أفضل الحلول",
        contact_address: "العنوان",
        contact_address_text: "شارع الملك فهد، الرياض، المملكة العربية السعودية",
        contact_phone: "الهاتف",
        contact_email: "البريد الإلكتروني",
        contact_website: "الموقع الإلكتروني",
        form_name: "الاسم الكامل",
        form_email: "البريد الإلكتروني",
        form_phone: "رقم الهاتف",
        form_message: "كيف يمكننا مساعدتك؟",
        form_submit: "إرسال الرسالة",
        
        // Footer
        footer_tagline: "شريكك الموثوق في النجاح والتميز",
        footer_links: "روابط سريعة",
        footer_services: "خدماتنا",
        footer_copyright: "شركة مسام. جميع الحقوق محفوظة.",
        footer_link_home: "الرئيسية",
        footer_link_services: "خدماتنا",
        footer_link_about: "من نحن",
        footer_link_projects: "مشاريعنا",
        footer_link_contact: "اتصل بنا",
        footer_service_construction: "الخدمات الإنشائية",
        footer_service_maintenance: "خدمات الصيانة",
        footer_service_cleaning: "خدمات النظافة",
        footer_service_carwash: "مغاسل السيارات",
        footer_service_general: "الخدمات العامة",
        
        // Hero Badge
        hero_badge: "مرحباً بكم في",
        hero_tagline: "نبني المستقبل بخبرة وإتقان",
        
        // Service Pages
        service_page_header: "تفاصيل الخدمة",
        service_about: "عن هذه الخدمة",
        service_features: "ما نقدمه",
        service_gallery: "معرض الصور",
        service_request: "اطلب هذه الخدمة",
        service_request_btn: "إرسال الطلب",
        service_details: "تفاصيل المشروع",
        
        // Services Page
        services_page_title: "خدماتنا",
        services_intro_title: "خبرة واسعة في مجالات متعددة",
        services_intro_desc: "نتمتع في شركة مسام بالخبرة الكافية والواسعة التي اكتسبناها من خلال تنفيذنا للعديد من المشاريع في مجالات: البنية التحتية لجميع المشاريع الإنشائية والطرق، وأعمال المقاولات الخاصة بالبنية السكنية والتجارية، وأعمال تمديد الكهرباء والأعمال الميكانيكية وأعمال شبكات المياه والصرف الصحي، كما نفذنا الأعمال الخاصة بمحطات معالجة المياه والمشاريع العسكرية والحدائق وتحسين المدن.",
        services_fields_title: "مجالات خبرتنا",
        services_detailed_title: "خدماتنا التفصيلية",
        
        // Services Fields
        field1_title: "البنية التحتية والطرق",
        field1_desc: "تنفيذ مشاريع البنية التحتية الشاملة وإنشاء الطرق بأحدث المعايير والتقنيات",
        field2_title: "الأعمال الكهربائية",
        field2_desc: "تمديد وتركيب الأنظمة الكهربائية الكاملة للمباني السكنية والتجارية والصناعية",
        field3_title: "الأعمال الميكانيكية",
        field3_desc: "تركيب وصيانة الأنظمة الميكانيكية والتكييف والتهوية بكفاءة عالية",
        field4_title: "شبكات المياه والصرف",
        field4_desc: "تنفيذ شبكات المياه والصرف الصحي المتكاملة وفق أعلى معايير الجودة",
        field5_title: "محطات معالجة المياه",
        field5_desc: "إنشاء وتشغيل محطات معالجة المياه بأحدث التقنيات العالمية",
        field6_title: "المشاريع العسكرية",
        field6_desc: "تنفيذ المشاريع العسكرية والأمنية بسرية تامة ومعايير أمنية عالية",
        field7_title: "الحدائق والمتنزهات",
        field7_desc: "تصميم وتنفيذ الحدائق العامة والمتنزهات والمساحات الخضراء",
        field8_title: "تحسين المدن",
        field8_desc: "مشاريع تطوير وتحسين البنية التحتية للمدن والأحياء السكنية",
        
        // Detailed Services - Construction
        detail_construction_title: "الخدمات الإنشائية",
        detail_construction_item1: "بناء المباني السكنية والفلل الفاخرة",
        detail_construction_item2: "إنشاء المباني التجارية والمجمعات",
        detail_construction_item3: "تنفيذ المشاريع الصناعية والمستودعات",
        detail_construction_item4: "التصميم المعماري والإشراف الهندسي",
        detail_construction_item5: "أعمال الترميم والتجديد",
        
        // Detailed Services - Maintenance
        detail_maintenance_title: "خدمات الصيانة",
        detail_maintenance_item1: "الصيانة الوقائية والدورية للمباني",
        detail_maintenance_item2: "صيانة الأنظمة الكهربائية والإنارة",
        detail_maintenance_item3: "صيانة أنظمة التكييف والتبريد",
        detail_maintenance_item4: "صيانة السباكة والصرف الصحي",
        detail_maintenance_item5: "عقود الصيانة الشاملة السنوية",
        
        // Detailed Services - Cleaning
        detail_cleaning_title: "خدمات النظافة",
        detail_cleaning_item1: "النظافة اليومية للمنشآت",
        detail_cleaning_item2: "التنظيف العميق والتعقيم الشامل",
        detail_cleaning_item3: "تنظيف الواجهات والزجاج الخارجي",
        detail_cleaning_item4: "تنظيف السجاد والموكيت",
        detail_cleaning_item5: "إدارة النفايات والتخلص الآمن",
        
        // Detailed Services - Insurance
        detail_insurance_title: "وساطة التأمين",
        detail_insurance_item1: "التأمين على المشاريع والمقاولات",
        detail_insurance_item2: "التأمين الطبي الجماعي",
        detail_insurance_item3: "التأمين على الممتلكات والمعدات",
        detail_insurance_item4: "تأمين المسؤولية المهنية",
        detail_insurance_item5: "استشارات تأمينية متخصصة",
        
        // Detailed Services - Car Wash
        detail_carwash_title: "توريد وتركيب مغاسل السيارات",
        detail_carwash_item1: "مغاسل أوتوماتيكية متطورة",
        detail_carwash_item2: "أنظمة غسيل يدوي احترافية",
        detail_carwash_item3: "معدات تلميع وتجفيف عالية الجودة",
        detail_carwash_item4: "أنظمة معالجة وإعادة تدوير المياه",
        detail_carwash_item5: "صيانة دورية وقطع غيار أصلية",
        
        // About Page
        about_page_title: "من نحن",
        about_intro_title: "مؤسسة وطنية رائدة",
        about_intro_desc: "مؤسسة وطنية تأسست وفقاً لمعايير فريدة وخبرة عميقة نستلهم منها رؤيتنا الراسخة لتقديم منتجات وخدمات إنشائية تتسم بأعلى درجات الجودة والإتقان. نمتلك فريقاً من المهندسين والفنيين المؤهلين، ونستخدم أحدث التقنيات والمعدات لضمان تنفيذ المشاريع وفق أعلى المعايير العالمية.",
        about_vision_title: "رؤيتنا",
        about_vision_desc: "أن نكون الخيار الأول والأمثل في مجال المقاولات والخدمات المتكاملة في المملكة العربية السعودية والمنطقة.",
        about_mission_title: "رسالتنا",
        about_mission_desc: "تقديم خدمات متميزة بجودة عالية وأسعار تنافسية، مع الالتزام بالمواعيد والمعايير العالمية، وبناء علاقات طويلة الأمد مع عملائنا.",
        about_values_title: "قيمنا",
        
        // Projects Page
        projects_page_title: "مشاريعنا المنفذة",
        projects_intro_title: "إنجازاتنا تتحدث عنا",
        projects_intro_desc: "نفخر بتنفيذ العديد من المشاريع الكبرى في المملكة العربية السعودية، والتي تعكس خبرتنا العميقة والتزامنا بأعلى معايير الجودة والإتقان في جميع مراحل التنفيذ.",
        
        // Project 1
        project1_header_title: "المعهد العالي التقني للبنات بوادي الدواسر",
        project1_header_subtitle: "Higher Technical Institute for Girls in Wadi Al-Dawasir",
        project1_about_title: "نبذة عن المشروع",
        project1_desc: "يتكون مشروع المعهد العالي التقني للبنات بوادي الدواسر من مبنى الكلية (المبنى التعليمي)، ومبنى المكتبة، ومبنى الكافتيريا، والعديد من المباني المساعدة، ومبنى الدعم، والطرقات، واللوحات الإرشادية، وشبكة الكهرباء، وشبكة تصريف مياه الأمطار، وشبكة الصرف الصحي، ومحطة معالجة مياه الصرف الصحي، والسور والبوابات وغرف الحراسة.",
        project1_scope_title: "نطاق الأعمال المنفذة:",
        project1_item1: "المبنى التعليمي الرئيسي بكامل تجهيزاته",
        project1_item2: "مبنى المكتبة ومبنى الكافتيريا",
        project1_item3: "المباني المساعدة ومباني الدعم",
        project1_item4: "شبكة الكهرباء الكاملة",
        project1_item5: "شبكة تصريف مياه الأمطار",
        project1_item6: "شبكة الصرف الصحي ومحطة المعالجة",
        project1_item7: "الطرقات واللوحات الإرشادية",
        project1_item8: "السور والبوابات وغرف الحراسة",
        
        // Project 2
        project2_header_title: "مشروع البنية التحتية المرحلة الثانية - جامعة الجوف",
        project2_header_subtitle: "Infrastructure Project, Phase Two - Al-Jouf University",
        project2_about_title: "نبذة عن المشروع",
        project2_desc: "يشمل نطاق العمل لمشروع البنية التحتية المرحلة الثانية لجامعة الجوف أعمال المساحة وتسوية الأرض، وتمديد خطوط الكابلات متوسطة الجهد تحت الأرض، وأعمال شبكة الكهرباء والمحطات الفرعية وخطوط الطاقة، وأعمال شبكة الصرف الصحي ومحطة معالجة الصرف الصحي وشبكة مياه الشرب ومعالجة الصرف الصحي، ومياه الأمطار والطرقات والأرصفة وإشارات المرور وغرف الحراسة ومناطق خضراء والأسوار.",
        project2_scope_title: "نطاق الأعمال المنفذة:",
        project2_item1: "أعمال المساحة وتسوية الأرض",
        project2_item2: "تمديد خطوط الكابلات متوسطة الجهد تحت الأرض",
        project2_item3: "أعمال شبكة الكهرباء والمحطات الفرعية",
        project2_item4: "شبكة الصرف الصحي ومحطة المعالجة",
        project2_item5: "شبكة مياه الشرب ومعالجة المياه",
        project2_item6: "شبكة تصريف مياه الأمطار",
        project2_item7: "الطرقات والأرصفة وإشارات المرور",
        project2_item8: "المناطق الخضراء والأسوار والبوابات",
        
        // Project 3
        project3_header_title: "مشروع البنية التحتية المرحلة الثالثة والرابعة - جامعة الجوف",
        project3_header_subtitle: "Infrastructure Project, Phases Three and Four - Al-Jouf University",
        project3_about_title: "نبذة عن المشروع",
        project3_desc: "يشمل نطاق العمل لمشروع البنية التحتية المرحلة الثالثة والرابعة لجامعة الجوف أعمال المساحة وتسوية الأرض، وتمديد خطوط الكابلات متوسطة الجهد تحت الأرض، وأعمال شبكة الكهرباء والمحطات الفرعية وخطوط الطاقة، وغرف التفتيش وغرف المفاتيح ومبنى المولد الاحتياطي.",
        project3_scope_title: "نطاق الأعمال المنفذة:",
        project3_item1: "أعمال المساحة وتسوية الأرض",
        project3_item2: "تمديد خطوط الكابلات متوسطة الجهد",
        project3_item3: "أعمال شبكة الكهرباء الكاملة",
        project3_item4: "المحطات الفرعية وخطوط الطاقة",
        project3_item5: "غرف التفتيش وغرف المفاتيح",
        project3_item6: "مبنى المولد الاحتياطي",
        
        // Stats
        stats_projects_count: "+500",
        stats_projects_label: "مشروع منفذ",
        stats_clients_count: "+200",
        stats_clients_label: "عميل راضٍ",
        stats_experience_count: "15+",
        stats_experience_label: "سنة خبرة",
        stats_quality_count: "100%",
        stats_quality_label: "التزام بالجودة",
        
        // Breadcrumb
        breadcrumb_home: "الرئيسية",
        breadcrumb_services: "الخدمات",
        breadcrumb_about: "من نحن",
        breadcrumb_projects: "المشاريع",
        breadcrumb_investors: "المستثمرون",
        breadcrumb_contact: "اتصل بنا",
        
        // Contact Page
        contact_page_title: "تواصل معنا",
        contact_get_in_touch: "ابقَ على تواصل",
        contact_subject: "الموضوع",
        contact_subject_general: "استفسار عام",
        contact_subject_service: "طلب خدمة",
        contact_subject_quote: "طلب عرض سعر",
        contact_subject_support: "الدعم الفني",
        contact_find_us: "موقعنا",
        contact_info_title: "معلومات الاتصال",
        
        // Investors Page
        investors_page_title: "خدمات المستثمرين الأجانب",
        investors_welcome: "مرحباً بالمستثمرين الأجانب",
        investors_intro: "نوفر حلولاً متكاملة للمستثمرين الأجانب الراغبين في دخول السوق السعودي",
        investors_service1: "تأسيس الشركات والتراخيص",
        investors_service2: "الاستشارات القانونية والتجارية",
        investors_service3: "دراسات الجدوى الاقتصادية",
        investors_service4: "إدارة وتنفيذ المشاريع",
        investors_contact_title: "تواصل معنا",
        
        // Form Fields
        form_company: "اسم الشركة",
        form_country: "الدولة",
        form_inquiry: "استفسارك",
        form_subject_label: "اختر الموضوع",
        
        // Common
        learn_more: "اعرف المزيد",
        read_more: "اقرأ المزيد",
        view_all: "عرض الكل",
        back_to_home: "العودة للرئيسية",
        request_quote: "اطلب عرض سعر",
        our_services: "خدماتنا",
        
        // Error Messages
        error_name_required: "الاسم مطلوب",
        error_name_min: "الاسم يجب أن يكون 3 أحرف على الأقل",
        error_email_required: "البريد الإلكتروني مطلوب",
        error_email_invalid: "البريد الإلكتروني غير صحيح",
        error_phone_required: "رقم الهاتف مطلوب",
        error_phone_invalid: "رقم الهاتف غير صحيح",
        error_message_required: "الرسالة مطلوبة",
        error_message_min: "الرسالة يجب أن تكون 10 أحرف على الأقل",
        error_form_invalid: "يرجى تصحيح الأخطاء في النموذج",
        
        // Success Messages
        success_form_sent: "شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.",
        success_request_sent: "تم إرسال طلبك بنجاح! سنتواصل معك قريباً.",
        
        // Loading
        loading_sending: "جاري الإرسال...",
        loading_please_wait: "يرجى الانتظار...",
        
        // Car Wash Page
        carwash_page_title: "توريد وتركيب مغاسل السيارات",
        carwash_breadcrumb: "مغاسل السيارات",
        carwash_intro_title: "حلول متكاملة لمغاسل السيارات",
        carwash_intro_desc: "نقدم في شركة مسام خدمات توريد وتركيب مغاسل السيارات بأحدث التقنيات العالمية. نوفر حلول شاملة تبدأ من التصميم والتخطيط، مروراً بالتوريد والتركيب، وصولاً إلى الصيانة الدورية. نعمل مع أفضل الموردين العالميين لضمان جودة المعدات وكفاءة التشغيل، مع توفير دعم فني متكامل وقطع غيار أصلية.",
        carwash_feature1_title: "تقنيات متطورة",
        carwash_feature1_desc: "نستخدم أحدث أنظمة الغسيل الأوتوماتيكية والتقنيات الحديثة التي توفر الوقت والجهد مع نتائج مثالية",
        carwash_feature2_title: "توفير المياه",
        carwash_feature2_desc: "أنظمة ذكية لإعادة تدوير المياه وتقليل الاستهلاك بنسبة تصل إلى 70% مع الحفاظ على جودة الغسيل",
        carwash_feature3_title: "صديقة للبيئة",
        carwash_feature3_desc: "مواد تنظيف آمنة وصديقة للبيئة، مع أنظمة معالجة مياه متقدمة تحافظ على البيئة",
        carwash_feature4_title: "صيانة شاملة",
        carwash_feature4_desc: "عقود صيانة دورية مع فريق فني متخصص وتوفير قطع الغيار الأصلية بأسعار تنافسية",
        carwash_feature5_title: "سرعة التنفيذ",
        carwash_feature5_desc: "التزام تام بالمواعيد المحددة مع ضمان جودة التركيب والتشغيل من أول يوم",
        carwash_feature6_title: "دعم فني 24/7",
        carwash_feature6_desc: "فريق دعم فني متاح على مدار الساعة لحل أي مشكلة أو استفسار بسرعة وكفاءة",
        carwash_products_title: "منتجاتنا من مغاسل السيارات",
        carwash_product1_badge: "المنتج الأول",
        carwash_product1_title: "مغسلة سيارات أوتوماتيكية (بدون لمس)",
        carwash_product1_subtitle: "Touchless Car Wash Machine",
        carwash_product1_model: "الموديل: TL600",
        carwash_product1_specs: "المواصفات والمميزات:",
        carwash_product1_spec1: "ضمان سلامة عالي للسيارة",
        carwash_product1_spec2: "تنظيف شامل بدون لمس",
        carwash_product1_spec3: "أنماط غسيل قابلة للتخصيص",
        carwash_product1_spec4: "سرعة وفعالية في الأداء",
        carwash_product1_spec5: "نظام رش متطور بضغط عالي",
        carwash_product2_badge: "المنتج الثاني",
        carwash_product2_title: "مغسلة سيارات بالفرش (رول أوفر)",
        carwash_product2_subtitle: "Rollover Car Wash Machine",
        carwash_product2_model: "الموديل: BT500",
        carwash_product2_specs: "المواصفات والمميزات:",
        carwash_product2_spec1: "نظام ذكي ضد الاصطدام",
        carwash_product2_spec2: "غسيل مسبق بضغط عالي",
        carwash_product2_spec3: "فرش ناعمة جداً من المايكروفايبر",
        carwash_product2_spec4: "تمنع الخدوش بشكل كامل",
        carwash_product2_spec5: "تقنية متقدمة للتنظيف العميق",
        carwash_product3_badge: "المنتج الثالث",
        carwash_product3_title: "مغسلة النفق",
        carwash_product3_subtitle: "Tunnel Car Wash System",
        carwash_product3_model: "الموديل: BT900",
        carwash_product3_specs: "المواصفات والمميزات:",
        carwash_product3_spec1: "الحل النهائي للمواقع المزدحمة",
        carwash_product3_spec2: "تغسل حتى 40 سيارة في الساعة",
        carwash_product3_spec3: "إطار مجلفن مقاوم للصدأ",
        carwash_product3_spec4: "9 فرش للتنظيف الشامل",
        carwash_product3_spec5: "مثالية للاستخدام التجاري المكثف",
        carwash_product4_badge: "المنتج الرابع",
        carwash_product4_title: "مغسلة الشاحنات والباصات",
        carwash_product4_subtitle: "Truck & Bus Wash Machine",
        carwash_product4_model: "الموديل: TR300",
        carwash_product4_specs: "المواصفات والمميزات:",
        carwash_product4_spec1: "مثالية للحافلات العامة والشاحنات",
        carwash_product4_spec2: "تغسل 15-20 مركبة بالساعة",
        carwash_product4_spec3: "مصممة لتدوم طويلاً",
        carwash_product4_spec4: "تتعامل مع الأحجام الكبيرة",
        carwash_product4_spec5: "صيانة سهلة وقطع غيار متوفرة",
        carwash_cta_title: "هل أنت مستعد لبدء مشروعك؟",
        carwash_cta_desc: "تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر تنافسي",
        carwash_cta_button: "اتصل بنا الآن",
        
        // Construction Page
        construction_page_title: "الخدمات الإنشائية",
        construction_breadcrumb: "الخدمات الإنشائية",
        construction_intro_title: "خبرة واسعة في المشاريع الإنشائية",
        construction_intro_desc: "نتخصص في شركة مسام في تنفيذ المشاريع الإنشائية من الألف إلى الياء بأعلى معايير الجودة والإتقان. نمتلك خبرة واسعة في بناء المباني السكنية والتجارية والصناعية، بالإضافة إلى تنفيذ مشاريع البنية التحتية الشاملة. فريقنا من المهندسين والفنيين المؤهلين يستخدم أحدث التقنيات والمعدات لضمان تسليم المشاريع في الوقت المحدد وبجودة تفوق التوقعات.",
        construction_feature1_title: "خبرة واسعة",
        construction_feature1_desc: "أكثر من 15 عاماً من الخبرة في تنفيذ مشاريع إنشائية متنوعة بأعلى معايير الجودة والاحترافية",
        construction_feature2_title: "فريق محترف",
        construction_feature2_desc: "مهندسون وفنيون مؤهلون ومعتمدون يمتلكون الخبرة والكفاءة لتنفيذ جميع أنواع المشاريع",
        construction_feature3_title: "معدات حديثة",
        construction_feature3_desc: "نستخدم أحدث المعدات والتقنيات في مجال البناء لضمان الدقة والكفاءة في التنفيذ",
        construction_feature4_title: "التزام بالمواعيد",
        construction_feature4_desc: "نلتزم بتسليم المشاريع في المواعيد المحددة دون تأخير مع الحفاظ على أعلى معايير الجودة",
        construction_feature5_title: "ضمان الجودة",
        construction_feature5_desc: "نطبق أنظمة صارمة لمراقبة الجودة في جميع مراحل التنفيذ لضمان التميز في كل مشروع",
        construction_feature6_title: "أسعار تنافسية",
        construction_feature6_desc: "نقدم أفضل الأسعار في السوق مع الحفاظ على أعلى مستويات الجودة والخدمة",
        construction_services_title: "خدماتنا الإنشائية المتخصصة",
        construction_residential_title: "المباني السكنية",
        construction_residential_item1: "بناء الفلل الخاصة والقصور",
        construction_residential_item2: "إنشاء العمارات السكنية",
        construction_residential_item3: "تنفيذ المجمعات السكنية",
        construction_residential_item4: "التشطيبات الداخلية الفاخرة",
        construction_commercial_title: "المباني التجارية",
        construction_commercial_item1: "بناء المراكز التجارية",
        construction_commercial_item2: "إنشاء المكاتب الإدارية",
        construction_commercial_item3: "تنفيذ صالات العرض",
        construction_commercial_item4: "بناء المحلات التجارية",
        construction_industrial_title: "المشاريع الصناعية",
        construction_industrial_item1: "بناء المستودعات الكبيرة",
        construction_industrial_item2: "إنشاء المصانع",
        construction_industrial_item3: "تنفيذ ورش العمل",
        construction_industrial_item4: "بناء المخازن المتخصصة",
        construction_infrastructure_title: "البنية التحتية",
        construction_infrastructure_item1: "إنشاء شبكات الطرق",
        construction_infrastructure_item2: "تنفيذ شبكات المياه",
        construction_infrastructure_item3: "بناء شبكات الكهرباء",
        construction_infrastructure_item4: "تركيب أنظمة الصرف الصحي",
        construction_cta_title: "هل أنت مستعد لبدء مشروعك؟",
        construction_cta_desc: "تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر تنافسي",
        construction_cta_button: "اتصل بنا الآن",
        
        // Maintenance Page
        maintenance_page_title: "خدمات الصيانة",
        maintenance_breadcrumb: "خدمات الصيانة",
        maintenance_intro_title: "صيانة شاملة لجميع المنشآت",
        maintenance_intro_desc: "نوفر في شركة مسام خدمات صيانة متكاملة للمباني والمنشآت بجميع أنواعها. فريقنا من الفنيين المؤهلين والمعتمدين جاهز لتقديم خدمات الصيانة الوقائية والإصلاحية على مدار الساعة. نستخدم أحدث الأدوات والتقنيات لضمان أعلى مستويات الأداء والكفاءة، مع توفير قطع الغيار الأصلية وعقود صيانة مرنة تناسب احتياجاتكم.",
        maintenance_feature1_title: "صيانة وقائية",
        maintenance_feature1_desc: "برامج صيانة وقائية منتظمة لتجنب الأعطال وإطالة عمر المعدات والأنظمة",
        maintenance_feature2_title: "استجابة سريعة",
        maintenance_feature2_desc: "فريق جاهز للاستجابة السريعة لأي طارئ على مدار الساعة طوال أيام الأسبوع",
        maintenance_feature3_title: "فنيون مؤهلون",
        maintenance_feature3_desc: "فنيون معتمدون ومدربون على أعلى مستوى في جميع تخصصات الصيانة",
        maintenance_feature4_title: "قطع غيار أصلية",
        maintenance_feature4_desc: "نستخدم قطع غيار أصلية ومعتمدة لضمان أفضل أداء وأطول عمر للمعدات",
        maintenance_feature5_title: "عقود مرنة",
        maintenance_feature5_desc: "عقود صيانة شاملة بخيارات مرنة تناسب جميع الاحتياجات والميزانيات",
        maintenance_feature6_title: "دعم 24/7",
        maintenance_feature6_desc: "دعم فني متواصل على مدار الساعة لضمان استمرارية العمل دون انقطاع",
        maintenance_services_title: "خدمات الصيانة المتخصصة",
        maintenance_electrical_title: "الصيانة الكهربائية",
        maintenance_hvac_title: "صيانة التكييف",
        maintenance_plumbing_title: "صيانة السباكة",
        maintenance_general_title: "الصيانة العامة",
        maintenance_cta_title: "هل أنت مستعد لبدء مشروعك؟",
        maintenance_cta_desc: "تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر تنافسي",
        maintenance_cta_button: "اتصل بنا الآن",
        
        // Cleaning Page
        cleaning_page_title: "خدمات النظافة",
        cleaning_breadcrumb: "خدمات النظافة",
        cleaning_intro_title: "حلول نظافة احترافية ومتكاملة",
        cleaning_intro_desc: "نقدم في شركة مسام خدمات نظافة احترافية ومتكاملة للمنشآت بجميع أنواعها. فريقنا المدرب والمجهز بأحدث المعدات والمواد الصديقة للبيئة يضمن لكم بيئة نظيفة وصحية. نوفر حلول نظافة مخصصة تناسب احتياجاتكم سواء كانت نظافة يومية، تنظيف عميق، أو خدمات متخصصة. نلتزم بأعلى معايير الجودة والسلامة في جميع خدماتنا.",
        cleaning_feature1_title: "فريق مدرب",
        cleaning_feature1_desc: "عمال نظافة مدربون ومؤهلون على أعلى مستوى في جميع أنواع خدمات التنظيف",
        cleaning_feature2_title: "مواد صديقة للبيئة",
        cleaning_feature2_desc: "نستخدم مواد تنظيف آمنة وصديقة للبيئة لا تضر بالصحة أو البيئة",
        cleaning_feature3_title: "معدات حديثة",
        cleaning_feature3_desc: "أحدث معدات وأجهزة التنظيف لضمان أفضل النتائج بأقل وقت وجهد",
        cleaning_feature4_title: "جودة عالية",
        cleaning_feature4_desc: "نلتزم بأعلى معايير الجودة في جميع خدماتنا لضمان رضاكم التام",
        cleaning_feature5_title: "أسعار مناسبة",
        cleaning_feature5_desc: "أسعار تنافسية وعروض خاصة تناسب جميع الميزانيات دون المساس بالجودة",
        cleaning_feature6_title: "مرونة في المواعيد",
        cleaning_feature6_desc: "جداول عمل مرنة تناسب احتياجاتكم مع إمكانية العمل خارج أوقات الدوام",
        cleaning_services_title: "خدمات النظافة المتخصصة",
        cleaning_daily_title: "النظافة اليومية",
        cleaning_daily_item1: "تنظيف المكاتب والممرات",
        cleaning_daily_item2: "تنظيف دورات المياه",
        cleaning_daily_item3: "إفراغ سلال المهملات",
        cleaning_daily_item4: "مسح وتلميع الأرضيات",
        cleaning_deep_title: "التنظيف العميق",
        cleaning_deep_item1: "تنظيف السجاد والموكيت",
        cleaning_deep_item2: "تنظيف الأثاث والمفروشات",
        cleaning_deep_item3: "غسيل وتنظيف الستائر",
        cleaning_deep_item4: "تلميع وتنظيف الأرضيات",
        cleaning_facade_title: "تنظيف الواجهات",
        cleaning_facade_item1: "تنظيف الزجاج الخارجي",
        cleaning_facade_item2: "تنظيف الواجهات الحجرية",
        cleaning_facade_item3: "تنظيف اللافتات والإعلانات",
        cleaning_facade_item4: "إزالة الأوساخ العنيدة",
        cleaning_special_title: "خدمات خاصة",
        cleaning_special_item1: "تنظيف بعد التشطيب",
        cleaning_special_item2: "تنظيف المناسبات والفعاليات",
        cleaning_special_item3: "تعقيم شامل ومكافحة عدوى",
        cleaning_special_item4: "إزالة الروائح الكريهة",
        cleaning_cta_title: "هل أنت مستعد لبدء مشروعك؟",
        cleaning_cta_desc: "تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر تنافسي",
        cleaning_cta_button: "اتصل بنا الآن",
        
        // Insurance Page
        insurance_page_title: "وساطة التأمين",
        insurance_breadcrumb: "وساطة التأمين",
        insurance_intro_title: "وسيط تأمين معتمد وموثوق",
        insurance_intro_desc: "كوسيط تأمين معتمد، نساعدك في مؤسسة مسام للمقاولات في اختيار أفضل الحلول التأمينية التي تناسب احتياجاتك. نتعامل مع أفضل شركات التأمين في المملكة لنوفر لك تغطية شاملة وأسعار تنافسية. فريقنا من الخبراء المتخصصين في مجال التأمين يقدم لك استشارات مجانية ويساعدك في اختيار الوثيقة المناسبة، مع متابعة مستمرة لضمان حصولك على أفضل خدمة.",
        insurance_feature1_title: "وسيط معتمد",
        insurance_feature1_desc: "وسيط تأمين معتمد من هيئة التأمين السعودية مع سجل حافل بالنجاحات",
        insurance_feature2_title: "تغطية شاملة",
        insurance_feature2_desc: "نوفر جميع أنواع التأمين بتغطية شاملة تحميك من جميع المخاطر المحتملة",
        insurance_feature3_title: "أسعار تنافسية",
        insurance_feature3_desc: "نتفاوض مع شركات التأمين للحصول على أفضل الأسعار والعروض لعملائنا",
        insurance_feature4_title: "استشارات مجانية",
        insurance_feature4_desc: "نقدم استشارات تأمينية مجانية لمساعدتك في اختيار الحل الأمثل",
        insurance_feature5_title: "معالجة سريعة",
        insurance_feature5_desc: "إجراءات سريعة ومبسطة لإصدار الوثائق ومعالجة المطالبات",
        insurance_feature6_title: "دعم مستمر",
        insurance_feature6_desc: "فريق دعم متواصل لمساعدتك في أي استفسار أو مطالبة تأمينية",
        insurance_services_title: "خدمات التأمين المتخصصة",
        insurance_project_title: "تأمين المشاريع",
        insurance_project_item1: "تأمين المقاولات والإنشاءات",
        insurance_project_item2: "تأمين المعدات والآليات",
        insurance_project_item3: "تأمين المسؤولية المدنية",
        insurance_project_item4: "تأمين الأخطاء المهنية",
        insurance_medical_title: "التأمين الطبي",
        insurance_medical_item1: "تأمين جماعي للموظفين",
        insurance_medical_item2: "تأمين طبي عائلي شامل",
        insurance_medical_item3: "تغطية طبية متميزة",
        insurance_medical_item4: "شبكة واسعة من المستشفيات",
        insurance_property_title: "تأمين الممتلكات",
        insurance_property_item1: "تأمين المباني والمنشآت",
        insurance_property_item2: "تأمين المحتويات والأثاث",
        insurance_property_item3: "تأمين ضد الحريق والكوارث",
        insurance_property_item4: "تأمين ضد السرقة والتخريب",
        insurance_other_title: "تأمينات أخرى",
        insurance_other_item1: "تأمين المركبات الشامل",
        insurance_other_item2: "تأمين الحوادث الشخصية",
        insurance_other_item3: "تأمين السفر والرحلات",
        insurance_other_item4: "تأمين الشحن والبضائع",
        insurance_cta_title: "هل أنت مستعد لبدء مشروعك؟",
        insurance_cta_desc: "تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر تنافسي",
        insurance_cta_button: "اتصل بنا الآن"
    },
    en: {
        // Logo
        logo_name: "Mesam Company",
        
        // Navigation
        nav_home: "Home",
        nav_services: "Services",
        nav_about: "About Us",
        nav_projects: "Projects",
        nav_investors: "Investors",
        nav_contact: "Contact",
        
        // Hero Section
        hero_title: "Your Trusted Partner in Success",
        hero_subtitle: "We provide integrated solutions in construction, maintenance, cleaning, and insurance",
        hero_btn_services: "Explore Services",
        hero_btn_contact: "Contact Us",
        
        // Services Section
        services_title: "Our Distinguished Services",
        services_subtitle: "We provide a comprehensive range of professional services to meet all your needs",
        services_badge: "What We Offer",
        
        // Service 1: Construction
        service1_title: "Construction Services",
        service1_desc: "We specialize in executing construction projects from A to Z, starting from engineering design to final delivery. We adhere to the highest quality and safety standards in all construction phases.",
        service1_item1: "Residential, commercial buildings and villas",
        service1_item2: "Industrial projects and warehouses",
        service1_item3: "Architectural design and engineering supervision",
        service1_item4: "Infrastructure and road works",
        
        // Service 2: Maintenance
        service2_title: "Maintenance Services",
        service2_desc: "We provide comprehensive maintenance services for buildings and facilities with a specialized technical team and modern equipment. We ensure continuous operation of all systems efficiently through preventive and periodic maintenance programs.",
        service2_item1: "Preventive and corrective building maintenance",
        service2_item2: "Electrical systems and lighting maintenance",
        service2_item3: "Air conditioning and cooling systems maintenance",
        service2_item4: "Comprehensive annual maintenance contracts",
        
        // Service 3: Cleaning
        service3_title: "Cleaning Services",
        service3_desc: "We provide professional and integrated cleaning solutions for residential, commercial and industrial facilities. Our trained team uses the latest equipment and eco-friendly materials to ensure a clean and healthy environment.",
        service3_item1: "Daily and periodic facility cleaning",
        service3_item2: "Deep cleaning and comprehensive sterilization",
        service3_item3: "Facade and exterior glass cleaning",
        service3_item4: "Waste management and safe disposal",
        
        // Service 4: Insurance
        service4_title: "Insurance Brokerage",
        service4_desc: "As a certified insurance broker, we help you choose the best insurance solutions that suit your needs. We work with the best insurance companies to provide comprehensive coverage and competitive prices.",
        service4_item1: "Project and contracting insurance",
        service4_item2: "Group medical insurance for employees",
        service4_item3: "Property and equipment insurance",
        service4_item4: "Professional and general liability insurance",
        
        // Service 5: General Services
        service5_title: "General Services",
        service5_desc: "We provide a diverse package of support services that help operate and manage your facility efficiently. Integrated solutions covering all your daily operational needs.",
        service5_item1: "Facility management and full operation",
        service5_item2: "Specialized security and guard services",
        service5_item3: "Transportation and logistics services",
        service5_item4: "Hospitality and reception services",
        
        // Service 6: Car Wash
        service6_title: "Car Wash Supply & Installation",
        service6_desc: "We provide integrated solutions for supplying and installing modern car wash facilities with the latest technologies and international equipment. We offer advanced washing systems suitable for all commercial needs.",
        service6_item1: "Advanced automatic car wash systems with latest technology",
        service6_item2: "Professional manual washing systems and complete equipment",
        service6_item3: "High-quality polishing and drying equipment",
        service6_item4: "Periodic maintenance services and spare parts supply",
        
        service_link: "Request Service",
        
        // About Section
        about_badge: "About Us",
        about_title: "Building Trust with Every Project",
        about_desc1: "A national institution established according to unique standards and deep experience, from which we draw inspiration for our established vision to provide construction products and services characterized by the highest levels of quality and mastery",
        about_desc2: "We have a team of qualified engineers and technicians, and we use the latest technologies and equipment to ensure project execution according to the highest international standards",
        about_feature1_title: "Certified Quality",
        about_feature1_desc: "We adhere to the highest international quality standards",
        about_feature2_title: "Professional Team",
        about_feature2_desc: "Specialized experts in all fields",
        about_years: "Years of Experience",
        
        // Projects Section
        projects_badge: "Our Projects",
        projects_title: "Successfully Completed Projects",
        projects_subtitle: "We are proud of our achievements in executing diverse projects with the highest quality standards",
        project1_title: "Higher Technical Institute for Girls",
        project1_desc: "Integrated project in Wadi Al-Dawasir including educational buildings and infrastructure",
        project2_title: "Infrastructure - Al-Jouf University",
        project2_desc: "Phase Two - Electricity, water networks and roads",
        project3_title: "Infrastructure - Al-Jouf University",
        project3_desc: "Phases Three and Four - Advanced electrical networks",
        project4_title: "Various Projects",
        project4_desc: "More than 500 residential, commercial and industrial projects",
        projects_btn: "View All Projects",
        
        // Stats
        stat_projects: "Project",
        stat_clients: "Client",
        stat_experience: "Years Experience",
        
        // Investors Section
        investors_badge: "For Investors",
        investors_title: "Foreign Investor Services",
        investors_subtitle: "We provide integrated solutions for foreign investors wishing to enter the Saudi market. We accompany you every step from company establishment to successful business launch.",
        investor1_title: "Company Formation & Licensing",
        investor1_desc: "We help you complete all company establishment procedures, obtain commercial registration, and get necessary licenses from relevant authorities quickly and easily.",
        investor2_title: "Legal & Business Consulting",
        investor2_desc: "We provide specialized legal consultations in Saudi regulations and laws, and help you understand the business environment and laws governing foreign investment.",
        investor3_title: "Economic Feasibility Studies",
        investor3_desc: "Preparation of detailed feasibility studies for your investment projects, including market analysis, expected costs, and potential returns to ensure your investment success.",
        investor4_title: "Project Management & Execution",
        investor4_desc: "We provide integrated management services for your projects from planning and execution to operation, with precise follow-up to ensure achieving your goals.",
        
        // Contact Section
        contact_title: "Contact Us",
        contact_subtitle: "We are here to answer your inquiries and provide the best solutions",
        contact_address: "Address",
        contact_address_text: "King Fahd Street, Riyadh, Kingdom of Saudi Arabia",
        contact_phone: "Phone",
        contact_email: "Email",
        contact_website: "Website",
        form_name: "Full Name",
        form_email: "Email Address",
        form_phone: "Phone Number",
        form_message: "How can we help you?",
        form_submit: "Send Message",
        
        // Footer
        footer_tagline: "Your trusted partner in success and excellence",
        footer_links: "Quick Links",
        footer_services: "Our Services",
        footer_copyright: "Mesam Contracting. All rights reserved.",
        footer_link_home: "Home",
        footer_link_services: "Our Services",
        footer_link_about: "About Us",
        footer_link_projects: "Our Projects",
        footer_link_contact: "Contact Us",
        footer_service_construction: "Construction Services",
        footer_service_maintenance: "Maintenance Services",
        footer_service_cleaning: "Cleaning Services",
        footer_service_carwash: "Car Wash",
        footer_service_general: "General Services",
        
        // Hero Badge
        hero_badge: "Welcome to",
        hero_tagline: "Building the Future with Expertise and Precision",
        
        // Service Pages
        service_page_header: "Service Details",
        service_about: "About This Service",
        service_features: "What We Offer",
        service_gallery: "Gallery",
        service_request: "Request This Service",
        service_request_btn: "Submit Request",
        service_details: "Project Details",
        
        // Services Page
        services_page_title: "Our Services",
        services_intro_title: "Extensive Experience in Multiple Fields",
        services_intro_desc: "At Mesam Contracting, we have extensive experience gained through executing numerous projects in various fields: infrastructure for all construction projects and roads, residential and commercial contracting works, electrical installations and mechanical works, water and sewage networks, as well as water treatment plants, military projects, parks, and urban improvement.",
        services_fields_title: "Our Areas of Expertise",
        services_detailed_title: "Our Detailed Services",
        
        // Services Fields
        field1_title: "Infrastructure and Roads",
        field1_desc: "Executing comprehensive infrastructure projects and road construction with the latest standards and technologies",
        field2_title: "Electrical Works",
        field2_desc: "Installation and setup of complete electrical systems for residential, commercial and industrial buildings",
        field3_title: "Mechanical Works",
        field3_desc: "Installation and maintenance of mechanical systems, air conditioning and ventilation with high efficiency",
        field4_title: "Water and Sewage Networks",
        field4_desc: "Executing integrated water and sewage networks according to the highest quality standards",
        field5_title: "Water Treatment Plants",
        field5_desc: "Establishing and operating water treatment plants with the latest international technologies",
        field6_title: "Military Projects",
        field6_desc: "Executing military and security projects with complete confidentiality and high security standards",
        field7_title: "Parks and Gardens",
        field7_desc: "Designing and executing public parks, gardens and green spaces",
        field8_title: "Urban Improvement",
        field8_desc: "Development and improvement projects for urban infrastructure and residential neighborhoods",
        
        // Detailed Services - Construction
        detail_construction_title: "Construction Services",
        detail_construction_item1: "Building residential buildings and luxury villas",
        detail_construction_item2: "Constructing commercial buildings and complexes",
        detail_construction_item3: "Executing industrial projects and warehouses",
        detail_construction_item4: "Architectural design and engineering supervision",
        detail_construction_item5: "Renovation and refurbishment works",
        
        // Detailed Services - Maintenance
        detail_maintenance_title: "Maintenance Services",
        detail_maintenance_item1: "Preventive and periodic building maintenance",
        detail_maintenance_item2: "Electrical systems and lighting maintenance",
        detail_maintenance_item3: "Air conditioning and cooling systems maintenance",
        detail_maintenance_item4: "Plumbing and sewage maintenance",
        detail_maintenance_item5: "Comprehensive annual maintenance contracts",
        
        // Detailed Services - Cleaning
        detail_cleaning_title: "Cleaning Services",
        detail_cleaning_item1: "Daily facility cleaning",
        detail_cleaning_item2: "Deep cleaning and comprehensive sterilization",
        detail_cleaning_item3: "Facade and exterior glass cleaning",
        detail_cleaning_item4: "Carpet and upholstery cleaning",
        detail_cleaning_item5: "Waste management and safe disposal",
        
        // Detailed Services - Insurance
        detail_insurance_title: "Insurance Brokerage",
        detail_insurance_item1: "Project and contracting insurance",
        detail_insurance_item2: "Group medical insurance",
        detail_insurance_item3: "Property and equipment insurance",
        detail_insurance_item4: "Professional liability insurance",
        detail_insurance_item5: "Specialized insurance consultations",
        
        // Detailed Services - Car Wash
        detail_carwash_title: "Car Wash Supply & Installation",
        detail_carwash_item1: "Advanced automatic car wash systems",
        detail_carwash_item2: "Professional manual washing systems",
        detail_carwash_item3: "High-quality polishing and drying equipment",
        detail_carwash_item4: "Water treatment and recycling systems",
        detail_carwash_item5: "Periodic maintenance and original spare parts",
        
        // About Page
        about_page_title: "About Us",
        about_intro_title: "A Leading National Institution",
        about_intro_desc: "A national institution established according to unique standards and deep experience, from which we draw our established vision to provide construction products and services characterized by the highest levels of quality and mastery. We have a team of qualified engineers and technicians, and we use the latest technologies and equipment to ensure project execution according to the highest international standards.",
        about_vision_title: "Our Vision",
        about_vision_desc: "To be the first and best choice in the field of contracting and integrated services in the Kingdom of Saudi Arabia and the region.",
        about_mission_title: "Our Mission",
        about_mission_desc: "To provide distinguished services with high quality and competitive prices, while adhering to deadlines and international standards, and building long-term relationships with our clients.",
        about_values_title: "Our Values",
        
        // Projects Page
        projects_page_title: "Our Completed Projects",
        projects_intro_title: "Our Achievements Speak for Themselves",
        projects_intro_desc: "We are proud to have executed many major projects in the Kingdom of Saudi Arabia, which reflect our deep experience and commitment to the highest standards of quality and mastery in all stages of execution.",
        
        // Project 1
        project1_header_title: "Higher Technical Institute for Girls in Wadi Al-Dawasir",
        project1_header_subtitle: "Higher Technical Institute for Girls in Wadi Al-Dawasir",
        project1_about_title: "About the Project",
        project1_desc: "The Higher Technical Institute for Girls project in Wadi Al-Dawasir consists of the college building (educational building), library building, cafeteria building, several auxiliary buildings, support building, roads, signage, electrical network, rainwater drainage network, sewage network, sewage treatment plant, fence, gates and guard rooms.",
        project1_scope_title: "Scope of Work Executed:",
        project1_item1: "Main educational building with full equipment",
        project1_item2: "Library building and cafeteria building",
        project1_item3: "Auxiliary buildings and support buildings",
        project1_item4: "Complete electrical network",
        project1_item5: "Rainwater drainage network",
        project1_item6: "Sewage network and treatment plant",
        project1_item7: "Roads and signage",
        project1_item8: "Fence, gates and guard rooms",
        
        // Project 2
        project2_header_title: "Infrastructure Project, Phase Two - Al-Jouf University",
        project2_header_subtitle: "Infrastructure Project, Phase Two - Al-Jouf University",
        project2_about_title: "About the Project",
        project2_desc: "The scope of work for the Phase Two infrastructure project at Al-Jouf University includes surveying and land leveling, underground medium voltage cable lines, electrical network and substations and power lines, sewage network and sewage treatment plant, drinking water network and sewage treatment, rainwater, roads, sidewalks, traffic signals, guard rooms, green areas and fences.",
        project2_scope_title: "Scope of Work Executed:",
        project2_item1: "Surveying and land leveling works",
        project2_item2: "Underground medium voltage cable lines",
        project2_item3: "Electrical network and substations",
        project2_item4: "Sewage network and treatment plant",
        project2_item5: "Drinking water network and water treatment",
        project2_item6: "Rainwater drainage network",
        project2_item7: "Roads, sidewalks and traffic signals",
        project2_item8: "Green areas, fences and gates",
        
        // Project 3
        project3_header_title: "Infrastructure Project, Phases Three and Four - Al-Jouf University",
        project3_header_subtitle: "Infrastructure Project, Phases Three and Four - Al-Jouf University",
        project3_about_title: "About the Project",
        project3_desc: "The scope of work for the Phase Three and Four infrastructure project at Al-Jouf University includes surveying and land leveling, underground medium voltage cable lines, electrical network and substations and power lines, inspection rooms, switch rooms and backup generator building.",
        project3_scope_title: "Scope of Work Executed:",
        project3_item1: "Surveying and land leveling works",
        project3_item2: "Medium voltage cable lines",
        project3_item3: "Complete electrical network works",
        project3_item4: "Substations and power lines",
        project3_item5: "Inspection rooms and switch rooms",
        project3_item6: "Backup generator building",
        
        // Stats
        stats_projects_count: "+500",
        stats_projects_label: "Completed Projects",
        stats_clients_count: "+200",
        stats_clients_label: "Satisfied Clients",
        stats_experience_count: "15+",
        stats_experience_label: "Years Experience",
        stats_quality_count: "100%",
        stats_quality_label: "Quality Commitment",
        
        // Breadcrumb
        breadcrumb_home: "Home",
        breadcrumb_services: "Services",
        breadcrumb_about: "About Us",
        breadcrumb_projects: "Projects",
        breadcrumb_investors: "Investors",
        breadcrumb_contact: "Contact",
        
        // Contact Page
        contact_page_title: "Contact Us",
        contact_get_in_touch: "Get in Touch",
        contact_subject: "Subject",
        contact_subject_general: "General Inquiry",
        contact_subject_service: "Service Request",
        contact_subject_quote: "Request Quote",
        contact_subject_support: "Technical Support",
        contact_find_us: "Find Us",
        contact_info_title: "Contact Information",
        
        // Investors Page
        investors_page_title: "Foreign Investor Services",
        investors_welcome: "Welcome Foreign Investors",
        investors_intro: "We provide integrated solutions for foreign investors wishing to enter the Saudi market",
        investors_service1: "Company Formation & Licensing",
        investors_service2: "Legal & Business Consulting",
        investors_service3: "Economic Feasibility Studies",
        investors_service4: "Project Management & Execution",
        investors_contact_title: "Get in Touch",
        
        // Form Fields
        form_company: "Company Name",
        form_country: "Country",
        form_inquiry: "Your Inquiry",
        form_subject_label: "Select Subject",
        
        // Common
        learn_more: "Learn More",
        read_more: "Read More",
        view_all: "View All",
        back_to_home: "Back to Home",
        request_quote: "Request Quote",
        our_services: "Our Services",
        
        // Error Messages
        error_name_required: "Name is required",
        error_name_min: "Name must be at least 3 characters",
        error_email_required: "Email is required",
        error_email_invalid: "Email is invalid",
        error_phone_required: "Phone is required",
        error_phone_invalid: "Phone is invalid",
        error_message_required: "Message is required",
        error_message_min: "Message must be at least 10 characters",
        error_form_invalid: "Please correct the errors in the form",
        
        // Success Messages
        success_form_sent: "Thank you for contacting us! We will respond as soon as possible.",
        success_request_sent: "Your request has been sent successfully! We will contact you soon.",
        
        // Loading
        loading_sending: "Sending...",
        loading_please_wait: "Please wait...",
        
        // Car Wash Page
        carwash_page_title: "Car Wash Supply & Installation",
        carwash_breadcrumb: "Car Wash",
        carwash_intro_title: "Integrated Car Wash Solutions",
        carwash_intro_desc: "At Mesam Contracting, we provide car wash supply and installation services with the latest international technologies. We offer comprehensive solutions starting from design and planning, through supply and installation, to periodic maintenance. We work with the best international suppliers to ensure equipment quality and operational efficiency, with integrated technical support and original spare parts.",
        carwash_feature1_title: "Advanced Technologies",
        carwash_feature1_desc: "We use the latest automatic washing systems and modern technologies that save time and effort with perfect results",
        carwash_feature2_title: "Water Saving",
        carwash_feature2_desc: "Smart systems for water recycling and reducing consumption by up to 70% while maintaining wash quality",
        carwash_feature3_title: "Eco-Friendly",
        carwash_feature3_desc: "Safe and eco-friendly cleaning materials, with advanced water treatment systems that preserve the environment",
        carwash_feature4_title: "Comprehensive Maintenance",
        carwash_feature4_desc: "Periodic maintenance contracts with a specialized technical team and provision of original spare parts at competitive prices",
        carwash_feature5_title: "Fast Execution",
        carwash_feature5_desc: "Full commitment to specified deadlines with guaranteed installation and operation quality from day one",
        carwash_feature6_title: "24/7 Technical Support",
        carwash_feature6_desc: "Technical support team available around the clock to solve any problem or inquiry quickly and efficiently",
        carwash_products_title: "Our Car Wash Products",
        carwash_product1_badge: "Product One",
        carwash_product1_title: "Touchless Automatic Car Wash",
        carwash_product1_subtitle: "Touchless Car Wash Machine",
        carwash_product1_model: "Model: TL600",
        carwash_product1_specs: "Specifications & Features:",
        carwash_product1_spec1: "High safety guarantee for the vehicle",
        carwash_product1_spec2: "Comprehensive touchless cleaning",
        carwash_product1_spec3: "Customizable wash patterns",
        carwash_product1_spec4: "Speed and efficiency in performance",
        carwash_product1_spec5: "Advanced high-pressure spray system",
        carwash_product2_badge: "Product Two",
        carwash_product2_title: "Brush Car Wash (Rollover)",
        carwash_product2_subtitle: "Rollover Car Wash Machine",
        carwash_product2_model: "Model: BT500",
        carwash_product2_specs: "Specifications & Features:",
        carwash_product2_spec1: "Smart anti-collision system",
        carwash_product2_spec2: "High-pressure pre-wash",
        carwash_product2_spec3: "Very soft microfiber brushes",
        carwash_product2_spec4: "Completely prevents scratches",
        carwash_product2_spec5: "Advanced deep cleaning technology",
        carwash_product3_badge: "Product Three",
        carwash_product3_title: "Tunnel Car Wash",
        carwash_product3_subtitle: "Tunnel Car Wash System",
        carwash_product3_model: "Model: BT900",
        carwash_product3_specs: "Specifications & Features:",
        carwash_product3_spec1: "Ultimate solution for busy locations",
        carwash_product3_spec2: "Washes up to 40 cars per hour",
        carwash_product3_spec3: "Galvanized rust-resistant frame",
        carwash_product3_spec4: "9 brushes for comprehensive cleaning",
        carwash_product3_spec5: "Ideal for intensive commercial use",
        carwash_product4_badge: "Product Four",
        carwash_product4_title: "Truck & Bus Wash",
        carwash_product4_subtitle: "Truck & Bus Wash Machine",
        carwash_product4_model: "Model: TR300",
        carwash_product4_specs: "Specifications & Features:",
        carwash_product4_spec1: "Ideal for public buses and trucks",
        carwash_product4_spec2: "Washes 15-20 vehicles per hour",
        carwash_product4_spec3: "Designed to last long",
        carwash_product4_spec4: "Handles large sizes",
        carwash_product4_spec5: "Easy maintenance and available spare parts",
        carwash_cta_title: "Ready to Start Your Project?",
        carwash_cta_desc: "Contact us now for a free consultation and competitive quote",
        carwash_cta_button: "Contact Us Now",
        
        // Construction Page
        construction_page_title: "Construction Services",
        construction_breadcrumb: "Construction Services",
        construction_intro_title: "Extensive Experience in Construction Projects",
        construction_intro_desc: "At Mesam Contracting, we specialize in executing construction projects from A to Z with the highest standards of quality and mastery. We have extensive experience in building residential, commercial and industrial buildings, in addition to executing comprehensive infrastructure projects. Our team of qualified engineers and technicians uses the latest technologies and equipment to ensure project delivery on time and with quality that exceeds expectations.",
        construction_feature1_title: "Extensive Experience",
        construction_feature1_desc: "More than 15 years of experience in executing diverse construction projects with the highest standards of quality and professionalism",
        construction_feature2_title: "Professional Team",
        construction_feature2_desc: "Qualified and certified engineers and technicians with the experience and competence to execute all types of projects",
        construction_feature3_title: "Modern Equipment",
        construction_feature3_desc: "We use the latest equipment and technologies in construction to ensure accuracy and efficiency in execution",
        construction_feature4_title: "Commitment to Deadlines",
        construction_feature4_desc: "We are committed to delivering projects on schedule without delay while maintaining the highest quality standards",
        construction_feature5_title: "Quality Assurance",
        construction_feature5_desc: "We apply strict quality control systems at all stages of execution to ensure excellence in every project",
        construction_feature6_title: "Competitive Prices",
        construction_feature6_desc: "We offer the best prices in the market while maintaining the highest levels of quality and service",
        construction_services_title: "Our Specialized Construction Services",
        construction_residential_title: "Residential Buildings",
        construction_residential_item1: "Building private villas and palaces",
        construction_residential_item2: "Constructing residential buildings",
        construction_residential_item3: "Executing residential complexes",
        construction_residential_item4: "Luxury interior finishes",
        construction_commercial_title: "Commercial Buildings",
        construction_commercial_item1: "Building shopping centers",
        construction_commercial_item2: "Constructing administrative offices",
        construction_commercial_item3: "Executing showrooms",
        construction_commercial_item4: "Building commercial shops",
        construction_industrial_title: "Industrial Projects",
        construction_industrial_item1: "Building large warehouses",
        construction_industrial_item2: "Constructing factories",
        construction_industrial_item3: "Executing workshops",
        construction_industrial_item4: "Building specialized storage facilities",
        construction_infrastructure_title: "Infrastructure",
        construction_infrastructure_item1: "Constructing road networks",
        construction_infrastructure_item2: "Executing water networks",
        construction_infrastructure_item3: "Building electrical networks",
        construction_infrastructure_item4: "Installing sewage systems",
        construction_cta_title: "Ready to Start Your Project?",
        construction_cta_desc: "Contact us now for a free consultation and competitive quote",
        construction_cta_button: "Contact Us Now",
        
        // Maintenance Page
        maintenance_page_title: "Maintenance Services",
        maintenance_breadcrumb: "Maintenance Services",
        maintenance_intro_title: "Comprehensive Maintenance for All Facilities",
        maintenance_intro_desc: "At Mesam Contracting, we provide comprehensive maintenance services for buildings and facilities of all types. Our team of qualified and certified technicians is ready to provide preventive and corrective maintenance services around the clock. We use the latest tools and technologies to ensure the highest levels of performance and efficiency, with original spare parts and flexible maintenance contracts that suit your needs.",
        maintenance_feature1_title: "Preventive Maintenance",
        maintenance_feature1_desc: "Regular preventive maintenance programs to avoid breakdowns and extend equipment and system life",
        maintenance_feature2_title: "Fast Response",
        maintenance_feature2_desc: "Team ready for quick response to any emergency 24/7",
        maintenance_feature3_title: "Qualified Technicians",
        maintenance_feature3_desc: "Certified and trained technicians at the highest level in all maintenance specialties",
        maintenance_feature4_title: "Original Spare Parts",
        maintenance_feature4_desc: "We use original and certified spare parts to ensure best performance and longest equipment life",
        maintenance_feature5_title: "Flexible Contracts",
        maintenance_feature5_desc: "Comprehensive maintenance contracts with flexible options to suit all needs and budgets",
        maintenance_feature6_title: "24/7 Support",
        maintenance_feature6_desc: "Continuous technical support around the clock to ensure business continuity without interruption",
        maintenance_services_title: "Specialized Maintenance Services",
        maintenance_electrical_title: "Electrical Maintenance",
        maintenance_hvac_title: "HVAC Maintenance",
        maintenance_plumbing_title: "Plumbing Maintenance",
        maintenance_general_title: "General Maintenance",
        maintenance_cta_title: "Ready to Start Your Project?",
        maintenance_cta_desc: "Contact us now for a free consultation and competitive quote",
        maintenance_cta_button: "Contact Us Now",
        
        // Cleaning Page
        cleaning_page_title: "Cleaning Services",
        cleaning_breadcrumb: "Cleaning Services",
        cleaning_intro_title: "Professional and Integrated Cleaning Solutions",
        cleaning_intro_desc: "At Mesam Contracting, we provide professional and integrated cleaning services for all types of facilities. Our trained team, equipped with the latest equipment and eco-friendly materials, ensures a clean and healthy environment. We offer customized cleaning solutions that suit your needs, whether daily cleaning, deep cleaning, or specialized services. We adhere to the highest quality and safety standards in all our services.",
        cleaning_feature1_title: "Trained Team",
        cleaning_feature1_desc: "Cleaning workers trained and qualified at the highest level in all types of cleaning services",
        cleaning_feature2_title: "Eco-Friendly Materials",
        cleaning_feature2_desc: "We use safe and eco-friendly cleaning materials that do not harm health or the environment",
        cleaning_feature3_title: "Modern Equipment",
        cleaning_feature3_desc: "Latest cleaning equipment and devices to ensure the best results in the least time and effort",
        cleaning_feature4_title: "High Quality",
        cleaning_feature4_desc: "We adhere to the highest quality standards in all our services to ensure your complete satisfaction",
        cleaning_feature5_title: "Affordable Prices",
        cleaning_feature5_desc: "Competitive prices and special offers to suit all budgets without compromising quality",
        cleaning_feature6_title: "Flexible Schedule",
        cleaning_feature6_desc: "Flexible work schedules to suit your needs with the possibility of working outside business hours",
        cleaning_services_title: "Our Specialized Cleaning Services",
        cleaning_daily_title: "Daily Cleaning",
        cleaning_daily_item1: "Office and corridor cleaning",
        cleaning_daily_item2: "Restroom cleaning",
        cleaning_daily_item3: "Emptying trash bins",
        cleaning_daily_item4: "Floor wiping and polishing",
        cleaning_deep_title: "Deep Cleaning",
        cleaning_deep_item1: "Carpet and rug cleaning",
        cleaning_deep_item2: "Furniture and upholstery cleaning",
        cleaning_deep_item3: "Curtain washing and cleaning",
        cleaning_deep_item4: "Floor polishing and cleaning",
        cleaning_facade_title: "Facade Cleaning",
        cleaning_facade_item1: "Exterior glass cleaning",
        cleaning_facade_item2: "Stone facade cleaning",
        cleaning_facade_item3: "Sign and advertisement cleaning",
        cleaning_facade_item4: "Stubborn dirt removal",
        cleaning_special_title: "Special Services",
        cleaning_special_item1: "Post-construction cleaning",
        cleaning_special_item2: "Event and occasion cleaning",
        cleaning_special_item3: "Comprehensive sterilization and infection control",
        cleaning_special_item4: "Odor removal",
        cleaning_cta_title: "Ready to Start Your Project?",
        cleaning_cta_desc: "Contact us now for a free consultation and competitive quote",
        cleaning_cta_button: "Contact Us Now",
        
        // Insurance Page
        insurance_page_title: "Insurance Brokerage",
        insurance_breadcrumb: "Insurance Brokerage",
        insurance_intro_title: "Certified and Trusted Insurance Broker",
        insurance_intro_desc: "As a certified insurance broker, we at Mesam Contracting help you choose the best insurance solutions that suit your needs. We work with the best insurance companies in the Kingdom to provide you with comprehensive coverage and competitive prices. Our team of specialized insurance experts provides you with free consultations and helps you choose the right policy, with continuous follow-up to ensure you get the best service.",
        insurance_feature1_title: "Certified Broker",
        insurance_feature1_desc: "Certified insurance broker by the Saudi Insurance Authority with a proven track record of success",
        insurance_feature2_title: "Comprehensive Coverage",
        insurance_feature2_desc: "We provide all types of insurance with comprehensive coverage that protects you from all potential risks",
        insurance_feature3_title: "Competitive Prices",
        insurance_feature3_desc: "We negotiate with insurance companies to get the best prices and offers for our clients",
        insurance_feature4_title: "Free Consultations",
        insurance_feature4_desc: "We provide free insurance consultations to help you choose the optimal solution",
        insurance_feature5_title: "Fast Processing",
        insurance_feature5_desc: "Quick and simplified procedures for issuing policies and processing claims",
        insurance_feature6_title: "Continuous Support",
        insurance_feature6_desc: "Continuous support team to help you with any inquiry or insurance claim",
        insurance_services_title: "Specialized Insurance Services",
        insurance_project_title: "Project Insurance",
        insurance_project_item1: "Contracting and construction insurance",
        insurance_project_item2: "Equipment and machinery insurance",
        insurance_project_item3: "Civil liability insurance",
        insurance_project_item4: "Professional errors insurance",
        insurance_medical_title: "Medical Insurance",
        insurance_medical_item1: "Group insurance for employees",
        insurance_medical_item2: "Comprehensive family medical insurance",
        insurance_medical_item3: "Premium medical coverage",
        insurance_medical_item4: "Wide network of hospitals",
        insurance_property_title: "Property Insurance",
        insurance_property_item1: "Building and facility insurance",
        insurance_property_item2: "Contents and furniture insurance",
        insurance_property_item3: "Fire and disaster insurance",
        insurance_property_item4: "Theft and vandalism insurance",
        insurance_other_title: "Other Insurance",
        insurance_other_item1: "Comprehensive vehicle insurance",
        insurance_other_item2: "Personal accident insurance",
        insurance_other_item3: "Travel and trip insurance",
        insurance_other_item4: "Cargo and goods insurance",
        insurance_cta_title: "Ready to Start Your Project?",
        insurance_cta_desc: "Contact us now for a free consultation and competitive quote",
        insurance_cta_button: "Contact Us Now"
    }
};

// Language Switcher
let currentLang = 'ar';

function switchLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    
    // Update HTML attributes
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
    
    // Save preference
    localStorage.setItem('preferredLanguage', lang);
}

// Toggle Language Dropdown
function toggleLangDropdown() {
    const switcher = document.querySelector('.lang-switcher');
    switcher.classList.toggle('active');
}

// Select Language from Dropdown
function selectLanguage(lang, langName) {
    // Update current language text
    document.getElementById('current-lang-text').textContent = langName;
    
    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        option.querySelector('i').style.opacity = '0';
    });
    
    const selectedOption = document.querySelector(`[data-lang="${lang}"]`);
    selectedOption.classList.add('active');
    selectedOption.querySelector('i').style.opacity = '1';
    
    // Switch language
    switchLanguage(lang);
    
    // Close dropdown
    document.querySelector('.lang-switcher').classList.remove('active');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const switcher = document.querySelector('.lang-switcher');
    if (switcher && !switcher.contains(e.target)) {
        switcher.classList.remove('active');
    }
});

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    const langName = savedLang === 'ar' ? 'العربية' : 'English';
    
    // Update UI
    document.getElementById('current-lang-text').textContent = langName;
    
    // Update active state
    document.querySelectorAll('.lang-option').forEach(option => {
        if (option.getAttribute('data-lang') === savedLang) {
            option.classList.add('active');
            option.querySelector('i').style.opacity = '1';
        } else {
            option.classList.remove('active');
            option.querySelector('i').style.opacity = '0';
        }
    });
    
    switchLanguage(savedLang);
});

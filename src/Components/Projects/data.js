// const images = import.meta.glob('../../assets/images/**/*.{png,jpg,jpeg,svg}');

// async function getImage(path) {
//     const fullPath = `../../assets/images/${path}`;
//     if (images[fullPath]) {
//         const module = await images[fullPath]();
//         return module.default;  // Resolve the default export from each module
//     } else {
//         console.error(`Image ${path} not found`);
//         return null;  // Return null or a placeholder if the image is not found
//     }
// }

let engServ=[
    {
        icon:'fa-solid fa-house-chimney-window',
        title:'المشاريع السكنية',
        data:'تصميم فلل ومجمعات سكنية مختلفة تشمل البنية التحتية والترفيهية .',
    },
    {
        icon:'fa-solid fa-industry',
        title:'المشاريع الصناعية',
        data:'تصميم مصنع بتقنيات متعددة بالمدن الصناعية .',
    },
    {
        icon:'fa-solid fa-dumpster',
        title:'المشاريع التجارية والرياضية',
        data:'تصميم مجمع تجاري متعدد النشاطات (يشمل مطاعم، كافيهات، مول تجاري، صالات رياضية، فندق، وخدمات التوصيل السريع)، مواقف للسيارات، وما يلزم من بنية تحتية .',
    },
    {
        icon:'fa-solid fa-building-flag',
        title:'المشاريع الحكومية',
        data:'تصميم مجمع إداري حكومي (prototype) لتغيير واجهات التحقق الذكي مع البصمة المعمارية للمنطقة التي يقع فيها المشروع.',
    },
]

let proServ=[
    {
        icon:'fa-solid fa-laptop',
        title:'برمجة المواقع الإلكتروني',
        data:'لدينا فريق كامل Front-end و فريق Bach-end متخصص، يتم استخدام احدث اللغات و ال ( Frameworks ) لضمان الوصول لأفضل نتيجة وضمان جودة المستخدم.',
    },
    {
        icon:'fa-solid fa-mobile-screen-button',
        title:' برمجة تطبيقات الهاتف ',
        data:'برمجة تطبيقات الهاتف ، عن طريق اللغات ال Native التي تتيح عمل نسخة من ال Software لل ( Android and Ios ) .',
    },
    {
        icon:'fa-brands fa-figma',
        title:'تصميم تجربة المستخدم ( UI/UX )',
        data:'لدينا مصممين لتجربة المستخدم مبدعين وذو كفائة عالية لضمان تصميم موقع او تطبيق موبايل عصري ويلبي كافة متطلبات صاحب العمل',
    },
]

let mediaServ=[
    {
        icon:'fa-solid fa-video',
        title:'التصوير، الإنتاج و التنفيذ',
        data:'إنتاج وتنفيذ وتصوير فيديوهات للتعريف عن الشركات والعملاء الراغبين في التعريف بأنفسهم ومنتجاتهم.',
    },
    {
        icon:'fa-solid fa-scissors',
        title:' تصوير ومونتاج فيديوهات تعليمية',
        data:'إنتاج وتنفيذ كورسات تعليمية مختلفة (تقدم أونلاين)',
    },
    {
        icon:'fa-solid fa-photo-film',
        title:' خدمات ال Motion and Graphics',
        data:' تقديم خدمات الجرافكس والموشن جرافيك والمونتاج لصالح عملائنا في كافة الخدمات الإعلامية للعملاء الراغبين في الاستفادة من خبراتنا',
    },
]

export {engServ,proServ,mediaServ}
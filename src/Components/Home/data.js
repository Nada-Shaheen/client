import client1 from "../../assets/images/Clients/1.webp"
import client2 from "../../assets/images/Clients/10.webp"
import client3 from "../../assets/images/Clients/2.webp"
import client4 from "../../assets/images/Clients/3.webp"
import client5 from "../../assets/images/Clients/4.webp"
import client6 from "../../assets/images/Clients/5.webp"
import client7 from "../../assets/images/Clients/8.webp"
import client8 from "../../assets/images/Clients/9.webp"
import client9 from "../../assets/images/Clients/dar albenaa.webp"
import client10 from "../../assets/images/Clients/dar albenaa2.webp"
import client11 from "../../assets/images/Clients/eamar-eldelta.webp"
import client12 from "../../assets/images/Clients/modon.webp"
import client13 from "../../assets/images/Clients/وزارة الاسكان.webp"
import client14 from "../../assets/images/Clients/شركة-الكهرباء-.webp"
import client15 from "../../assets/images/Clients/tmg.webp"
// images for services
import eng from '../../assets/images/other/danist-soh-8Gg2Ne_uTcM-unsplash.webp'
import programming from '../../assets/images/other/1_haf1VOEU8Bohx6xf0Elpqw.webp'
import media from '../../assets/images/other/billy-freeman-VPPtAiPqjpE-unsplash.webp'
// pic on projects part
import work1 from "../../assets/images/work/villa.webp"
import work2 from "../../assets/images/work/station.webp"
import work3 from "../../assets/images/work/industrial.webp"
import work4 from '../../assets/images/work/04-الواجهه-الرئيسية-(الشمالية).webp'
import work5 from '../../assets/images/work/programming/Cover - portfolio.webp'
import work6 from '../../assets/images/work/programming/Cover-bloomify-website.webp'
// pic on first part
import one from '../../assets/images/other/cover.webp'
import two from '../../assets/images/other/procreator-ux-design-studio-VzJjPuk53sk-unsplash.webp'
import three from '../../assets/images/other/thisisengineering-raeng-hoivM01c-vg-unsplash.webp'
import four from '../../assets/images/other/sam-mcghee-KieCLNzKoBo-unsplash.webp'

let clients = [
    client14,client3,client11,client5,client6,client7,client8,client9,
    client4,client10,client12,client2,client1,client15,client13,
]

let services = [
    {
      icon: eng,
      path: '/serviceandprojects/engineering',
      title: " مجال الاستشارات الهندسية",
      data: "نتميز بتقديم دراسات وتصاميم شاملة لكافة أنوع المشاريع (الصناعية، التجارية، السكنية والإدارية) تغطي كافة مراحلها من تصميم ودراسات الجدوى وميزانية التكلفة وإشراف على التنفيذ والتدقيق."
    },
    {
      icon: programming,
      path:'/serviceandprojects/programming',
      title: " مجال البرمجيات",
      data: "نقدم خدمات برمجية كافة تساعدك في تقديم نفسك وخبراتك، نقدم برمجة المواقع الالكترونية و تطبيقات المحمول وخدمات نظم المعلومات التي لا تخلو منظومة منها، نقدم هذه الخردمات بأعلى كفائة وبتصميمات جذابة وعصرية"
    },
    {
      icon: media,
      path:'/serviceandprojects/advertising',
      title: " مجال الإنتاج الإعلامي",
      data: "فريقنا المحترف يساعد في تحويل أفكارك إلى واقع جذاب يحقق التعريف والانتشار السريع والواسع لمشروعك أو منتجك للوصول إلى الهدف المنشود. (ونحن دائماً وأبداً شركاء نجاح)."
    }
  ]

  let works =[
    {
      image:work1,
      title:'فيلا سكنية ',
      details:'فيلا سكنية على الطراز الحديث، تم عمل التصاميم الإنشائية، المعمارية، الكهربائية، الميكانيكية و كفائة الطاقة',
      service:'هندسي',
      route:'engineering'
    },
    {
      image:work2,
      title:'محطة محروقات القنفذة  ',
      details:'محطة وقود بمنطقة القنفذة بها العديد من الخدمات ',
      service:'هندسي',
      route:'engineering'
    },
    // {
    //   image:work3,
    //   title:' مصنع شركة صلب المتحدة للصناعة ',
    //   details:'تصميم مصنع للصلب كامل مع المبنى الإداري في المملكة العربية السعودية واستخراج وعمل كافة المخططات اللازمة',
    //   service:'هندسي',
    //   route:'engineering'
    // },
    {
      image:work4,
      title:'تصميم معماري لمبنى إداري يتناسب مع تراث المنطقة',
      details:'تصميم مصنع للصلب كامل مع المبنى الإداري في المملكة العربية السعودية واستخراج وعمل كافة المخططات اللازمة',
      service:'هندسي',
      route:'engineering'
    },
    {
      image:work5,
      title:'تصميم portfolios',
      service:'برمجي',
      route:'programming'
    },
    {
        image:work6,
        title:'Bloomify e-commerce website',
        service:'برمجي',
        route:'programming'
    },
    {
      image:work3,
      title:' مصنع شركة صلب المتحدة للصناعة ',
      details:'تصميم مصنع للصلب كامل مع المبنى الإداري في المملكة العربية السعودية واستخراج وعمل كافة المخططات اللازمة',
      service:'هندسي',
      route:'advertising'
    },
  ]

  let images=[
    one,three,two,four
  ]

export {images,works,services,clients}





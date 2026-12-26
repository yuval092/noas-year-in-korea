// Countries, the areas inside them, and the regions inside each area.
export const COUNTRIES={kr:{en:'Korea',local:'한국',he:'קוריאה',lang:'ko',cur:'₩'},jp:{en:'Japan',local:'日本',he:'יפן',lang:'ja',cur:'¥'},tw:{en:'Taiwan',local:'臺灣',he:'טאיוואן',lang:'zh-Hant',cur:'NT$'},cn:{en:'China',local:'中国',he:'סין',lang:'zh-Hans',cur:'¥'}};
export const AREAS=[
{id:'seoul',c:'kr',en:'Seoul and around',short:'Seoul',he:'סיאול והסביבה',shortHe:'סיאול',art:'city',ll:[37.52,127],r:['seoul-historic','seoul-east','seoul-west','seoul-south','around-seoul','incheon','dmz']},
{id:'east-korea',c:'kr',en:'The east coast and mountains',short:'East coast',he:'החוף המזרחי וההרים',shortHe:'החוף המזרחי',art:'sea',ll:[37.75,128.6],r:['east-coast','gangwon-inland']},
{id:'middle-korea',c:'kr',en:'The middle',short:'The middle',he:'מרכז קוריאה',shortHe:'המרכז',art:'lake',ll:[36.55,127.3],r:['chungcheong','north-chungcheong','taean-coast']},
{id:'southeast-korea',c:'kr',en:'The southeast',short:'Southeast',he:'דרום מזרח קוריאה',shortHe:'דרום מזרח',art:'palace',ll:[35.8,128.85],r:['busan','gyeongju','andong','daegu','ulsan','changwon-gimhae','tongyeong-geoje','pohang-yeongdeok']},
{id:'southwest-korea',c:'kr',en:'The southwest',short:'Southwest',he:'דרום מערב קוריאה',shortHe:'דרום מערב',art:'food',ll:[35.2,126.95],r:['jeonju','jeonbuk-coast','jirisan','southwest','south-coast']},
{id:'korean-islands',c:'kr',en:'Jeju and Ulleungdo',short:'Jeju',he:'ג׳ג׳ו ואולונגדו',shortHe:'ג׳ג׳ו',art:'mountain',ll:[33.45,126.55],r:['jeju','jeju-south','ulleungdo']},
{id:'north-japan',c:'jp',en:'Hokkaido and the north',short:'The north',he:'הוקאידו והצפון',shortHe:'הצפון',art:'mountain',ll:[41.6,141.3],r:['hokkaido','hokkaido-east','tohoku','niigata-sado']},
{id:'tokyo',c:'jp',en:'Tokyo and around',short:'Tokyo',he:'טוקיו והסביבה',shortHe:'טוקיו',art:'city',ll:[35.75,139.75],r:['tokyo-east','tokyo-west','tokyo-bay','kamakura-yokohama','nikko-kawagoe','fuji-hakone']},
{id:'middle-japan',c:'jp',en:'The Alps and the middle',short:'The Alps',he:'האלפים היפניים והמרכז',shortHe:'האלפים',art:'village',ll:[36.4,137.4],r:['japan-alps','kanazawa','nagoya-ise']},
{id:'kansai',c:'jp',en:'Kyoto, Osaka and around',short:'Kyoto',he:'קיוטו, אוסקה והסביבה',shortHe:'קיוטו',art:'palace',ll:[34.75,135.5],r:['kyoto','kyoto-north','kyoto-biwa','osaka','nara-koya','koya-kumano','kobe-himeji']},
{id:'west-japan',c:'jp',en:'The west and the southern islands',short:'The west',he:'המערב והאיים הדרומיים',shortHe:'המערב',art:'spring',ll:[33.5,131.9],r:['hiroshima-okayama','sanin','shikoku','kyushu-north','kyushu-south','okinawa','okinawa-islands']},
{id:'north-taiwan',c:'tw',en:'Taipei and the north',short:'Taipei',he:'טאיפיי והצפון',shortHe:'טאיפיי',art:'city',ll:[24.98,121.45],r:['taipei','taipei-north','jiufen-keelung','yingge-taoyuan','hsinchu-miaoli']},
{id:'middle-taiwan',c:'tw',en:'The middle',short:'The middle',he:'מרכז טאיוואן',shortHe:'המרכז',art:'mountain',ll:[23.95,120.7],r:['taichung','changhua-yunlin','nantou','chiayi-alishan']},
{id:'south-taiwan',c:'tw',en:'The south',short:'The south',he:'דרום טאיוואן',shortHe:'הדרום',art:'food',ll:[22.85,120.4],r:['tainan','kaohsiung','pingtung-kenting']},
{id:'east-taiwan',c:'tw',en:'The east coast and islands',short:'East coast',he:'מזרח טאיוואן והאיים',shortHe:'המזרח',art:'sea',ll:[23.7,121.45],r:['yilan','hualien','taitung','penghu','kinmen-matsu']},
{id:'north-china',c:'cn',en:'Beijing and the Great Wall',short:'Beijing',he:'בייג׳ינג והחומה הגדולה',shortHe:'בייג׳ינג',art:'wall',ll:[39.6,115.6],r:['beijing','great-wall','shanxi']},
{id:'old-china',c:'cn',en:'Old capitals and the Silk Road',short:'Silk Road',he:'בירות עתיקות ודרך המשי',shortHe:'דרך המשי',art:'palace',ll:[35.2,106.5],r:['xian','henan','gansu']},
{id:'shanghai-area',c:'cn',en:'Shanghai and the water towns',short:'Shanghai',he:'שנגחאי ועיירות המים',shortHe:'שנגחאי',art:'city',ll:[30.9,120.6],r:['shanghai','suzhou-water-towns','hangzhou']},
{id:'southeast-china',c:'cn',en:'The southeast coast',short:'Southeast',he:'החוף הדרום-מזרחי',shortHe:'דרום מזרח',art:'sea',ll:[25.4,116.4],r:['fujian','jiangxi','guangdong']},
{id:'middle-china',c:'cn',en:'Avatar mountains and the Yangtze',short:'The middle',he:'הרי אווטאר והיאנגצה',shortHe:'המרכז',art:'mountain',ll:[29.6,110.6],r:['zhangjiajie','chongqing','hubei','hunan']},
{id:'south-china',c:'cn',en:'Guilin and the mountain villages',short:'Guilin',he:'גווילין וכפרי ההרים',shortHe:'גווילין',art:'lake',ll:[25.2,108.6],r:['guilin','guiyang-huangguoshu','guizhou-east','guangxi-south']},
{id:'sichuan',c:'cn',en:'Sichuan',short:'Sichuan',he:'סצ׳ואן',shortHe:'סצ׳ואן',art:'food',ll:[30.8,102.9],r:['chengdu','jiuzhaigou','west-sichuan']},
{id:'yunnan',c:'cn',en:'Yunnan',short:'Yunnan',he:'יונאן',shortHe:'יונאן',art:'village',ll:[25.1,101.2],r:['dali-lijiang','shangri-la','kunming','xishuangbanna-tengchong']},
];
// the English name of each region as it appears in the site
export const NAMES={'seoul-historic':'Historic Seoul','seoul-east':'East and north Seoul','seoul-west':'West Seoul','seoul-south':'Gangnam and south Seoul','around-seoul':'Suwon and Gyeonggi',incheon:'Incheon and Ganghwa',dmz:'The DMZ','east-coast':'The east coast','gangwon-inland':'Inland Gangwon',chungcheong:'Baekje and Daejeon','north-chungcheong':'North Chungcheong','taean-coast':'Taean and the west coast',busan:'Busan',gyeongju:'Gyeongju',andong:'Andong and Yeongju',daegu:'Daegu and Haeinsa',ulsan:'Ulsan and Miryang','changwon-gimhae':'Changwon and Jinhae','tongyeong-geoje':'Tongyeong and Geoje','pohang-yeongdeok':'Pohang and Yeongdeok',jeonju:'Jeonju','jeonbuk-coast':'Gunsan and Buan',jirisan:'Jirisan villages',southwest:'Gwangju and Mokpo','south-coast':'Suncheon and Yeosu',jeju:'Jeju','jeju-south':'South Jeju',ulleungdo:'Ulleungdo'};

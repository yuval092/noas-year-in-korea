// Countries, the areas inside them, and the regions inside each area.
export const COUNTRIES={kr:{en:'Korea',local:'한국',he:'קוריאה',lang:'ko',cur:'₩'},jp:{en:'Japan',local:'日本',he:'יפן',lang:'ja',cur:'¥'},tw:{en:'Taiwan',local:'臺灣',he:'טאיוואן',lang:'zh-Hant',cur:'NT$'}};
export const AREAS=[
{id:'seoul',c:'kr',en:'Seoul and around',short:'Seoul',art:'city',ll:[37.52,127],r:['seoul-historic','seoul-east','seoul-west','seoul-south','around-seoul','incheon','dmz']},
{id:'east-korea',c:'kr',en:'The east coast and mountains',short:'East coast',art:'sea',ll:[37.75,128.6],r:['east-coast','gangwon-inland']},
{id:'middle-korea',c:'kr',en:'The middle',short:'The middle',art:'lake',ll:[36.55,127.3],r:['chungcheong','north-chungcheong','taean-coast']},
{id:'southeast-korea',c:'kr',en:'The southeast',short:'Southeast',art:'palace',ll:[35.8,128.85],r:['busan','gyeongju','andong','daegu','ulsan','changwon-gimhae','tongyeong-geoje','pohang-yeongdeok']},
{id:'southwest-korea',c:'kr',en:'The southwest',short:'Southwest',art:'food',ll:[35.2,126.95],r:['jeonju','jeonbuk-coast','jirisan','southwest','south-coast']},
{id:'korean-islands',c:'kr',en:'Jeju and Ulleungdo',short:'Jeju',art:'mountain',ll:[33.45,126.55],r:['jeju','jeju-south','ulleungdo']},
{id:'north-japan',c:'jp',en:'Hokkaido and the north',short:'The north',art:'mountain',ll:[41.6,141.3],r:['hokkaido','hokkaido-east','tohoku','niigata-sado']},
{id:'tokyo',c:'jp',en:'Tokyo and around',short:'Tokyo',art:'city',ll:[35.75,139.75],r:['tokyo-east','tokyo-west','tokyo-bay','kamakura-yokohama','nikko-kawagoe','fuji-hakone']},
{id:'middle-japan',c:'jp',en:'The Alps and the middle',short:'The Alps',art:'village',ll:[36.4,137.4],r:['japan-alps','kanazawa','nagoya-ise']},
{id:'kansai',c:'jp',en:'Kyoto, Osaka and around',short:'Kyoto',art:'palace',ll:[34.75,135.5],r:['kyoto','kyoto-north','kyoto-biwa','osaka','nara-koya','koya-kumano','kobe-himeji']},
{id:'west-japan',c:'jp',en:'The west and the southern islands',short:'The west',art:'spring',ll:[33.5,131.9],r:['hiroshima-okayama','sanin','shikoku','kyushu-north','kyushu-south','okinawa','okinawa-islands']},
{id:'north-taiwan',c:'tw',en:'Taipei and the north',short:'Taipei',art:'city',ll:[24.98,121.45],r:['taipei','taipei-north','jiufen-keelung','yingge-taoyuan','hsinchu-miaoli']},
{id:'middle-taiwan',c:'tw',en:'The middle',short:'The middle',art:'mountain',ll:[23.95,120.7],r:['taichung','changhua-yunlin','nantou','chiayi-alishan']},
{id:'south-taiwan',c:'tw',en:'The south',short:'The south',art:'food',ll:[22.85,120.4],r:['tainan','kaohsiung','pingtung-kenting']},
{id:'east-taiwan',c:'tw',en:'The east coast and islands',short:'East coast',art:'sea',ll:[23.7,121.45],r:['yilan','hualien','taitung','penghu','kinmen-matsu']}];
// the English name of each region as it appears in the site
export const NAMES={'seoul-historic':'Historic Seoul','seoul-east':'East and north Seoul','seoul-west':'West Seoul','seoul-south':'Gangnam and south Seoul','around-seoul':'Suwon and Gyeonggi',incheon:'Incheon and Ganghwa',dmz:'The DMZ','east-coast':'The east coast','gangwon-inland':'Inland Gangwon',chungcheong:'Baekje and Daejeon','north-chungcheong':'North Chungcheong','taean-coast':'Taean and the west coast',busan:'Busan',gyeongju:'Gyeongju',andong:'Andong and Yeongju',daegu:'Daegu and Haeinsa',ulsan:'Ulsan and Miryang','changwon-gimhae':'Changwon and Jinhae','tongyeong-geoje':'Tongyeong and Geoje','pohang-yeongdeok':'Pohang and Yeongdeok',jeonju:'Jeonju','jeonbuk-coast':'Gunsan and Buan',jirisan:'Jirisan villages',southwest:'Gwangju and Mokpo','south-coast':'Suncheon and Yeosu',jeju:'Jeju','jeju-south':'South Jeju',ulleungdo:'Ulleungdo'};

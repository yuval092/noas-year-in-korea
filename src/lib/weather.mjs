// climate entry: [mean daily high °C, humidity %, rain mm]. adj moves a month one step for a reason that is written next to it.
export function points([t,h,r]){let p=0;p+=t>=30?3:t>=28?2:t>=26?1:0;if(t>=26)p+=h>=75?2:h>=70?1:0;else if(t>=20)p+=h>=76?1:0;p+=r>=250?2:r>=170?1:0;p+=t<4?3:t<11?1:0;return p}
const S=['great','ok','maybe','no'];
export const level=(c,adj=0)=>{const p=points(c);const i=p===0?0:p<3?1:p<5?2:3;return S[Math.max(0,Math.min(3,i-adj))]};

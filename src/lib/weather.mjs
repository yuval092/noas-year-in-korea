// climate entry: [mean daily high °C, humidity %, rain mm]. adj moves a month one step for a reason that is written next to it.
export function points([t,h,r]){let p=0;p+=t>=30?3:t>=28?2:t>=26?1:0;if(t>=26)p+=h>=75?2:h>=70?1:0;else if(t>=20)p+=h>=76?1:0;p+=r>=250?2:r>=170?1:0;p+=t<4?3:t<11?1:0;return p}
// Vietnam is warm all year, so heat counts less there, and heavy rain and floods count more.
export function warm([t,h,r]){return(t>=36?3:t>=34?2:t>=32?1:0)+(t>=31&&h>=82?1:0)+(r>=450?5:r>=300?3:r>=180?2:r>=100?1:0)+(t<4?3:t<11?1:0)}
const S=['great','ok','maybe','no'];
export const level=(c,adj=0,country='kr')=>{const p=(country==='vn'?warm:points)(c);const i=p===0?0:p<3?1:p<5?2:3;return S[Math.max(0,Math.min(3,i-adj))]};

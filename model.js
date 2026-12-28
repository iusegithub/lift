const below=Object.freeze({[-1]:['B1','Basement one'],[-2]:['B2','Basement two'],[-3]:['P1','Parking one'],[-4]:['P2','Parking two']});
export function floorName(n){return n===0?'Ground floor':below[n]?.[1]||'Level '+n}
export function displayFloor(n){return n===0?'G':below[n]?.[0]||String(n)}
export function minFloor(max){return max===5?0:-4}
export function floorRows(min,max){const rows=[];for(let n=min;n<=max;n+=5)rows.unshift(Array.from({length:5},(_,i)=>n+i<=max?n+i:null));return rows.flat()}
export function floorGroups(max){const groups=[];if(max>10)groups.push({kind:'upper',title:'11–20',floors:floorRows(11,max)});groups.push({kind:'numbered',title:max===5?'1–5':'1–10',floors:floorRows(1,Math.min(max,10))});groups.push({kind:'ground',title:'Ground floor',floors:[0]});if(minFloor(max)<0)groups.push({kind:'below',title:'Below ground',floors:[-1,-2,-3,-4]});return groups}
export function addFloor(queue,selected,active,current,max=20){if(!Number.isInteger(selected)||selected<minFloor(max)||selected>max||selected===active||queue.includes(selected)||queue.length>=8||(active===null&&selected===current))return queue;return [...queue,selected]}
export function stepFloor(current,target){return current+Math.sign(target-current)}
export function travelDirection(current,target){return target>current?'up':target<current?'down':null}


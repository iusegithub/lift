export function floorName(n){return n===0?'Ground floor':'Level '+n}
export function displayFloor(n){return n===0?'G':String(n)}
export function floorRows(max){const rows=[];for(let n=0;n<=max;n+=4)rows.unshift([n,n+1,n+2,n+3].map(k=>k<=max?k:null));return rows.flat()}
export function addFloor(queue,selected,active,current,max=18){if(!Number.isInteger(selected)||selected<0||selected>max||selected===active||queue.includes(selected)||queue.length>=8||(active===null&&selected===current))return queue;return [...queue,selected]}
export function stepFloor(current,target){return current+Math.sign(target-current)}
export function travelDirection(current,target){return target>current?'up':target<current?'down':null}


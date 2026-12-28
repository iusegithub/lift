import test from 'node:test';import assert from 'node:assert/strict';
import {floorName,displayFloor,floorRows,addFloor,stepFloor,travelDirection} from './model.js';
test('floor labels',()=>{assert.equal(floorName(0),'Ground floor');assert.equal(floorName(2),'Level 2');assert.equal(displayFloor(0),'G');assert.equal(displayFloor(18),'18')});
test('all 19 floors exactly once in ascending rows from bottom',()=>{const rows=floorRows(18);assert.equal(rows.length,20);assert.deepEqual(rows.slice(0,4),[16,17,18,null]);assert.deepEqual(rows.slice(-4),[0,1,2,3]);assert.equal(new Set(rows.filter(n=>n!==null)).size,19)});
test('queue ignores duplicates, current floor and active destination, caps size',()=>{assert.deepEqual(addFloor([],2,null,0),[2]);assert.deepEqual(addFloor([2],2,null,0),[2]);assert.deepEqual(addFloor([],2,2,0),[]);assert.deepEqual(addFloor([],0,null,0),[]);assert.deepEqual(addFloor([],19,null,0),[]);assert.deepEqual(addFloor([1,2,3,4,5,6,7,8],9,null,0),[1,2,3,4,5,6,7,8])});
test('move exactly one floor toward destination',()=>{assert.equal(stepFloor(0,3),1);assert.equal(stepFloor(3,0),2);assert.equal(stepFloor(3,3),3);assert.equal(travelDirection(0,2),'up');assert.equal(travelDirection(2,0),'down');assert.equal(travelDirection(2,2),null)});


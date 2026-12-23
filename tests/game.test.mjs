
import assert from 'node:assert';
import {createGame,move,step,summary,LANES} from '../game.js';
let s=createGame(7); assert.equal(s.lane,2);
move(s,-9); assert.equal(s.lane,0); move(s,9); assert.equal(s.lane,LANES-1);
s=createGame(42); s.lives=99; for(let i=0;i<600;i++) step(s);
assert.ok(s.items.length>=0); assert.ok(s.tick===600);
s=createGame(1); s.items=[{lane:2,row:9.5,kind:'orb'}]; s.speed=1; step(s);
assert.ok(s.score>0,'orb catch scores');
s=createGame(1); s.items=[{lane:2,row:9.5,kind:'block'}]; step(s);
assert.equal(s.lives,2,'block costs a life');
s=createGame(3); s.tick=3599; step(s); assert.equal(s.over,true,'60s round ends');
const a=createGame(99),b=createGame(99); a.lives=b.lives=99; for(let i=0;i<300;i++){step(a);step(b)}
assert.deepEqual(summary(a),summary(b),'deterministic for same seed');
console.log('7/7 tests passed');

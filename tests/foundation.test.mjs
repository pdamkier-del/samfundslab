import test from 'node:test';
import assert from 'node:assert/strict';
import {random} from '../src/rng.mjs';
import {gini,frontArea} from '../src/metrics.mjs';
test('keyed deterministic streams',()=>{assert.equal(random(1,'population',2),random(1,'population',2));assert.notEqual(random(1,'population',2),random(1,'world',2));});
test('Gini anchors and undefined cases',()=>{assert.equal(gini([1,1,1]),0);assert.ok(Math.abs(gini([0,0,3])-2/3)<1e-12);assert.equal(gini([0,0]),null);assert.equal(gini([-1,2]),null);});
test('front area',()=>assert.ok(Math.abs(frontArea(Array(18).fill(2))-4*Math.PI)<1e-12));

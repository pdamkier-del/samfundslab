import test from 'node:test';
import assert from 'node:assert/strict';
import {run} from '../src/engine.mjs';
import {validate} from '../src/config.mjs';
import {population} from '../src/population.mjs';
import {economy} from '../src/economy.mjs';
test('paired economy, labels, ledgers and tax',()=>{for(let seed=0;seed<20;seed++){let a=run({seed,populationSize:100,years:30,tax:.1,label:'a'}),b=run({seed,populationSize:100,years:30,tax:.1,label:'b'}),d=run({seed,populationSize:100,years:30,tax:.4});assert.deepEqual(a.timeseries,b.timeseries);assert.ok(d.timeseries[0].incomeGiniAfter<=a.timeseries[0].incomeGiniAfter);for(const x of a.timeseries)for(const k of ['incomeError','transferError','resourceError','capitalError'])assert.ok(Math.abs(x[k])<1e-8);}});
test('agent time and invalid config',()=>{const c=validate({populationSize:10,researchTime:.2});const x=economy(population(c),c);for(const t of x.time)assert.ok(Math.abs(t.work+t.research+t.leisure-1)<1e-12);assert.throws(()=>validate({investment:.9,researchShare:.2}));assert.throws(()=>validate({tax:NaN}));});
test('500 year smoke',()=>{const a=run({populationSize:1000,years:500});assert.equal(a.timeseries.length,500);assert.ok(a.timeseries.every(x=>Number.isFinite(x.output)));});
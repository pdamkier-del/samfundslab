import {validate} from './config.mjs';
import {population} from './population.mjs';
import {economy} from './economy.mjs';
export function run(config){const c=validate(config);let agents=population(c);const timeseries=[];for(let year=1;year<=c.years;year++){const next=economy(agents,c);agents=next.agents;const prev=timeseries.at(-1)?.output;timeseries.push({year,...next.metrics,growth:prev>0?next.metrics.output/prev-1:null});}return {schemaVersion:1,modelVersion:"0.1.1",config:c,timeseries};}

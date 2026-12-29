import{KUMI_NO,moto}from"./kazu.js";export const kumiMatsu=(M,L)=>Promise.all([...new Set([].concat(L).map(n=>KUMI_NO[moto(n)]).filter(Boolean))].map(k=>M.kumiYomu(k)));

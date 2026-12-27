const assert=require('node:assert/strict');const E=require('./engine.js');let passed=0;function check(name,value){assert.ok(value,name);passed++;console.log('PASS',name)}
for(const c of E.cases){check(c.id+' example',E.diagnose(c.problem,c.reasoning).kind==='match');check(c.id+' alternate subject',E.diagnose(c.problem,c.reasoning,c.id).kind==='match');check(c.id+' insufficient',E.diagnose(c.problem,'I do not know',c.id).kind==='uncertain');check(c.id+' wrong teach',!E.teachCheck(c,(c.correct+1)%3,'Reasoning is incomplete').pass)}
for(const [name,p,r,k] of [['correct calculus arbitrary','Differentiate (7x+2)^2','14(7x+2)','uncertain'],['new calculus missing factor','Differentiate (7x+2)^2','2(7x+2)','match'],['correct algebra','Expand (a+b)^2','a^2+2ab+b^2','uncertain'],['unknown','What is a metaphor?','I am not sure','uncertain'],['correct physics','Compare forces','Equal and opposite forces, different masses.','uncertain'],['invalid empty','','','invalid'],['custom recursion','Write factorial recursively','def fact(n): return n*fact(n-1)','match']])check(name,E.diagnose(p,r).kind===k);
check('empty metric',E.aggregate([]).rate===null);check('retry not first-attempt',E.aggregate([{completed:true,before:5,after:2,transferAttempts:2,firstTransferCorrect:false}]).rate===0);check('difficulty',E.aggregate([{completed:true,before:5,after:2,transferAttempts:1,firstTransferCorrect:true}]).meanLoadChange===3);check('valid teach',E.teachCheck(E.cases[0],0,'Both cross products are missing because we multiply every pair.').pass);for(const [name,p,r,k] of [
['correct algebra reordered cross products','Expand (a+b)^2','a^2+b^2+ab+ab','uncertain'],
['unrelated sum of squares','Calculate a^2+b^2','a^2+b^2','uncertain'],
['numeric binomial omission','Expand (x+3)^2','x^2+9','match'],
['correct numeric binomial','Expand (x+3)^2','x^2+9+6x','uncertain'],
['wrong exponent is not missing inner factor','Differentiate (3x+2)^2','2(3x+2)^2','uncertain'],
['negative inner slope omission','Differentiate (-3x+2)^2','2(-3x+2)','match'],
['correct negative derivative','Differentiate (-3x+2)^2','-6(-3x+2)','uncertain'],
['valid ternary recursion','Write recursive factorial','def fact(n): return 1 if n==0 else n*fact(n-1)','uncertain'],
['valid truthiness base case','Write recursive factorial','def fact(n):\n  if not n: return 1\n  return n*fact(n-1)','uncertain'],
['explicit recursive stop explanation','Explain recursion','Without a base case recursion will not terminate','uncertain'],
['custom recursive name','Write recursive factorial','def factorial2(n): return n*factorial2(n-1)','match'],
['denied force misconception','Compare truck and car forces','A truck does not exert a larger force because it is heavier','uncertain'],
['wrong physics force claim','Compare truck and car forces','The heavier truck exerts a greater force','match']])check(name,E.diagnose(p,r).kind===k);
check('negative teach claim rejected',!E.teachCheck(E.cases[2],1,'The forces are not equal and the masses lead to different acceleration.').pass);
check('negative recursion claim rejected',!E.teachCheck(E.cases[3],2,'No base case is needed because the recursive call stops automatically at zero.').pass);
console.log(passed+' checks passed');

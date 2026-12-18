import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {resolveExportFile} from '../scripts/preview-export.mjs';

test('clean export URLs resolve to HTML even when an RSC directory has the same name',()=>{
 const root=mkdtempSync(join(tmpdir(),'serenemind-export-'));
 try{
  mkdirSync(join(root,'articles','period-pain'),{recursive:true});
  writeFileSync(join(root,'articles','period-pain.html'),'<h1>Period pain</h1>');
  writeFileSync(join(root,'articles','period-pain.txt'),'RSC payload');
  writeFileSync(join(root,'index.html'),'Home');
  assert.equal(resolveExportFile(root,'/articles/period-pain'),join(root,'articles','period-pain.html'));
  assert.equal(resolveExportFile(root,'/articles/period-pain.html'),join(root,'articles','period-pain.html'));
  assert.equal(resolveExportFile(root,'/articles/period-pain.txt'),join(root,'articles','period-pain.txt'));
  assert.equal(resolveExportFile(root,'/'),join(root,'index.html'));
  assert.equal(resolveExportFile(root,'/does-not-exist'),null);
  assert.equal(resolveExportFile(root,'/%2e%2e/private.txt'),null);
 }finally{rmSync(root,{recursive:true,force:true});}
});

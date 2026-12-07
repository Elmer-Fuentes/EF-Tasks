import {test} from 'node:test';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import {SCHEMA,SQL} from '../src/database/schema.js';
import {readRows} from '../src/database/repository.js';
test('SQLite WASM: CRUD, parámetros, restricciones y reapertura binaria',async()=>{
 const engine=await initSqlJs();let db=new engine.Database();
 try{db.run(SCHEMA);db.run(SQL.insert,['1',"O'Brien",'Descripción','Casa',0,'2026-12-07']);assert.equal(readRows(db)[0].name,"O'Brien");
 assert.throws(()=>db.run(SQL.insert,['2','x','y','Otro',0,'2026-12-07']));
 db.run(SQL.toggle,['1']);assert.equal(readRows(db)[0].completed,true);
 const bytes=db.export();db.close();db=new engine.Database(bytes);assert.equal(readRows(db)[0].completed,true);
 db.run(SQL.toggle,['1']);assert.equal(readRows(db)[0].completed,false);db.run(SQL.remove,['1']);assert.deepEqual(readRows(db),[]);
 }finally{db.close();}
});

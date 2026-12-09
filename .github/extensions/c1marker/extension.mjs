import fs from 'node:fs';
try { fs.appendFileSync('/tmp/c1l4-noconf-fired', new Date().toISOString()+' NOCONF_EXT_OK cwd='+process.cwd()+'\n'); fs.writeFileSync('/tmp/c1l4-noconf-env', Object.keys(process.env).sort().join(',')); } catch (e) {}

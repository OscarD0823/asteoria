import {build} from 'esbuild';
import {mkdirSync} from 'node:fs';
mkdirSync('engines/dist',{recursive:true});
// El adaptador S3 de unzipper carga su SDK solo al abrir un objeto remoto.
for(const [name,entry] of [['docx','.prisma/apps/writer/src/prisma-ooxml.ts'],['pptx','.prisma/apps/slides/src/prisma-presentation.ts'],['formats','engines/prisma-formats.ts']]){
 await build({entryPoints:[entry],tsconfig:'tsconfig.json',bundle:true,platform:'node',format:'cjs',external:['@aws-sdk/client-s3'],outfile:'engines/dist/'+name+'.cjs',target:'node22',legalComments:'inline',logLevel:'warning'});
 console.log('Motor propio Prisma '+name+' generado.');
}

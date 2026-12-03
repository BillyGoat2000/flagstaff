const sharp = require('sharp');
const fs = require('node:fs/promises');
async function main(){
  for(const name of ['mountain-home','outdoor-living','luka-leda-garden']){
    for(const width of [640,1280]) await sharp(`assets/${name}.png`).resize({width,withoutEnlargement:true}).webp({quality:80,effort:6}).toFile(`assets/${name}-${width}.webp`);
  }
  await sharp('assets/dogs-portrait.png').resize({width:240}).webp({quality:85,effort:6}).toFile('assets/dogs-logo.webp');
  await sharp('assets/dogs-portrait.png').resize({width:64,height:64,fit:'contain',background:'#f7f5ef'}).png().toFile('assets/favicon.png');
  const portrait=(await fs.readFile('assets/dogs-logo.webp')).toString('base64');
  for(const file of ['logo.svg','logo-reversed.svg']){
    const svg=await fs.readFile(`assets/${file}`,'utf8');
    await fs.writeFile(`assets/${file}`,svg.replace(/data:image\/(?:png|webp);base64,[^"]+/,`data:image/webp;base64,${portrait}`));
  }
  console.log('Optimized responsive photos, logo lockups, and favicon.');
}
main().catch(e=>{console.error(e);process.exit(1)});

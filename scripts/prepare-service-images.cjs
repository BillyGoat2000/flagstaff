const sharp=require('sharp');
const fs=require('node:fs');
async function main(){
 const manifest=JSON.parse(fs.readFileSync('content/service-image-sources.json','utf8'));
 for(const item of manifest){
  for(const width of [640,1280]){
   const output=`assets/services/${item.slug}-${width}.webp`;
   if(!fs.existsSync(output))await sharp(item.source).resize({width,withoutEnlargement:true}).webp({quality:79,effort:6}).toFile(output);
  }
 }
 const tiles=await Promise.all(manifest.map(async(x,i)=>({input:await sharp(`assets/services/${x.slug}-640.webp`).resize(360,240,{fit:'cover'}).toBuffer(),left:(i%3)*360,top:Math.floor(i/3)*240})));
 await sharp({create:{width:1080,height:Math.ceil(tiles.length/3)*240,channels:3,background:'#f7f5ef'}}).composite(tiles).png().toFile('service-images-review.png');
 console.log(`Prepared ${manifest.length} service images. Review order: ${manifest.map(x=>x.slug).join(', ')}`);
}
main().catch(e=>{console.error(e);process.exit(1)});

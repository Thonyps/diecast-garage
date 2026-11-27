// Catálogo inicial de hechos de identificación; sin fotografías externas.
// Fuentes consultadas: ver enlace de cada edición. No es catálogo oficial de Mattel.
const FORZA_SOURCE='https://hotwheels.fandom.com/wiki/Forza_Series_(2023)';
const MAZDA_SOURCE='https://catalog.hwcollectorsnews.com/Castings/Details/6dad6f24-ca8a-4de5-be50-39bffb3a8a69';
const SKY_SOURCE='https://hotwheels.fandom.com/wiki/Nissan_Skyline_GT-R_(BNR34)';
const SEED_CATALOG=[
 ['HLK28','Porsche','911 GT3',2023,'Forza Motorsport','1/5','Amarillo',FORZA_SOURCE],
 ['HLK25','BMW','Z4 M Motorsport',2023,'Forza Motorsport','2/5','Azul',FORZA_SOURCE],
 ['HLK27','Jaguar',"'15 F-Type Project 7",2023,'Forza Motorsport','3/5','Verde',FORZA_SOURCE],
 ['HLK26','Bugatti',"'94 EB110 SS",2023,'Forza Motorsport','4/5','Azul',FORZA_SOURCE],
 ['HLK24','Alfa Romeo','8C Competizione',2023,'Forza Motorsport','5/5','Plateado',FORZA_SOURCE],
 ['HTC46','Mazda',"'95 RX-7",2024,'HW J-Imports','9/10','Blanco',MAZDA_SOURCE],
 ['HTD97','Mazda',"'95 RX-7",2024,'HW J-Imports','9/10','Azul oscuro',MAZDA_SOURCE],
 ['HNT02','Nissan','Skyline GT-R (BNR34)',2023,'Fast & Furious (Series 2)','2/10','Plateado',SKY_SOURCE],
 ['JBY31','Nissan','Skyline GT-R (BNR34)',2025,"Fast & Furious: Brian O'Conner",'3/5','Plateado','https://hotwheels.fandom.com/wiki/Fast_%26_Furious:_Brian_O%27Conner_Series_(2025)']
].map(([product_code,brand,model,release_year,series,collection_number,color,source])=>({id:'seed:'+product_code,product_code,brand,model,release_year,series,collection_number,color,source,referenceOnly:true}));

// Datos factuales: HW J-Imports 2024, fuente por edición. Color no documentado aquí.
const JIMPORTS24="https://hotwheels.fandom.com/wiki/HW_J-Imports_Mini_Collection_(2024)";
SEED_CATALOG.push(...[
["HTC40", "Nissan", "Skyline RS (KDR30)", "1/10"],
["HTD06", "Nissan", "Skyline RS (KDR30)", "1/10"],
["HTC41", "Honda", "Civic Si", "2/10"],
["HTD07", "Honda", "Civic Si", "2/10"],
["HTC42", "Mazda", "'15 MX-5 Miata", "3/10"],
["HTD22", "Mazda", "'15 MX-5 Miata", "3/10"],
["HTC43", "Honda", "'92 Civic EG", "4/10"],
["HTF50", "Honda", "'92 Civic EG", "4/10"],
["HTC44", "Nissan", "Skyline GT-R (BCNR33)", "5/10"],
["HTD96", "Nissan", "Skyline GT-R (BCNR33)", "5/10"],
["HTC47", "Mazda", "'91 MX-5 Miata", "6/10"],
["HTD80", "Mazda", "'91 MX-5 Miata", "6/10"],
["HRY71", "Mazda", "RX-3", "7/10"],
["HTD77", "Mazda", "RX-3", "7/10"],
["HTC45", "Mitsubishi", "Pajero Evolution", "8/10"],
["HTF38", "Mitsubishi", "Pajero Evolution", "8/10"],
["HTF69", "Mazda", "'95 RX-7", "9/10"],
["HRY77", "Toyota", "GR86 Cup", "10/10"]
].map(([product_code,brand,model,collection_number])=>({id:'seed:'+product_code,product_code,brand,model,release_year:2024,series:'HW J-Imports',collection_number,color:null,source:JIMPORTS24,referenceOnly:true})));

// v0.9.1: datos factuales de edición consultados en Hot Wheels Wiki (comunitaria).
function addSeedSeries(year,series,source,rows){for(const [product_code,brand,model,collection_number,color=null] of rows){if(SEED_CATALOG.some(r=>r.product_code===product_code))continue;SEED_CATALOG.push({id:'seed:'+product_code,product_code,brand,model,release_year:year,series,collection_number,color,source,referenceOnly:true});}}
addSeedSeries(2023,'HW J-Imports','https://hotwheels.fandom.com/wiki/HW_J-Imports_Mini_Collection_(2023)',[
 ['HKG23','Nissan','Patrol Custom','1/10'],['HKL46','Nissan','Patrol Custom','1/10'],['HKK61','Nissan','Patrol Custom','1/10'],
 ['HKJ10','Subaru','WRX STI','2/10'],['HKK62','Subaru','WRX STI','2/10'],['HKK63','Subaru','WRX STI','2/10'],
 ['HKJ11','Nissan','2023 Z','3/10'],['HKK64','Nissan','2023 Z','3/10'],['HKL39','Nissan','2023 Z','3/10'],
 ['HKJ12','Nissan','Maxima Drift Car','4/10'],['HKK65','Nissan','Maxima Drift Car','4/10'],['HKJ13','Nissan','Skyline GT-R (R32)','5/10'],
 ['HKJ15','Toyota','1986 Van','6/10'],['HKK66','Toyota','1986 Van','6/10'],['HKJ16','Honda',"'90 Civic EF",'7/10'],['HKL28','Honda',"'90 Civic EF",'7/10'],
 ['HKG40','Honda',"'73 Civic Custom",'8/10'],['HKK67','Honda',"'73 Civic Custom",'8/10'],['HKJ14','Mazda','1968 Cosmo Sport','9/10'],['HKL20','Mazda','1968 Cosmo Sport','9/10'],['HKJ17','Honda',"'88 CR-X",'10/10'],['HKK68','Honda',"'88 CR-X",'10/10']]);
addSeedSeries(2025,'HW J-Imports','https://hotwheels.fandom.com/wiki/HW_J-Imports_Mini_Collection_(2025)',[
 ['HYW79','Nissan','Skyline 2000GT-R LBWK','1/5'],['HYY30','Nissan','Skyline 2000GT-R LBWK','1/5'],['HYX54','Nissan','Skyline 2000GT-R LBWK','1/5'],['HYW98','Mazda','REPU','2/5'],['HYW99','Subaru','BRZ','3/5'],['HYY12','Subaru','BRZ','3/5'],['JBB55','Subaru','BRZ','3/5'],['HYW25','Hot Wheels','Hako Type D','4/5'],['HYX80','Hot Wheels','Hako Type D','4/5'],['JBC25','Honda',"'85 City Turbo II",'5/5']]);
addSeedSeries(2025,"Fast & Furious: Brian O'Conner",'https://hotwheels.fandom.com/wiki/Fast_%26_Furious:_Brian_O%27Conner_Series_(2025)',[
 ['JBY29','Mitsubishi','1995 Eclipse','1/5','Verde'],['JBY30','Toyota','Supra','2/5','Naranja'],['JBY32','Ford','1970 Escort RS1600','4/5','Azul'],['JBY33','Toyota','Supra','5/5','Blanco']]);

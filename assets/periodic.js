(function () {
  "use strict";

  var ELS = [{"z":1,"sym":"H","en":"Hydrogen","ar":"هيدروجين","mass":"1.008","mn":1,"mnk":"abundant","g":1,"p":1,"x":1,"y":1,"b":"s","cat":"c-nonmetal","ec":"1s^1","ecf":"1s^1","ph":"Gas","sh":[1]},{"z":2,"sym":"He","en":"Helium","ar":"هيليوم","mass":"4.002602","mn":4,"mnk":"abundant","g":18,"p":1,"x":18,"y":1,"b":"s","cat":"c-noble","ec":"1s^2","ecf":"1s^2","ph":"Gas","sh":[2]},{"z":3,"sym":"Li","en":"Lithium","ar":"ليثيوم","mass":"6.94","mn":7,"mnk":"abundant","g":1,"p":2,"x":1,"y":2,"b":"s","cat":"c-alkali","ec":"[He] 2s^1","ecf":"1s^2 2s^1","ph":"Solid","sh":[2,1]},{"z":4,"sym":"Be","en":"Beryllium","ar":"بيريليوم","mass":"9.012183","mn":9,"mnk":"abundant","g":2,"p":2,"x":2,"y":2,"b":"s","cat":"c-alkaline","ec":"[He] 2s^2","ecf":"1s^2 2s^2","ph":"Solid","sh":[2,2]},{"z":5,"sym":"B","en":"Boron","ar":"بورون","mass":"10.81","mn":11,"mnk":"abundant","g":13,"p":2,"x":13,"y":2,"b":"p","cat":"c-metalloid","ec":"[He] 2s^2 2p^1","ecf":"1s^2 2s^2 2p^1","ph":"Solid","sh":[2,3]},{"z":6,"sym":"C","en":"Carbon","ar":"كربون","mass":"12.011","mn":12,"mnk":"abundant","g":14,"p":2,"x":14,"y":2,"b":"p","cat":"c-nonmetal","ec":"[He] 2s^2 2p^2","ecf":"1s^2 2s^2 2p^2","ph":"Solid","sh":[2,4]},{"z":7,"sym":"N","en":"Nitrogen","ar":"نيتروجين","mass":"14.007","mn":14,"mnk":"abundant","g":15,"p":2,"x":15,"y":2,"b":"p","cat":"c-nonmetal","ec":"[He] 2s^2 2p^3","ecf":"1s^2 2s^2 2p^3","ph":"Gas","sh":[2,5]},{"z":8,"sym":"O","en":"Oxygen","ar":"أكسجين","mass":"15.999","mn":16,"mnk":"abundant","g":16,"p":2,"x":16,"y":2,"b":"p","cat":"c-nonmetal","ec":"[He] 2s^2 2p^4","ecf":"1s^2 2s^2 2p^4","ph":"Gas","sh":[2,6]},{"z":9,"sym":"F","en":"Fluorine","ar":"فلور","mass":"18.998403","mn":19,"mnk":"abundant","g":17,"p":2,"x":17,"y":2,"b":"p","cat":"c-nonmetal","ec":"[He] 2s^2 2p^5","ecf":"1s^2 2s^2 2p^5","ph":"Gas","sh":[2,7]},{"z":10,"sym":"Ne","en":"Neon","ar":"نيون","mass":"20.1797","mn":20,"mnk":"abundant","g":18,"p":2,"x":18,"y":2,"b":"p","cat":"c-noble","ec":"[He] 2s^2 2p^6","ecf":"1s^2 2s^2 2p^6","ph":"Gas","sh":[2,8]},{"z":11,"sym":"Na","en":"Sodium","ar":"صوديوم","mass":"22.989769","mn":23,"mnk":"abundant","g":1,"p":3,"x":1,"y":3,"b":"s","cat":"c-alkali","ec":"[Ne] 3s^1","ecf":"1s^2 2s^2 2p^6 3s^1","ph":"Solid","sh":[2,8,1]},{"z":12,"sym":"Mg","en":"Magnesium","ar":"مغنيسيوم","mass":"24.305","mn":24,"mnk":"abundant","g":2,"p":3,"x":2,"y":3,"b":"s","cat":"c-alkaline","ec":"[Ne] 3s^2","ecf":"1s^2 2s^2 2p^6 3s^2","ph":"Solid","sh":[2,8,2]},{"z":13,"sym":"Al","en":"Aluminium","ar":"ألومنيوم","mass":"26.981538","mn":27,"mnk":"abundant","g":13,"p":3,"x":13,"y":3,"b":"p","cat":"c-post","ec":"[Ne] 3s^2 3p^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^1","ph":"Solid","sh":[2,8,3]},{"z":14,"sym":"Si","en":"Silicon","ar":"سيليكون","mass":"28.085","mn":28,"mnk":"abundant","g":14,"p":3,"x":14,"y":3,"b":"p","cat":"c-metalloid","ec":"[Ne] 3s^2 3p^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^2","ph":"Solid","sh":[2,8,4]},{"z":15,"sym":"P","en":"Phosphorus","ar":"فوسفور","mass":"30.973762","mn":31,"mnk":"abundant","g":15,"p":3,"x":15,"y":3,"b":"p","cat":"c-nonmetal","ec":"[Ne] 3s^2 3p^3","ecf":"1s^2 2s^2 2p^6 3s^2 3p^3","ph":"Solid","sh":[2,8,5]},{"z":16,"sym":"S","en":"Sulfur","ar":"كبريت","mass":"32.06","mn":32,"mnk":"abundant","g":16,"p":3,"x":16,"y":3,"b":"p","cat":"c-nonmetal","ec":"[Ne] 3s^2 3p^4","ecf":"1s^2 2s^2 2p^6 3s^2 3p^4","ph":"Solid","sh":[2,8,6]},{"z":17,"sym":"Cl","en":"Chlorine","ar":"كلور","mass":"35.45","mn":35,"mnk":"abundant","g":17,"p":3,"x":17,"y":3,"b":"p","cat":"c-nonmetal","ec":"[Ne] 3s^2 3p^5","ecf":"1s^2 2s^2 2p^6 3s^2 3p^5","ph":"Gas","sh":[2,8,7]},{"z":18,"sym":"Ar","en":"Argon","ar":"أرجون","mass":"39.95","mn":40,"mnk":"abundant","g":18,"p":3,"x":18,"y":3,"b":"p","cat":"c-noble","ec":"[Ne] 3s^2 3p^6","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6","ph":"Gas","sh":[2,8,8]},{"z":19,"sym":"K","en":"Potassium","ar":"بوتاسيوم","mass":"39.0983","mn":39,"mnk":"abundant","g":1,"p":4,"x":1,"y":4,"b":"s","cat":"c-alkali","ec":"[Ar] 4s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^1","ph":"Solid","sh":[2,8,8,1]},{"z":20,"sym":"Ca","en":"Calcium","ar":"كالسيوم","mass":"40.078","mn":40,"mnk":"abundant","g":2,"p":4,"x":2,"y":4,"b":"s","cat":"c-alkaline","ec":"[Ar] 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2","ph":"Solid","sh":[2,8,8,2]},{"z":21,"sym":"Sc","en":"Scandium","ar":"سكانديوم","mass":"44.955907","mn":45,"mnk":"abundant","g":3,"p":4,"x":3,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^1 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^1","ph":"Solid","sh":[2,8,9,2]},{"z":22,"sym":"Ti","en":"Titanium","ar":"تيتانيوم","mass":"47.867","mn":48,"mnk":"abundant","g":4,"p":4,"x":4,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^2 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^2","ph":"Solid","sh":[2,8,10,2]},{"z":23,"sym":"V","en":"Vanadium","ar":"فاناديوم","mass":"50.9415","mn":51,"mnk":"abundant","g":5,"p":4,"x":5,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^3 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^3","ph":"Solid","sh":[2,8,11,2]},{"z":24,"sym":"Cr","en":"Chromium","ar":"كروم","mass":"51.9961","mn":52,"mnk":"abundant","g":6,"p":4,"x":6,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^5 4s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^1 3d^5","ph":"Solid","sh":[2,8,13,1]},{"z":25,"sym":"Mn","en":"Manganese","ar":"منجنيز","mass":"54.938043","mn":55,"mnk":"abundant","g":7,"p":4,"x":7,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^5 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^5","ph":"Solid","sh":[2,8,13,2]},{"z":26,"sym":"Fe","en":"Iron","ar":"حديد","mass":"55.845","mn":56,"mnk":"abundant","g":8,"p":4,"x":8,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^6 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6","ph":"Solid","sh":[2,8,14,2]},{"z":27,"sym":"Co","en":"Cobalt","ar":"كوبالت","mass":"58.933194","mn":59,"mnk":"abundant","g":9,"p":4,"x":9,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^7 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^7","ph":"Solid","sh":[2,8,15,2]},{"z":28,"sym":"Ni","en":"Nickel","ar":"نيكل","mass":"58.6934","mn":58,"mnk":"abundant","g":10,"p":4,"x":10,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^8 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^8","ph":"Solid","sh":[2,8,16,2]},{"z":29,"sym":"Cu","en":"Copper","ar":"نحاس","mass":"63.546","mn":63,"mnk":"abundant","g":11,"p":4,"x":11,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^10 4s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^1 3d^10","ph":"Solid","sh":[2,8,18,1]},{"z":30,"sym":"Zn","en":"Zinc","ar":"زنك","mass":"65.38","mn":64,"mnk":"abundant","g":12,"p":4,"x":12,"y":4,"b":"d","cat":"c-transition","ec":"[Ar] 3d^10 4s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10","ph":"Solid","sh":[2,8,18,2]},{"z":31,"sym":"Ga","en":"Gallium","ar":"جاليوم","mass":"69.723","mn":69,"mnk":"abundant","g":13,"p":4,"x":13,"y":4,"b":"p","cat":"c-post","ec":"[Ar] 3d^10 4s^2 4p^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^1","ph":"Solid","sh":[2,8,18,3]},{"z":32,"sym":"Ge","en":"Germanium","ar":"جيرمانيوم","mass":"72.63","mn":74,"mnk":"abundant","g":14,"p":4,"x":14,"y":4,"b":"p","cat":"c-metalloid","ec":"[Ar] 3d^10 4s^2 4p^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^2","ph":"Solid","sh":[2,8,18,4]},{"z":33,"sym":"As","en":"Arsenic","ar":"زرنيخ","mass":"74.921595","mn":75,"mnk":"abundant","g":15,"p":4,"x":15,"y":4,"b":"p","cat":"c-metalloid","ec":"[Ar] 3d^10 4s^2 4p^3","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^3","ph":"Solid","sh":[2,8,18,5]},{"z":34,"sym":"Se","en":"Selenium","ar":"سيلينيوم","mass":"78.971","mn":80,"mnk":"abundant","g":16,"p":4,"x":16,"y":4,"b":"p","cat":"c-nonmetal","ec":"[Ar] 3d^10 4s^2 4p^4","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^4","ph":"Solid","sh":[2,8,18,6]},{"z":35,"sym":"Br","en":"Bromine","ar":"بروم","mass":"79.904","mn":79,"mnk":"abundant","g":17,"p":4,"x":17,"y":4,"b":"p","cat":"c-nonmetal","ec":"[Ar] 3d^10 4s^2 4p^5","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^5","ph":"Liquid","sh":[2,8,18,7]},{"z":36,"sym":"Kr","en":"Krypton","ar":"كريبتون","mass":"83.798","mn":84,"mnk":"abundant","g":18,"p":4,"x":18,"y":4,"b":"p","cat":"c-noble","ec":"[Ar] 3d^10 4s^2 4p^6","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6","ph":"Gas","sh":[2,8,18,8]},{"z":37,"sym":"Rb","en":"Rubidium","ar":"روبيديوم","mass":"85.4678","mn":85,"mnk":"abundant","g":1,"p":5,"x":1,"y":5,"b":"s","cat":"c-alkali","ec":"[Kr] 5s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^1","ph":"Solid","sh":[2,8,18,8,1]},{"z":38,"sym":"Sr","en":"Strontium","ar":"سترونشيوم","mass":"87.62","mn":88,"mnk":"abundant","g":2,"p":5,"x":2,"y":5,"b":"s","cat":"c-alkaline","ec":"[Kr] 5s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2","ph":"Solid","sh":[2,8,18,8,2]},{"z":39,"sym":"Y","en":"Yttrium","ar":"إيتريوم","mass":"88.905838","mn":89,"mnk":"abundant","g":3,"p":5,"x":3,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^1 5s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^1","ph":"Solid","sh":[2,8,18,9,2]},{"z":40,"sym":"Zr","en":"Zirconium","ar":"زركونيوم","mass":"91.222","mn":90,"mnk":"abundant","g":4,"p":5,"x":4,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^2 5s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^2","ph":"Solid","sh":[2,8,18,10,2]},{"z":41,"sym":"Nb","en":"Niobium","ar":"نيوبيوم","mass":"92.90637","mn":93,"mnk":"abundant","g":5,"p":5,"x":5,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^4 5s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^1 4d^4","ph":"Solid","sh":[2,8,18,12,1]},{"z":42,"sym":"Mo","en":"Molybdenum","ar":"موليبدينوم","mass":"95.95","mn":98,"mnk":"abundant","g":6,"p":5,"x":6,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^5 5s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^1 4d^5","ph":"Solid","sh":[2,8,18,13,1]},{"z":43,"sym":"Tc","en":"Technetium","ar":"تكنيشيوم","mass":"98","mn":98,"mnk":"abundant","g":7,"p":5,"x":7,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^5 5s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^5","ph":"Solid","sh":[2,8,18,13,2]},{"z":44,"sym":"Ru","en":"Ruthenium","ar":"روثينيوم","mass":"101.07","mn":102,"mnk":"abundant","g":8,"p":5,"x":8,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^7 5s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^1 4d^7","ph":"Solid","sh":[2,8,18,15,1]},{"z":45,"sym":"Rh","en":"Rhodium","ar":"روديوم","mass":"102.90549","mn":103,"mnk":"abundant","g":9,"p":5,"x":9,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^8 5s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^1 4d^8","ph":"Solid","sh":[2,8,18,16,1]},{"z":46,"sym":"Pd","en":"Palladium","ar":"بلاديوم","mass":"106.42","mn":106,"mnk":"abundant","g":10,"p":5,"x":10,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^10","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 4d^10","ph":"Solid","sh":[2,8,18,18]},{"z":47,"sym":"Ag","en":"Silver","ar":"فضة","mass":"107.8682","mn":107,"mnk":"abundant","g":11,"p":5,"x":11,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^10 5s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^1 4d^10","ph":"Solid","sh":[2,8,18,18,1]},{"z":48,"sym":"Cd","en":"Cadmium","ar":"كادميوم","mass":"112.414","mn":114,"mnk":"abundant","g":12,"p":5,"x":12,"y":5,"b":"d","cat":"c-transition","ec":"[Kr] 4d^10 5s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10","ph":"Solid","sh":[2,8,18,18,2]},{"z":49,"sym":"In","en":"Indium","ar":"إنديوم","mass":"114.818","mn":115,"mnk":"abundant","g":13,"p":5,"x":13,"y":5,"b":"p","cat":"c-post","ec":"[Kr] 4d^10 5s^2 5p^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^1","ph":"Solid","sh":[2,8,18,18,3]},{"z":50,"sym":"Sn","en":"Tin","ar":"قصدير","mass":"118.71","mn":120,"mnk":"abundant","g":14,"p":5,"x":14,"y":5,"b":"p","cat":"c-post","ec":"[Kr] 4d^10 5s^2 5p^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^2","ph":"Solid","sh":[2,8,18,18,4]},{"z":51,"sym":"Sb","en":"Antimony","ar":"أنتيمون","mass":"121.76","mn":121,"mnk":"abundant","g":15,"p":5,"x":15,"y":5,"b":"p","cat":"c-metalloid","ec":"[Kr] 4d^10 5s^2 5p^3","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^3","ph":"Solid","sh":[2,8,18,18,5]},{"z":52,"sym":"Te","en":"Tellurium","ar":"تيلوريوم","mass":"127.6","mn":130,"mnk":"abundant","g":16,"p":5,"x":16,"y":5,"b":"p","cat":"c-metalloid","ec":"[Kr] 4d^10 5s^2 5p^4","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^4","ph":"Solid","sh":[2,8,18,18,6]},{"z":53,"sym":"I","en":"Iodine","ar":"يود","mass":"126.90447","mn":127,"mnk":"abundant","g":17,"p":5,"x":17,"y":5,"b":"p","cat":"c-nonmetal","ec":"[Kr] 4d^10 5s^2 5p^5","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^5","ph":"Solid","sh":[2,8,18,18,7]},{"z":54,"sym":"Xe","en":"Xenon","ar":"زينون","mass":"131.293","mn":132,"mnk":"abundant","g":18,"p":5,"x":18,"y":5,"b":"p","cat":"c-noble","ec":"[Kr] 4d^10 5s^2 5p^6","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6","ph":"Gas","sh":[2,8,18,18,8]},{"z":55,"sym":"Cs","en":"Cesium","ar":"سيزيوم","mass":"132.905452","mn":133,"mnk":"abundant","g":1,"p":6,"x":1,"y":6,"b":"s","cat":"c-alkali","ec":"[Xe] 6s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^1","ph":"Solid","sh":[2,8,18,18,8,1]},{"z":56,"sym":"Ba","en":"Barium","ar":"باريوم","mass":"137.327","mn":138,"mnk":"abundant","g":2,"p":6,"x":2,"y":6,"b":"s","cat":"c-alkaline","ec":"[Xe] 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2","ph":"Solid","sh":[2,8,18,18,8,2]},{"z":57,"sym":"La","en":"Lanthanum","ar":"لانثانوم","mass":"138.90547","mn":139,"mnk":"abundant","g":3,"p":6,"x":3,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 5d^1 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 5d^1","ph":"Solid","sh":[2,8,18,18,9,2]},{"z":58,"sym":"Ce","en":"Cerium","ar":"سيريوم","mass":"140.116","mn":140,"mnk":"abundant","g":3,"p":6,"x":4,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^1 5d^1 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 5d^1 4f^1","ph":"Solid","sh":[2,8,18,19,9,2]},{"z":59,"sym":"Pr","en":"Praseodymium","ar":"براسيوديميوم","mass":"140.90766","mn":141,"mnk":"abundant","g":3,"p":6,"x":5,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^3 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^3","ph":"Solid","sh":[2,8,18,21,8,2]},{"z":60,"sym":"Nd","en":"Neodymium","ar":"نيوديميوم","mass":"144.242","mn":142,"mnk":"abundant","g":3,"p":6,"x":6,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^4 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^4","ph":"Solid","sh":[2,8,18,22,8,2]},{"z":61,"sym":"Pm","en":"Promethium","ar":"بروميثيوم","mass":"145","mn":145,"mnk":"abundant","g":3,"p":6,"x":7,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^5 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^5","ph":"Solid","sh":[2,8,18,23,8,2]},{"z":62,"sym":"Sm","en":"Samarium","ar":"ساماريوم","mass":"150.36","mn":152,"mnk":"abundant","g":3,"p":6,"x":8,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^6 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^6","ph":"Solid","sh":[2,8,18,24,8,2]},{"z":63,"sym":"Eu","en":"Europium","ar":"يوروبيوم","mass":"151.964","mn":153,"mnk":"abundant","g":3,"p":6,"x":9,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^7 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^7","ph":"Solid","sh":[2,8,18,25,8,2]},{"z":64,"sym":"Gd","en":"Gadolinium","ar":"جادولينيوم","mass":"157.249","mn":158,"mnk":"abundant","g":3,"p":6,"x":10,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^7 5d^1 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^7 5d^1","ph":"Solid","sh":[2,8,18,25,9,2]},{"z":65,"sym":"Tb","en":"Terbium","ar":"تربيوم","mass":"158.925354","mn":159,"mnk":"abundant","g":3,"p":6,"x":11,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^9 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^9","ph":"Solid","sh":[2,8,18,27,8,2]},{"z":66,"sym":"Dy","en":"Dysprosium","ar":"ديسبروسيوم","mass":"162.5","mn":164,"mnk":"abundant","g":3,"p":6,"x":12,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^10 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^10","ph":"Solid","sh":[2,8,18,28,8,2]},{"z":67,"sym":"Ho","en":"Holmium","ar":"هولميوم","mass":"164.930329","mn":165,"mnk":"abundant","g":3,"p":6,"x":13,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^11 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^11","ph":"Solid","sh":[2,8,18,29,8,2]},{"z":68,"sym":"Er","en":"Erbium","ar":"إربيوم","mass":"167.259","mn":166,"mnk":"abundant","g":3,"p":6,"x":14,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^12 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^12","ph":"Solid","sh":[2,8,18,30,8,2]},{"z":69,"sym":"Tm","en":"Thulium","ar":"ثوليوم","mass":"168.934219","mn":169,"mnk":"abundant","g":3,"p":6,"x":15,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^13 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^13","ph":"Solid","sh":[2,8,18,31,8,2]},{"z":70,"sym":"Yb","en":"Ytterbium","ar":"إتربيوم","mass":"173.045","mn":174,"mnk":"abundant","g":3,"p":6,"x":16,"y":9,"b":"f","cat":"c-lanth","ec":"[Xe] 4f^14 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14","ph":"Solid","sh":[2,8,18,32,8,2]},{"z":71,"sym":"Lu","en":"Lutetium","ar":"لوتيشيوم","mass":"174.96669","mn":175,"mnk":"abundant","g":3,"p":6,"x":17,"y":9,"b":"d","cat":"c-lanth","ec":"[Xe] 4f^14 5d^1 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^1","ph":"Solid","sh":[2,8,18,32,9,2]},{"z":72,"sym":"Hf","en":"Hafnium","ar":"هافنيوم","mass":"178.486","mn":180,"mnk":"abundant","g":4,"p":6,"x":4,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^2 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^2","ph":"Solid","sh":[2,8,18,32,10,2]},{"z":73,"sym":"Ta","en":"Tantalum","ar":"تانتالوم","mass":"180.94788","mn":181,"mnk":"abundant","g":5,"p":6,"x":5,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^3 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^3","ph":"Solid","sh":[2,8,18,32,11,2]},{"z":74,"sym":"W","en":"Tungsten","ar":"تنغستن","mass":"183.84","mn":184,"mnk":"abundant","g":6,"p":6,"x":6,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^4 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^4","ph":"Solid","sh":[2,8,18,32,12,2]},{"z":75,"sym":"Re","en":"Rhenium","ar":"رينيوم","mass":"186.207","mn":187,"mnk":"abundant","g":7,"p":6,"x":7,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^5 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^5","ph":"Solid","sh":[2,8,18,32,13,2]},{"z":76,"sym":"Os","en":"Osmium","ar":"أوسميوم","mass":"190.23","mn":192,"mnk":"abundant","g":8,"p":6,"x":8,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^6 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^6","ph":"Solid","sh":[2,8,18,32,14,2]},{"z":77,"sym":"Ir","en":"Iridium","ar":"إيريديوم","mass":"192.217","mn":193,"mnk":"abundant","g":9,"p":6,"x":9,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^7 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^7","ph":"Solid","sh":[2,8,18,32,15,2]},{"z":78,"sym":"Pt","en":"Platinum","ar":"بلاتين","mass":"195.084","mn":195,"mnk":"abundant","g":10,"p":6,"x":10,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^9 6s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^1 4f^14 5d^9","ph":"Solid","sh":[2,8,18,32,17,1]},{"z":79,"sym":"Au","en":"Gold","ar":"ذهب","mass":"196.96657","mn":197,"mnk":"abundant","g":11,"p":6,"x":11,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^10 6s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^1 4f^14 5d^10","ph":"Solid","sh":[2,8,18,32,18,1]},{"z":80,"sym":"Hg","en":"Mercury","ar":"زئبق","mass":"200.592","mn":202,"mnk":"abundant","g":12,"p":6,"x":12,"y":6,"b":"d","cat":"c-transition","ec":"[Xe] 4f^14 5d^10 6s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10","ph":"Liquid","sh":[2,8,18,32,18,2]},{"z":81,"sym":"Tl","en":"Thallium","ar":"ثاليوم","mass":"204.38","mn":205,"mnk":"abundant","g":13,"p":6,"x":13,"y":6,"b":"p","cat":"c-post","ec":"[Xe] 4f^14 5d^10 6s^2 6p^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^1","ph":"Solid","sh":[2,8,18,32,18,3]},{"z":82,"sym":"Pb","en":"Lead","ar":"رصاص","mass":"207.2","mn":208,"mnk":"abundant","g":14,"p":6,"x":14,"y":6,"b":"p","cat":"c-post","ec":"[Xe] 4f^14 5d^10 6s^2 6p^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^2","ph":"Solid","sh":[2,8,18,32,18,4]},{"z":83,"sym":"Bi","en":"Bismuth","ar":"بزموت","mass":"208.9804","mn":209,"mnk":"abundant","g":15,"p":6,"x":15,"y":6,"b":"p","cat":"c-post","ec":"[Xe] 4f^14 5d^10 6s^2 6p^3","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^3","ph":"Solid","sh":[2,8,18,32,18,5]},{"z":84,"sym":"Po","en":"Polonium","ar":"بولونيوم","mass":"209","mn":209,"mnk":"abundant","g":16,"p":6,"x":16,"y":6,"b":"p","cat":"c-post","ec":"[Xe] 4f^14 5d^10 6s^2 6p^4","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^4","ph":"Solid","sh":[2,8,18,32,18,6]},{"z":85,"sym":"At","en":"Astatine","ar":"أستاتين","mass":"210","mn":210,"mnk":"abundant","g":17,"p":6,"x":17,"y":6,"b":"p","cat":"c-metalloid","ec":"[Xe] 4f^14 5d^10 6s^2 6p^5","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^5","ph":"Solid","sh":[2,8,18,32,18,7]},{"z":86,"sym":"Rn","en":"Radon","ar":"رادون","mass":"222","mn":222,"mnk":"abundant","g":18,"p":6,"x":18,"y":6,"b":"p","cat":"c-noble","ec":"[Xe] 4f^14 5d^10 6s^2 6p^6","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6","ph":"Gas","sh":[2,8,18,32,18,8]},{"z":87,"sym":"Fr","en":"Francium","ar":"فرانسيوم","mass":"223","mn":223,"mnk":"abundant","g":1,"p":7,"x":1,"y":7,"b":"s","cat":"c-alkali","ec":"[Rn] 7s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^1","ph":"Solid","sh":[2,8,18,32,18,8,1]},{"z":88,"sym":"Ra","en":"Radium","ar":"راديوم","mass":"226","mn":226,"mnk":"abundant","g":2,"p":7,"x":2,"y":7,"b":"s","cat":"c-alkaline","ec":"[Rn] 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2","ph":"Solid","sh":[2,8,18,32,18,8,2]},{"z":89,"sym":"Ac","en":"Actinium","ar":"أكتينيوم","mass":"227","mn":227,"mnk":"abundant","g":3,"p":7,"x":3,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 6d^1 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 6d^1","ph":"Solid","sh":[2,8,18,32,18,9,2]},{"z":90,"sym":"Th","en":"Thorium","ar":"ثوريوم","mass":"232.0377","mn":232,"mnk":"abundant","g":3,"p":7,"x":4,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 6d^2 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 6d^2","ph":"Solid","sh":[2,8,18,32,18,10,2]},{"z":91,"sym":"Pa","en":"Protactinium","ar":"بروتكتينيوم","mass":"231.03588","mn":231,"mnk":"abundant","g":3,"p":7,"x":5,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^2 6d^1 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^2 6d^1","ph":"Solid","sh":[2,8,18,32,20,9,2]},{"z":92,"sym":"U","en":"Uranium","ar":"يورانيوم","mass":"238.02891","mn":238,"mnk":"abundant","g":3,"p":7,"x":6,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^3 6d^1 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^3 6d^1","ph":"Solid","sh":[2,8,18,32,21,9,2]},{"z":93,"sym":"Np","en":"Neptunium","ar":"نبتونيوم","mass":"237","mn":237,"mnk":"abundant","g":3,"p":7,"x":7,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^4 6d^1 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^4 6d^1","ph":"Solid","sh":[2,8,18,32,22,9,2]},{"z":94,"sym":"Pu","en":"Plutonium","ar":"بلوتونيوم","mass":"244","mn":244,"mnk":"abundant","g":3,"p":7,"x":8,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^6 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^6","ph":"Solid","sh":[2,8,18,32,24,8,2]},{"z":95,"sym":"Am","en":"Americium","ar":"أمريسيوم","mass":"243","mn":243,"mnk":"stable","g":3,"p":7,"x":9,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^7 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^7","ph":"Solid","sh":[2,8,18,32,25,8,2]},{"z":96,"sym":"Cm","en":"Curium","ar":"كوريوم","mass":"247","mn":247,"mnk":"stable","g":3,"p":7,"x":10,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^7 6d^1 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^7 6d^1","ph":"Solid","sh":[2,8,18,32,25,9,2]},{"z":97,"sym":"Bk","en":"Berkelium","ar":"بركيليوم","mass":"247","mn":247,"mnk":"stable","g":3,"p":7,"x":11,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^9 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^9","ph":"Solid","sh":[2,8,18,32,27,8,2]},{"z":98,"sym":"Cf","en":"Californium","ar":"كاليفورنيوم","mass":"251","mn":251,"mnk":"stable","g":3,"p":7,"x":12,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^10 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^10","ph":"Solid","sh":[2,8,18,32,28,8,2]},{"z":99,"sym":"Es","en":"Einsteinium","ar":"أينشتاينيوم","mass":"252","mn":252,"mnk":"stable","g":3,"p":7,"x":13,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^11 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^11","ph":"Solid","sh":[2,8,18,32,29,8,2]},{"z":100,"sym":"Fm","en":"Fermium","ar":"فرميوم","mass":"257","mn":257,"mnk":"stable","g":3,"p":7,"x":14,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^12 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^12","ph":"Solid","sh":[2,8,18,32,30,8,2]},{"z":101,"sym":"Md","en":"Mendelevium","ar":"مندليفيوم","mass":"258","mn":258,"mnk":"stable","g":3,"p":7,"x":15,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^13 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^13","ph":"Solid","sh":[2,8,18,32,31,8,2]},{"z":102,"sym":"No","en":"Nobelium","ar":"نوبيليوم","mass":"259","mn":259,"mnk":"stable","g":3,"p":7,"x":16,"y":10,"b":"f","cat":"c-actin","ec":"[Rn] 5f^14 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14","ph":"Solid","sh":[2,8,18,32,32,8,2]},{"z":103,"sym":"Lr","en":"Lawrencium","ar":"لورنسيوم","mass":"266","mn":266,"mnk":"stable","g":3,"p":7,"x":17,"y":10,"b":"d","cat":"c-actin","ec":"[Rn] 5f^14 7s^2 7p^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 7p^1","ph":"Solid","sh":[2,8,18,32,32,8,3]},{"z":104,"sym":"Rf","en":"Rutherfordium","ar":"رذرفورديوم","mass":"267","mn":267,"mnk":"stable","g":4,"p":7,"x":4,"y":7,"b":"d","cat":"c-transition","ec":"[Rn] 5f^14 6d^2 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^2","ph":"Solid","sh":[2,8,18,32,32,10,2]},{"z":105,"sym":"Db","en":"Dubnium","ar":"دوبنيوم","mass":"268","mn":268,"mnk":"stable","g":5,"p":7,"x":5,"y":7,"b":"d","cat":"c-transition","ec":"[Rn] 5f^14 6d^3 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^3","ph":"Solid","sh":[2,8,18,32,32,11,2]},{"z":106,"sym":"Sg","en":"Seaborgium","ar":"سيبورجيوم","mass":"269","mn":269,"mnk":"stable","g":6,"p":7,"x":6,"y":7,"b":"d","cat":"c-transition","ec":"[Rn] 5f^14 6d^4 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^4","ph":"Solid","sh":[2,8,18,32,32,12,2]},{"z":107,"sym":"Bh","en":"Bohrium","ar":"بوريوم","mass":"270","mn":270,"mnk":"stable","g":7,"p":7,"x":7,"y":7,"b":"d","cat":"c-transition","ec":"[Rn] 5f^14 6d^5 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^5","ph":"Solid","sh":[2,8,18,32,32,13,2]},{"z":108,"sym":"Hs","en":"Hassium","ar":"هاسيوم","mass":"269","mn":269,"mnk":"stable","g":8,"p":7,"x":8,"y":7,"b":"d","cat":"c-transition","ec":"[Rn] 5f^14 6d^6 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^6","ph":"Solid","sh":[2,8,18,32,32,14,2]},{"z":109,"sym":"Mt","en":"Meitnerium","ar":"مايتنريوم","mass":"278","mn":278,"mnk":"stable","g":9,"p":7,"x":9,"y":7,"b":"d","cat":"c-unknown","ec":"[Rn] 5f^14 6d^7 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^7","ph":"Solid","sh":[2,8,18,32,32,15,2]},{"z":110,"sym":"Ds","en":"Darmstadtium","ar":"دارمشتاتيوم","mass":"281","mn":281,"mnk":"stable","g":10,"p":7,"x":10,"y":7,"b":"d","cat":"c-unknown","ec":"[Rn] 5f^14 6d^9 7s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^8","ph":"Solid","sh":[2,8,18,32,32,16,2]},{"z":111,"sym":"Rg","en":"Roentgenium","ar":"رونتجينيوم","mass":"282","mn":282,"mnk":"stable","g":11,"p":7,"x":11,"y":7,"b":"d","cat":"c-unknown","ec":"[Rn] 5f^14 6d^10 7s^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^9","ph":"Solid","sh":[2,8,18,32,32,17,2]},{"z":112,"sym":"Cn","en":"Copernicium","ar":"كوبرنيسيوم","mass":"285","mn":285,"mnk":"stable","g":12,"p":7,"x":12,"y":7,"b":"d","cat":"c-transition","ec":"[Rn] 5f^14 6d^10 7s^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10","ph":"Liquid","sh":[2,8,18,32,32,18,2]},{"z":113,"sym":"Nh","en":"Nihonium","ar":"نيهونيوم","mass":"286","mn":286,"mnk":"stable","g":13,"p":7,"x":13,"y":7,"b":"p","cat":"c-unknown","ec":"[Rn] 5f^14 6d^10 7s^2 7p^1","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10 7p^1","ph":"Solid","sh":[2,8,18,32,32,18,3]},{"z":114,"sym":"Fl","en":"Flerovium","ar":"فليروفيوم","mass":"289","mn":289,"mnk":"stable","g":14,"p":7,"x":14,"y":7,"b":"p","cat":"c-post","ec":"[Rn] 5f^14 6d^10 7s^2 7p^2","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10 7p^2","ph":"Solid","sh":[2,8,18,32,32,18,4]},{"z":115,"sym":"Mc","en":"Moscovium","ar":"موسكوفيوم","mass":"286","mn":286,"mnk":"stable","g":15,"p":7,"x":15,"y":7,"b":"p","cat":"c-unknown","ec":"[Rn] 5f^14 6d^10 7s^2 7p^3","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10 7p^3","ph":"Solid","sh":[2,8,18,32,32,18,5]},{"z":116,"sym":"Lv","en":"Livermorium","ar":"ليفرموريوم","mass":"293","mn":293,"mnk":"stable","g":16,"p":7,"x":16,"y":7,"b":"p","cat":"c-unknown","ec":"[Rn] 5f^14 6d^10 7s^2 7p^4","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10 7p^4","ph":"Solid","sh":[2,8,18,32,32,18,6]},{"z":117,"sym":"Ts","en":"Tennessine","ar":"تينيسين","mass":"294","mn":294,"mnk":"stable","g":17,"p":7,"x":17,"y":7,"b":"p","cat":"c-unknown","ec":"[Rn] 5f^14 6d^10 7s^2 7p^5","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10 7p^5","ph":"Solid","sh":[2,8,18,32,32,18,7]},{"z":118,"sym":"Og","en":"Oganesson","ar":"أوجانيسون","mass":"295","mn":295,"mnk":"stable","g":18,"p":7,"x":18,"y":7,"b":"p","cat":"c-unknown","ec":"[Rn] 5f^14 6d^10 7s^2 7p^6","ecf":"1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 4p^6 5s^2 4d^10 5p^6 6s^2 4f^14 5d^10 6p^6 7s^2 5f^14 6d^10 7p^6","ph":"Solid","sh":[2,8,18,32,32,18,8]}];

  var CATS = {
    "c-alkali":     { en: "Alkali metal",         ar: "فلز قلوي" },
    "c-alkaline":   { en: "Alkaline earth metal", ar: "فلز قلوي أرضي" },
    "c-transition": { en: "Transition metal",     ar: "فلز انتقالي" },
    "c-post":       { en: "Post-transition metal",ar: "فلز بعد انتقالي" },
    "c-metalloid":  { en: "Metalloid",            ar: "شبه فلز" },
    "c-nonmetal":   { en: "Nonmetal",             ar: "لا فلز" },
    "c-noble":      { en: "Noble gas",            ar: "غاز خامل" },
    "c-lanth":      { en: "Lanthanide",           ar: "لانثانيد" },
    "c-actin":      { en: "Actinide",             ar: "أكتينيد" },
    "c-unknown":    { en: "Unknown properties",   ar: "خواص غير مؤكدة" }
  };

  var FAM = {
    1:  { en: "Alkali metals",        ar: "الفلزات القلوية" },
    2:  { en: "Alkaline earth metals",ar: "الفلزات القلوية الأرضية" },
    3:  { en: "Scandium group",       ar: "مجموعة السكانديوم" },
    4:  { en: "Titanium group",       ar: "مجموعة التيتانيوم" },
    5:  { en: "Vanadium group",       ar: "مجموعة الفاناديوم" },
    6:  { en: "Chromium group",       ar: "مجموعة الكروم" },
    7:  { en: "Manganese group",      ar: "مجموعة المنجنيز" },
    8:  { en: "Iron group",           ar: "مجموعة الحديد" },
    9:  { en: "Cobalt group",         ar: "مجموعة الكوبالت" },
    10: { en: "Nickel group",         ar: "مجموعة النيكل" },
    11: { en: "Coinage metals",       ar: "فلزات العملة" },
    12: { en: "Zinc group",           ar: "مجموعة الزنك" },
    13: { en: "Boron group",          ar: "مجموعة البورون" },
    14: { en: "Carbon group",         ar: "مجموعة الكربون" },
    15: { en: "Nitrogen group",       ar: "مجموعة النيتروجين" },
    16: { en: "Oxygen group",         ar: "مجموعة الأكسجين" },
    17: { en: "Halogens",             ar: "الهالوجينات" },
    18: { en: "Noble gases",          ar: "الغازات الخاملة" }
  };

  var PHASE = { Solid: "صلب", Liquid: "سائل", Gas: "غاز" };

  function ar(t) { return '<i class="ar" dir="rtl" lang="ar">' + t + "</i>"; }

  function render(main, U) {
    var el = U.el, fmt = U.fmt;
    var byZ = {};
    ELS.forEach(function (e) { byZ[e.z] = e; });

    /* ---------- page head ---------- */
    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">Reference</span>' +
      "<h1>Periodic Table</h1>" +
      '<p class="ar-inline" dir="rtl" lang="ar">الجدول الدوري كامل بكل العناصر. رقم الدورة على الشمال ورقم المجموعة فوق، ولو دوست على أي عنصر هيظهرلك اسمه بالعربي والإنجليزي، وعدده الذري، وعدده الكتلي، وتوزيعه الإلكتروني لأقرب غاز خامل.</p>' +
      '<p>All 118 elements, with the period number down the side and the group number across the top. Open any element for its name, atomic number, mass number and its electron configuration written to the nearest noble gas.</p>';
    main.appendChild(head);

    /* ---------- table card ---------- */
    var shell = el("section", "pt-shell");
    var tools = el("div", "pt-tools");
    tools.innerHTML =
      '<label class="pt-search">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.2 4.2"/></svg>' +
      '<input id="ptq" type="search" autocomplete="off" spellcheck="false" placeholder="Find an element: Fe, iron, حديد, 26" aria-label="Find an element by symbol, name or atomic number">' +
      "</label>" +
      '<p class="pt-hint pt-hint-swipe">Swipe the table sideways to reach the rest of the groups.</p>' +
      '<p class="pt-hint pt-hint-tap">Tap any element for its full card.</p>';
    shell.appendChild(tools);

    var scroll = el("div", "pt-scroll");
    var grid = el("div", "pt");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Periodic table of the elements");

    function cell(cls, text, col, row) {
      var d = el("div", cls, text);
      d.style.gridColumn = col;
      d.style.gridRow = row;
      return d;
    }
    for (var g = 1; g <= 18; g++) grid.appendChild(cell("pt-g", String(g), g + 1, 1));
    for (var p = 1; p <= 7; p++) grid.appendChild(cell("pt-p", String(p), 1, p + 1));
    grid.appendChild(cell("pt-p", "6*", 1, 10));
    grid.appendChild(cell("pt-p", "7*", 1, 11));
    grid.appendChild(cell("el-ph", "57–71", 4, 7));
    grid.appendChild(cell("el-ph", "89–103", 4, 8));

    var buttons = [];
    ELS.forEach(function (e) {
      var b = el("button", "el " + e.cat);
      b.type = "button";
      b.dataset.z = String(e.z);
      b.style.gridColumn = e.x + 1;
      b.style.gridRow = e.y + 1;
      b.title = e.en + " · " + e.ar;
      b.setAttribute("aria-label", e.en + ", " + e.ar + ", symbol " + e.sym + ", atomic number " + e.z);
      b.innerHTML = '<span class="z">' + e.z + "</span><b>" + e.sym + "</b>";
      b.addEventListener("click", function () { show(e); });
      grid.appendChild(b);
      buttons.push(b);
    });
    scroll.appendChild(grid);
    shell.appendChild(scroll);

    /* ---------- legend ---------- */
    var legend = el("div", "pt-legend");
    var order = ["c-alkali", "c-alkaline", "c-transition", "c-post", "c-metalloid", "c-nonmetal", "c-noble", "c-lanth", "c-actin"];
    order.forEach(function (k) {
      var n = ELS.filter(function (e) { return e.cat === k; }).length;
      if (!n) return;
      var s = el("span", "lg");
      s.innerHTML = '<i class="' + k + '"></i>' + CATS[k].en + " " + ar(CATS[k].ar);
      legend.appendChild(s);
    });
    shell.appendChild(legend);

    /* ---------- detail panel ---------- */
    var panel = el("div", "pt-panel");
    panel.setAttribute("aria-live", "polite");
    shell.appendChild(panel);

    function emptyPanel() {
      panel.innerHTML =
        '<div class="pp-empty">' +
        '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>' +
        "<div><b>Tap any element</b><span>Its name, atomic number, mass number and electron configuration will show here.</span></div>" +
        "</div>";
    }
    emptyPanel();

    function field(label, arabic, value, note) {
      return '<div class="pp-f"><span>' + label + " " + ar(arabic) + "</span><b>" + value + "</b>" +
        (note ? '<em>' + note + "</em>" : "") + "</div>";
    }

    function show(e) {
      buttons.forEach(function (b) {
        b.classList.toggle("on", Number(b.dataset.z) === e.z);
      });
      var cat = CATS[e.cat] || CATS["c-unknown"];
      var fam = FAM[e.g] || null;
      var groupTxt = e.b === "f" ? "3" : String(e.g);
      var groupNote = "";
      if (e.b === "f") {
        groupNote = e.cat === "c-lanth"
          ? "lanthanide series · " + ar("سلسلة اللانثانيدات")
          : "actinide series · " + ar("سلسلة الأكتينيدات");
      } else if (e.z === 1) {
        groupNote = "a nonmetal, not an alkali metal · " + ar("لا فلز، مش فلز قلوي");
      }
      var isoNote = e.mnk === "abundant"
        ? "<sup>" + e.mn + "</sup>" + e.sym + " · the most abundant isotope"
        : "<sup>" + e.mn + "</sup>" + e.sym + " · the most stable isotope";

      panel.innerHTML =
        '<div class="pp-head">' +
        '<div class="pp-tile ' + e.cat + '"><span class="z">' + e.z + "</span><b>" + e.sym + "</b></div>" +
        '<div class="pp-names"><b>' + e.en + "</b>" + ar(e.ar) +
        "<small>" + cat.en + " · period " + e.p + " · " + (e.b === "f" ? "f-block" : "group " + e.g) + "</small></div>" +
        "</div>" +
        '<div class="pp-grid">' +
        field("Atomic number", "العدد الذري", e.z) +
        field("Mass number", "العدد الكتلي", e.mn, isoNote) +
        field("Atomic mass", "الكتلة الذرية", e.mass + " u") +
        field("Period", "الدورة", e.p) +
        field("Group", "المجموعة", groupTxt + (fam && e.b !== "f" && e.z !== 1 ? " · " + fam.en : ""), groupNote) +
        field("Block", "القطاع", e.b + "-block") +
        field("Category", "الفئة", cat.en, ar(cat.ar)) +
        field("State at room temperature", "الحالة", e.ph, ar(PHASE[e.ph] || "")) +
        field("Electrons per shell", "توزيع المستويات", e.sh.join(" · ")) +
        "</div>" +
        '<div class="pp-ec">' +
        '<span class="pp-ec-lab">Electron configuration to the nearest noble gas ' + ar("التوزيع الإلكتروني لأقرب غاز خامل") + "</span>" +
        '<div class="formula">' + fmt(e.ec) + "</div>" +
        '<p class="pp-full">Full configuration ' + ar("التوزيع الكامل") + ": <code>" + fmt(e.ecf) + "</code></p>" +
        "</div>";

      var r = panel.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if ((r.top > vh - 120 || r.bottom < 120) && typeof panel.scrollIntoView === "function") {
        try { panel.scrollIntoView({ behavior: "smooth", block: "center" }); }
        catch (err) { panel.scrollIntoView(); }
      }
    }

    /* ---------- search ---------- */
    var q = tools.querySelector("#ptq");
    function norm(s) { return String(s || "").trim().toLowerCase(); }
    function applySearch() {
      var v = norm(q.value);
      if (!v) {
        buttons.forEach(function (b) { b.classList.remove("dim"); });
        return;
      }
      var hits = 0;
      buttons.forEach(function (b) {
        var e = byZ[Number(b.dataset.z)];
        var ok = String(e.z) === v ||
          e.sym.toLowerCase().indexOf(v) === 0 ||
          e.en.toLowerCase().indexOf(v) > -1 ||
          e.ar.indexOf(v) > -1;
        b.classList.toggle("dim", !ok);
        if (ok) hits++;
      });
      tools.classList.toggle("no-hit", hits === 0);
    }
    q.addEventListener("input", applySearch);
    q.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter") return;
      var v = norm(q.value);
      var hit = ELS.filter(function (e) {
        return String(e.z) === v || e.sym.toLowerCase() === v || e.en.toLowerCase() === v || e.ar === v;
      })[0] || ELS.filter(function (e) {
        return e.sym.toLowerCase().indexOf(v) === 0 || e.en.toLowerCase().indexOf(v) > -1 || e.ar.indexOf(v) > -1;
      })[0];
      if (hit) { show(hit); ev.preventDefault(); }
    });

    main.appendChild(shell);
    U.appendNavGrid("periodic");
  }

  window.renderPeriodicTable = render;
})();

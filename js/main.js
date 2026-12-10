var tombolaaa = null;
var nextTimeout = null;
var sSmorfiaTimeout = null;
var hSmorfiaTimeout = null;
var storage=Storages.localStorage;	

$('#nomeFileCSS').change(function(){localStorage.setItem('nomeFileCSS', $('#nomeFileCSS').val()); leggiConfigurazione();});
$('#tipoSmorfia').change(function(){localStorage.setItem('tipoSmorfia', $('#tipoSmorfia').val()); leggiConfigurazione();});

	var elemm=$('div.lastExtracted ul')[0];
	//alert(elemm);
	//$(elemm).click(function(){alert($(this).children().first().text());});
	
//elimina il background grigio
$('#myModal').on('shown.bs.modal', function () {
      $(".modal-backdrop.in").hide();
   })
   
function initGui(){
		
   //CALCULATE FONT SIZE
   var body = $('body')[0]

  //var cells = $('ul.cartella li.riga > ul > li')
  var numbers = $('ul.cartella li.riga > ul > li a')
  //var firstCell = cells[0];
  var firstCell = $('ul.cartella li.riga > ul > li')
  
  var cellSize = {x:0,y:0};
   
  cellSize.x = firstCell.width();
	cellSize.y = firstCell.height();
	//cellSize.x = firstCell.css('width');
	//cellSize.y = firstCell.css('height');
	
	var cellDim=cellSize.y;
  
  //alert(cellDim);
  
  if(cellSize.x<cellSize.y);
  	cellDim = cellSize.x;
  	
	//cellDim =cellDim+(5*cellDim /100) 
	
  //var fontSize = Math.round(cellDim/100*75);
  var fontSize = Math.round(cellDim/100*48);
	//alert(fontSize);
	
  $('body').css('font-size', fontSize+'px');
  numbers.css('line-height', cellDim+'px');
  cellDim=cellDim/100*63;
  numbers.css('line-height', cellDim+'px');
  numbers.css('width', cellDim+'px');
  numbers.css('height', cellDim+'px');
   
  //wrappo i numeri con uno span
   
  for(i=1;i<=90;i++){
  		var elemm=document.getElementsByName('n'+i)[0];
  		elemm.onclick = function(){ showNumber(this.name.substr(1)); };
	}
	
	
	
	/*
	if (elemm.addEventListener) {  // all browsers except IE before version 9
  	elemm.addEventListener("click", function(){ showNumber('3'); }, false);
	} else {
	  if (elemm.attachEvent) {   // IE before version 9
  	  elemm.attachEvent("click", function(){ showNumber('3'); });
  	}
	}
	*/
	//elemm.addEventListener("click", function(){ showNumber('2')},false)
	
	
}

function setLang(){
  var labelUltimiEstratti = $('div.lastExtracted h2')[0]
  labelUltimiEstratti.innerHTML = "Ultimi estratti"
  //labelUltimiEstratti.innerHTML = chrome.i18n.getMessage("ultimi_estratti")
  //tombolaaa.setLocale(chrome.i18n.getMessage("@@ui_locale").substr(0,2))
  tombolaaa.setLocale('it')
}

$('document').ready( function() {
    var body = $('body')[0];
    
    //tombolaaa = new Tombolaaa();
    tombolaaa = Tombolaaa;
    tombolaaa.initialize();
    
    setLang();
    initGui();
    //$('body').on('keypress',extracNext);
    togleConfigurazione(true,false);
    
    //titoloTombola=leggiCookie('Titolo');
    var titoloTombola=storage.get('titoloPagina');
    
    
    //if (titoloTombola.length>0){
    //	//$('tombolaTitle').innerHTML=titoloTombola; 
    //	$('#tombolaTitle').html(titoloTombola); 
    //}
    
    window.onclick = function(){
  		var myElement = $('#tombolaTitle');
    	//scriviCookie('Titolo',myElement.html,600);
			storage.set('titoloPagina',myElement.html());
		}
			
		
})


	
$(window).resize( function(){
    initGui()
})

/*
var myElement = document.id('tombolaTitle');
window.addEvent('onclick',function(){
	alert(myElement.innerHTML);
});


myElement.addEvent('blur', function() {
		//get value, place it in original element
		val = input.get('value').trim();
		el.set('text',val).addClass(val != '' ? '' : 'editable-empty');
		alert(val);
		});
*/



function cancellaEstratti() {
	for(numero=1;numero<=90;numero++){
       //cencellaCookie("N"+numero);
       storage.set('N'+numero,0);
       //Cookies.remove('N'+numero);
      }
       
} 
function hiddenExtract(e){
	/*
	var numero=$('#estratto');
	if (numero.is(":visible") && numero.css("visibility") != "hidden"){
		numero.css("visibility", 'hidden');
		//clearTimeout(numero.numberZoomTimeout);
    //  numero.numberZoomFx.start('opacity',1);
    //  numero.numberZoomTimeout = numero.numberZoomFx.start.pass(['opacity',0], numero.numberZoomFx).delay(6000);
    numero.css('opacity',0);
      
      
	}
	*/
	tombolaaa.hidBigNumber();
}
function extracNext(e){
	if (document.activeElement.id!='tombolaTitle'){
    clearTimeout(nextTimeout);
    clearTimeout(sSmorfiaTimeout);
    clearTimeout(hSmorfiaTimeout);
    sSmorfiaTimeout=null;
    hSmorfiaTimeout=null;
    
    nextTimeout = setTimeout(tombolaaa.extractNext.bind(tombolaaa),300);
  }
}
function showNumber(e){
	//if (e.className.indexOf('extractedNumber')>0)
	//tombolaaa.showNumber.bind(tombolaaa);
	clearTimeout(sSmorfiaTimeout);
  clearTimeout(hSmorfiaTimeout);
  sSmorfiaTimeout=null;
  hSmorfiaTimeout=null;
  
	tombolaaa.showNumber(e);
	
	//setTimeout($('#myModalSmorfia').modal('show'),times*10);
	showSmorfiaNumber(e);
}
	//alert(e);
	
	
	
// valore salvato in configurazione, oppure il default se non ancora configurato
function leggiValore(chiave, predefinito){
	var v = storage.get(chiave);
	return (v === null || typeof(v) === "undefined" || v === "") ? predefinito : v;
}

function showSmorfiaNumber(e,fast){
	var tempoNuovoNum = Number(leggiValore('tempoNuovoNum', 2));
	var tempoSmorfia = Number(leggiValore('tempoSmorfia', 2));
	if (!fast) {
		var timesNN = tempoNuovoNum * 5000;
		var timesSM = tempoSmorfia * 1000;
	}	else{
		var timesNN = 0;
		var timesSM = tempoSmorfia * 1000;
		sSmorfiaTimeout=null;
		hSmorfiaTimeout=null;
	}
		// smorfia disattivata finché non viene scelta nella configurazione
		if (leggiValore('tipoSmorfia', "0")=="0") return;

		setSmorfia(e);
		
		{	
			if (sSmorfiaTimeout==null && hSmorfiaTimeout==null){
				sSmorfiaTimeout=setTimeout(function(){$('#myModalSmorfia').modal('show');},timesNN);
				hSmorfiaTimeout=setTimeout(function(){$("#myModalSmorfia").modal('hide');}, timesNN+timesSM);
			}
		}
	
}	
	
// Pulsante "Estrai": estrae il prossimo numero della tombola (1-90, senza ripetizioni)
function estraiNumero(){
	if (tombolaaa.uncalled.length<1){
		alert('Tutti i 90 numeri sono stati estratti!');
		return;
	}
	clearTimeout(sSmorfiaTimeout);
	clearTimeout(hSmorfiaTimeout);
	sSmorfiaTimeout=null;
	hSmorfiaTimeout=null;
	var numero = tombolaaa.extractNext();
	showSmorfiaNumber(numero);
	$('#btnEstrai').blur();
}

// Pulsante schermo intero: attiva/disattiva la modalità a tutto schermo
function toggleSchermoIntero(){
	var doc = document;
	var el = doc.documentElement;
	var attivo = doc.fullscreenElement || doc.webkitFullscreenElement || doc.msFullscreenElement;
	if (!attivo){
		if (el.requestFullscreen) el.requestFullscreen();
		else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
		else if (el.msRequestFullscreen) el.msRequestFullscreen();
	} else {
		if (doc.exitFullscreen) doc.exitFullscreen();
		else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
		else if (doc.msExitFullscreen) doc.msExitFullscreen();
	}
	$('#btnSchermoIntero').blur();
}

function aggiornaIconaSchermoIntero(){
	var attivo = document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement;
	$('#btnSchermoIntero').attr('title', attivo ? 'Esci da schermo intero' : 'Schermo intero')
		.find('.glyphicon').toggleClass('glyphicon-fullscreen', !attivo).toggleClass('glyphicon-resize-small', !!attivo);
}
$(document).on('fullscreenchange webkitfullscreenchange MSFullscreenChange', aggiornaIconaSchermoIntero);

function phpRandom($min,$max){
   return mt_rand( $min , $max );
}
function mt_rand (min, max) {
  // http://kevin.vanzonneveld.net
  // +   original by: Onno Marsman
  // +   improved by: Brett Zamir (http://brett-zamir.me)
  // +   input by: Kongo
  // *     example 1: mt_rand(1, 1);
  // *     returns 1: 1
  var argc = arguments.length;
  if (argc === 0) {
    min = 0;
    max = 2147483647;
  }
  else if (argc === 1) {
    throw new Error('Warning: mt_rand() expects exactly 2 parameters, 1 given');
  }
  else {
    min = parseInt(min, 10);
    max = parseInt(max, 10);
  }
  var range = max - min + 1;
  if (window.crypto && window.crypto.getRandomValues) {
    // generatore crittografico, senza bias di modulo
    var buf = new Uint32Array(1);
    var limit = Math.floor(4294967296 / range) * range;
    do { window.crypto.getRandomValues(buf); } while (buf[0] >= limit);
    return min + (buf[0] % range);
  }
  return Math.floor(Math.random() * range) + min;
}	

function changeCSS(cssLinkID, cssFile) {
/*
    var oldlink = document.getElementsByTagName("link").item(cssLinkIndex);

    var newlink = document.createElement("link");
    newlink.setAttribute("rel", "stylesheet");
    newlink.setAttribute("type", "text/css");
    newlink.setAttribute("href", cssFile);
*/
    //var cssLink = $('link[href*="light.css"]');
    var cssLink = $(cssLinkID);
    //alert('<link id="'+cssLinkID+'" href="'+cssFile+'" type="text/css" rel="stylesheet">' );
    //alert($('#'+cssLinkID).attr('href'));
    $('#'+cssLinkID).attr('href',cssFile);
		//cssLink.replaceWith('<link id="'+cssLinkID+'" href="'+cssFile+'" type="text/css" rel="stylesheet">');
}


function leggiConfigurazione(){	
	
	var titoloPagina = storage.get('titoloPagina');
	var famigliaFont = storage.get('famigliaFont');
	var formaNumeri = storage.get('formaNumeri');
	var nomeFileCSS = storage.get('nomeFileCSS');
	var tipoSmorfia = storage.get('tipoSmorfia');
	var smorfiaGrafica = storage.get('smorfiaGrafica');
	var tempoNuovoNum = storage.get('tempoNuovoNum');
	var tempoSmorfia = storage.get('tempoSmorfia');
	
	
	if (typeof(titoloPagina)  !== "undefined" & titoloPagina !== null){
		$('#famigliaFont').val(famigliaFont);
		$('#titoloPagina').val(titoloPagina);
		//$('#formaNumeri').val(formaNumeri);
		$('#formaNumeri[value='+formaNumeri+']').click();
		$('#nomeFileCSS').val(nomeFileCSS);
		$('#tipoSmorfia').val(tipoSmorfia);
		$('#smorfiaGrafica').prop('checked',smorfiaGrafica);
		$('#tempoNuovoNum').val(tempoNuovoNum);
		$('#tempoSmorfia').val(tempoSmorfia);
		
		//$('body').css('font-family', famigliaFont);
	  if (titoloPagina.length>0){
	  	$('#tombolaTitle').html(titoloPagina); 
	  }
	  if (nomeFileCSS)
	  	{
	  		//alert(nomeFileCSS);
	  		changeCSS('layoutcss','css/'+'layout'+nomeFileCSS+'.css');
	  	}
	 } 	
	 else
	 {
	 	$('#famigliaFont').val('Verdana, Arial, Helvetica, sans-serif');
		$('#titoloPagina').val('Tombolata A.C.R 2021!');
		$('#nomeFileCSS').val('R');
		$('#tipoSmorfia').val('0');
		$('#smorfiaGrafica').prop('checked',false);
		$('#tempoNuovoNum').val(2);
		$('#tempoSmorfia').val(2);
	 }
	 setSmorfiaData();
}

function salvaConfigurazione(){
			
	//storage.removeAll();
	//alert($('input:radio[name=formaNumeri]:checked').val());
	storage.set('famigliaFont', $('#famigliaFont').val());
	storage.set('titoloPagina', $('#titoloPagina').val());
	storage.set('formaNumeri', $('#formaNumeri:checked').val());
	storage.set('nomeFileCSS', $('#nomeFileCSS').val());
	storage.set('tipoSmorfia', $('#tipoSmorfia').val());
	storage.set('smorfiaGrafica', $('#smorfiaGrafica').prop('checked'));
	storage.set('tempoNuovoNum', $('#tempoNuovoNum').val());
	storage.set('tempoSmorfia', $('#tempoSmorfia').val());
	
	if ($('#formaNumeri:checked').val()=="Quadrati"){
		$('ul.cartella li.riga > ul > li a').css('border-radius', 0);
		$('a#estratto').css('border-radius', 0);
	}else{
		$('ul.cartella li.riga > ul > li a').css('border-radius', '10em');
		$('a#estratto').css('border-radius', '10em');
	}
	leggiConfigurazione();
	}
	
function togleConfigurazione(bAttivaKey,bSave){
	if (bAttivaKey) {
		$('body').on('keypress',extracNext);
		//$('body').keypress(extracNext);
		
	}else{
		//$('body').keypress();
		$('body').off('keypress');
	}
	$('#myModal').modal('hide');//$('#myModal').modal('toggle');
	if (bSave) salvaConfigurazione();
}

/*
window.addEventListener("keydown", function (ev) {
  var key;
  var isShift;
  ev.defaultPrevented;
  window.defaultPrevented;
   if (window.event) {
    key = window.event.keyCode;
  } else {
    key = ev.which;
  }
  	
    switch (key) {
      case 32: // ignore shift key
        break;
      default:
        //alert(key);
        // do stuff here?
        break;
    }
  
});
*/
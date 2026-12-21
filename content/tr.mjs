// Turkish content. Structure mirrors content/en.mjs.
const service=(id,name,asset,lead,fit,scope,inputs,result,question,answer)=>({id,name,asset,lead,fit,scope:scope.split('|'),inputs:inputs.split('|'),result,question,answer});

export const tours={
dolomites:{country:'İTALYA',title:'Bulutların üstünde',place:'Dolomitler',short:'Dolomitler',season:'Haziran – Eylül',intro:'Sakin Alp gölleri, kireçtaşı zirveler ve insanı yavaşlamaya davet eden patikalar.',stops:['Cortina d’Ampezzo','Tre Cime di Lavaredo','Braies Gölü'],note:'Birkaç saatlik yürüyüşe hazır olanlar için uygundur. Yüksek patikalar hava durumuna bağlıdır.'},
cappadocia:{country:'TÜRKİYE',title:'Şafakta bir diyar',place:'Kapadokya',short:'Kapadokya',season:'Nisan – Haziran, Eylül – Ekim',intro:'Vadinin üzerinde gün doğumu, tüfe oyulmuş evler ve pembe kayalar arasında bir terasta şarap.',stops:['Göreme','Güllüdere Vadisi','Uçhisar'],note:'Programa özel balon uçuşu eklenebilir; hava koşullarına bağlıdır.'},
iceland:{country:'İZLANDA',title:'Suyun kıyısında',place:'Güney sahili',short:'Güney İzlanda',season:'Mayıs – Eylül',intro:'Siyah kumsallar, Atlantik’in ritmi ve buzullarla lav alanları arasında sessiz yollar.',stops:['Vík','Skaftafell','Jökulsárlón'],note:'Okyanus ve buzul kıyısındaki yürüyüşler yalnızca güvenli koşullarda ve yerel kısıtlamalara uyularak yapılır.'},
kyoto:{country:'JAPONYA',title:'Kyoto’nun sessizliği',place:'Kyoto ve çevresi',short:'Kyoto',season:'Mart – Mayıs, Ekim – Kasım',intro:'Sabah bahçeleri, çay mahalleri ve şehri acele etmeden görmek için birkaç gün.',stops:['Higashiyama','Arashiyama','Uji'],note:'Bazı mekânlar önceden rezervasyon gerektirir; bunu biz ayarlarız.'},
oman:{country:'UMMAN',title:'Kayalarla gök arasında',place:'Cebel Ahdar',short:'Cebel Ahdar',season:'Ekim – Mart',intro:'Kanyonların üzerindeki dağ platoları, hurma vahaları ve sıcak ışıkta kervan yolları.',stops:['Nizva','Cebel Ahdar','Vadi Beni Halid'],note:'Dağ gezileri yol koşulları ve yerel şartlar dikkate alınarak planlanır.'},
istanbul:{country:'TÜRKİYE',title:'İki yakalı şehir',place:'İstanbul ve Boğaz',short:'İstanbul',season:'Nisan – Haziran, Eylül – Kasım',intro:'Boğaz vapurları, tarihi avlular ve iki yakadaki semtler.',stops:['Karaköy','Sultanahmet','Kadıköy'],note:'Kapadokya ile birleştirmek kolaydır; yürüyüşlerin sırası mekânların açılış saatlerine bağlıdır.'},
georgia:{country:'GÜRCİSTAN',title:'Kafkasya’ya giden yol',place:'Tiflis ve Kazbegi',short:'Kazbegi',season:'Haziran – Eylül',intro:'Tiflis’in eski sokakları, Büyük Kafkasya’nın boğazları ve Stepantsminda üzerinde gün doğumu.',stops:['Tiflis','Stepantsminda','Gergeti'],note:'Yollar kapanırsa ya da görüş zayıfsa dağ etabı değiştirilir.'},
morocco:{country:'FAS',title:'Sahra üzerinde ışık',place:'Marakeş ve Erg Şebbi',short:'Fas',season:'Mart – Mayıs, Ekim – Kasım',intro:'Marakeş çarşılarından Atlas’ın taş vadilerine ve Merzuga yakınındaki yüksek kum tepelerine.',stops:['Marakeş','Ait Bin Haddu','Merzuga'],note:'Atlas ile çöl arasında birkaç uzun yolculuk vardır; tempoyu gruba göre seçin.'},
norway:{country:'NORVEÇ',title:'Kuzey göğü altında',place:'Lofoten Adaları',short:'Lofoten',season:'Haziran – Eylül',intro:'Kırmızı balıkçı evleri, açık kıyılar ve doğrudan fiyorda inen dağlar.',stops:['Reine','Hamnøy','Henningsvær'],note:'Açık kıyıda geçirilecek süre rüzgâra ve yağışa bağlıdır.'},
kenya:{country:'KENYA',title:'Savanada sabah',place:'Masai Mara',short:'Masai Mara',season:'Temmuz – Ekim',intro:'Savananın geniş açıklıkları ve yaban hayatını izlemek için erken çıkışlar.',stops:['Nairobi','Masai Mara'],note:'Belirli hayvanları görmek garanti edilmez: rota yerel koşullara bağlıdır.'},
uzbekistan:{country:'ÖZBEKİSTAN',title:'Yolun mavisi',place:'Semerkant ve Buhara',short:'Semerkant',season:'Nisan – Mayıs, Eylül – Ekim',intro:'Registan’ın çinileri, Buhara’nın avluları ve İpek Yolu şehirleri arasındaki yol.',stops:['Taşkent','Semerkant','Buhara'],note:'Şehirler arası yolculuk trenle ya da özel araçla talep edilebilir.'}
};

export const routes={
dolomites:['Venedik veya Cortina; bitiş Venedik’te','Orta: dağ patikaları ve irtifa farkları','Kat kat giysi, trekking ayakkabısı, yağmur ve güneş koruması','Varış ve Cortina’ya geçiş|Uyum günü: Ampezzo vadisinde yürüyüş|Tre Cime: erişim açıksa halka patika|Misurina ve kısa manzara yürüyüşleri|Sabah Braies Gölü, gece vadide|Uygun havada Lagazuoi bölgesine çıkış|Patika ya da Cortina gezisi için yedek gün|Venedik’e dönüş'],
cappadocia:['Nevşehir veya Kayseri; dönüş uçuşu aynı havalimanından','Kolay–orta: toprak patikalar, yer yer basamaklar','Kaymayan ayakkabı, içme suyu, gün doğumu için rüzgârlık','Varış ve Göreme’de gün batımı|Güllüdere Vadisi ve Göreme’nin kaya mirası|Gün doğumu seyir noktası ve Çavuşin çevresinde yürüyüş|Uçhisar ve Güvercinlik Vadisi|Havalimanına hareket; saat uçuşa bağlıdır'],
iceland:['Reykjavík; uçuşlar Keflavík üzerinden','Kolay–orta: kısa yürüyüşler, rüzgâr ve ıslak patikalar','Su geçirmez mont, kaymayan ayakkabı, sıcak eldiven','Keflavík’e varış ve Reykjavík’te akşam|Patikalar açıksa Seljalandsfoss ve Skógafoss şelaleleri|Vík ve Reynisfjara’daki izin verilen seyir noktaları|Güney çevre yolu ile Skaftafell’e geçiş|Skaftafell’in açık patikalarında yürüyüş|Jökulsárlón lagünü ve buz parçalarıyla dolu kıyı|Hava durumuna göre molalarla Vík üzerinden dönüş|Reykjavík çevresinde yedek gün|Keflavík’e transfer'],
kyoto:['Kyoto; uluslararası varış uygun bir havalimanından','Kolay: bolca yürüyüş, tapınaklarda basamaklar','Rahat ayakkabı ve hafif yağmurluk; bazı tapınaklarda ayakkabı çıkarılır','Varış ve Kamo Nehri boyunca yürüyüş|Higashiyama’nın sabah sokakları ve Gion semti|Fushimi Inari’nin torii kapıları|Arashiyama’nın bambu korulukları ve bahçeleri|Uji: çay mahallesi ve nehir kıyısında yürüyüş|Pazarlar, bahçeler ya da müzeler için serbest gün|Kyoto’dan ayrılış'],
oman:['Maskat; Nizva üzerinden dairesel rota','Kolay–orta: dağ patikaları ve vadinin kayalık kıyısı','Güneş koruması, kayalık zemine uygun ayakkabı ve köy ziyaretleri için uygun kıyafet','Varış ve Maskat sahilinde akşam|Nizva: eski şehir ve çarşı|Uygun araçla Cebel Ahdar platosuna geçiş|Platonun teraslarında ve köylerinde yürüyüş|Vadi Beni Halid yönünde yolculuk|Koşullar uygunsa vadi ve Maskat’a dönüş|Uçuşa transfer'],
istanbul:['İstanbul; varış ve dönüş kararlaştırılan havalimanından','Kolay: yokuşlu ve Arnavut kaldırımlı şehir rotası','Rahat ayakkabı, kendi başınıza gezmek için İstanbulkart','Varış ve Karaköy’de yürüyüş|Tarihi yarımada ve avluları|Boğaz, Kadıköy ve su kenarında akşam|Serbest sabah ve ayrılış'],
georgia:['Tiflis; Kazbegi’ye gidiş ve dönüş','Orta: dağ yolları, hava uygunsa yürüyüşle tırmanış','Rüzgâr geçirmez katman, dağ patikasına uygun ayakkabı, yedek kat','Karşılama ve eski Tiflis|Gürcü Askeri Yolu ve Aragvi vadisi|Stepantsminda ve Gergeti Kilisesi|Erişim açıksa çevrede yürüyüş|Tiflis’e dönüş ve serbest akşam|Tiflis’ten ayrılış'],
morocco:['Marakeş; çölden sonra yine Marakeş','Kolay–orta: uzun yolculuklar, kumda yürüyüşler','Kum için kapalı ayakkabı, şapka, gece için sıcak bir kat','Varış ve Marakeş medinası|Yüksek Atlas ve Ait Bin Haddu’ya yolculuk|Dades vadisi ve eski köylerde molalar|Merzuga ve Erg Şebbi kum tepelerinde akşam|Kum tepelerinde ışık ve Ouarzazate yönüne yolculuk|Atlas üzerinden dönüş|Marakeş’ten ayrılış'],
norway:['Leknes veya Svolvær, uçuşlara göre','Orta: değişken hava ve kayalık kıyılar','Yağmurluk, rüzgârlık, kaymayan ayakkabı','Varış ve adalarla tanışma|Reine ve takımadanın güneyindeki limanlar|Hamnøy ve Sakrisøy balıkçı köyleri|Uygun havada Haukland ve Uttakleiv plajları|Henningsvær ve yağmur için yedek zaman|Havalimanına transfer'],
kenya:['Nairobi; Masai Mara’ya gidiş ve dönüş','Kolay: uzun araç yolculukları, erken çıkışlar','Hafif katmanlar, güneş koruması, dürbün; sağlık hazırlığını bir uzmanla görüşün','Nairobi’ye varış ve dinlenme|Masai Mara bölgesine yolculuk ve çevreyle tanışma|Sabah ve akşam yaban hayatı gözlemi|Yerel rehberle bir saha günü daha|Nairobi’ye dönüş yolu|Nairobi’den ayrılış'],
uzbekistan:['Taşkent; Semerkant ve Buhara, bitiş kararlaştırılan lojistiğe göre','Kolay: şehir içi yürüyüşler, sıcak aylarda yüksek sıcaklık','Güneş için hafif giysiler, rahat ayakkabı, dini mekânlar için kapalı omuzlar','Taşkent’e varış|Taşkent: Çorsu ve tarihi merkez|Semerkant’a geçiş ve Registan’da yürüyüş|Şah-ı Zinde ve zanaat atölyeleri|Buhara’ya geçiş ve Lab-ı Havuz’da akşam|Buhara: Poi Kalan ve eski şehirde yürüyüş|Ayrılış ya da Taşkent’e dönüş']
};

export const places={
dolomites:[[0,'Ampezzo vadisi','Dolomitlerin eteğinde bir Alp kasabası ve çan kulesi'],[1,'Üç zirve','Tre Cime di Lavaredo’nun kuzey duvarları boyunca uzanan patika'],[2,'İskeledeki kayıklar','Braies Gölü’nün turkuaz suyunda ahşap kayıklar']],
cappadocia:[[0,'Sıcak hava balonları','Gün doğumunda Göreme’nin çatıları ve kayaları üzerinde balonlar'],[1,'Kayalar arasında patikalar','Kapadokya’nın pembe, kıvrımlı kayaları arasında bir patika'],[2,'Kaya kalesi','Taş evlerin üzerinde yükselen, mağaralarla dolu Uçhisar Kalesi']],
iceland:[[0,'Siyah kumsal','Vík’in siyah kumsalına bakan kırmızı çatılı beyaz kilise'],[1,'Svartifoss şelalesi','Bazalt sütunlarla çevrili Svartifoss şelalesi'],[2,'Buzul lagünü','Jökulsárlón lagününde buzulun önünde mavi buz kütleleri']],
kyoto:[[0,'Yasaka Pagodası','Eski Kyoto’da taş döşeli bir sokak ve ahşap Yasaka Pagodası'],[1,'Bambu korusu','Arashiyama’da uzun bambu sapları arasında kıvrılan yol'],[2,'Byōdō-in Tapınağı','Uji’de Anka Salonu ve havuzdaki yansıması']],
oman:[[0,'Eski şehir','Kale surlarından Nizva’nın camisine ve palmiye bahçelerine bakış'],[1,'Dağ terasları','Cebel Ahdar’ın yamaçlarında taş evler ve yeşil bahçeler'],[2,'Boğazdaki vaha','Vadi Beni Halid’de kayalar ve palmiyeler arasında zümrüt renkli bir gölet']],
istanbul:[[0,'Denizden manzara','Karaköy binaları ve Galata Kulesi önünde bir vapur'],[1,'Sultanahmet Camii','Sabah ışığında Sultanahmet Camii’nin kubbeleri ve minareleri'],[2,'Moda sokakları','İstanbul’un Anadolu yakasında bir sokakta kırmızı nostaljik tramvay']],
georgia:[[0,'Eski şehir','Eski Tiflis’in balkonları ve Kura üzerindeki Metekhi Kilisesi'],[1,'Terek vadisi','Kafkas dağları arasındaki vadide Stepantsminda’nın çatıları'],[2,'Teslis Kilisesi','Kazbek yakınında yeşil bir tepedeki kilise ve çan kulesi']],
morocco:[[0,'Cemaa el-Fna Meydanı','Marakeş meydanında akşam pazarının ışıkları'],[1,'Kerpiç kale','Ait Bin Haddu’nun yamaçtaki kerpiç surları ve kuleleri'],[2,'Erg Şebbi kum tepeleri','Merzuga yakınında bir kum tepesinin sırtında kervan']],
norway:[[0,'Fiyort manzarası','Reine balıkçı köyüne ve adalara yukarıdan bakış'],[1,'Balıkçı kulübeleri','Hamnøy’de dağların önünde su kenarındaki kırmızı kulübeler'],[2,'Adadaki futbol sahası','Henningsvær’in kayalık bir adadaki futbol sahası']],
kenya:[[0,'Uhuru Parkı’ndan manzara','Uhuru Parkı’ndan Nairobi merkezinin panoraması'],[1,'Savanada gün doğumu','Masai Mara düzlüğünde tek bir akasyanın yanında zürafalar'],[1,'Uzun otlar arasında filler','Masai Mara savanasında yürüyen bir anne fil ve yavrusu']],
uzbekistan:[[0,'Çorsu Pazarı','Taşkent’te Çorsu Pazarı’nın meyve tezgâhları ve turkuaz kubbesi'],[1,'Registan Meydanı','Registan Meydanı’nda desenli taç kapılı medreseler'],[2,'Poi Kalan külliyesi','Eski Buhara’da Kalan Minaresi ve cami kubbesi']]
};

export const sectors=[
{id:'travel',name:'Turizm ve seyahat',short:'Seyahat',slogan:'Bildiğiniz koordinatların ötesinde',desc:'Türkiye’de ve ötesinde rotalar: kültür şehirlerinden dağlara, çöllere ve safariye.'},
{id:'business',name:'İş danışmanlığı',short:'İş',slogan:'Yeni bir pazara giriş',desc:'Türkiye’de şirket kurmayı, büyümeyi ya da yerel varlık oluşturmayı değerlendiren girişimciler için.',inputs:'Kayıt ülkesi, sektör, planlanan faaliyet, pazarlar ve hedeflenen başlangıç tarihi.',deliverable:'Aşamaları, sorumluları ve uzmanlara yöneltilecek soruları içeren, mutabık kalınmış bir iş tanımı.',faq:[['Şirket kuruluşunda yardımcı oluyor musunuz?','Evet. Temel bilgileri ve kuruluş yapısını hazırlarız; kayıt işlemini yerel avukatlar ve muhasebeciler yürütür.'],['Vergi ve hukuki konular ne olacak?','Yazılı görüşler, yetkin yerel uzmanlardan talep edilmelidir.']]},
{id:'development',name:'Proje geliştirme',short:'Geliştirme',slogan:'Arsadan konsepte',desc:'Konut, ticari ve otel projeleri için arsa seçimi, konsept çalışması ve temel verilerin hazırlanması.',inputs:'Konum, arsa bilgileri, kullanım amacı; alan, süre ve bütçe için yaklaşık hedefler.',deliverable:'Arsa özeti, konsept seçenekleri ve yatırım kararı öncesi yapılacak kontrollerin listesi.',faq:[['Arsamız olmadan başlayabilir miyiz?','Evet. İş tanımında hedef bölgeleri ve seçim kriterlerini belirtebilirsiniz.'],['Bu hazır bir yatırım teklifi mi?','Hayır. Teknik ve finansal sonuçlar için temel verilerin doğrulanması gerekir.']]},
{id:'construction',name:'İnşaat danışmanlığı',short:'İnşaat',slogan:'Keşiften teslime kontrol',desc:'İhale hazırlığı, keşif incelemesi ve şantiyede kalite kontrolünün planlanması.',inputs:'Şantiye adresi, proje aşaması, çizimler ya da iş kapsamının tanımı, süreler ve izin gereklilikleri.',deliverable:'Kontrol kapsamını, gereken belgeleri ve kritik tarihleri içeren bir danışman iş tanımı.',faq:[['Bu bir inşaat sözleşmesi mi?','Hayır. Yüklenici, lisanslar ve iş kapsamı ayrıca kararlaştırılır.'],['Keşif incelemesiyle başlayabilir miyiz?','Evet. İlk iş tanımı için keşif, çizimler ve tartışmalı kalemlerin açıklaması yeterlidir.']]},
{id:'logistics',name:'Lojistik ve taşımacılık',short:'Lojistik',slogan:'Depodan kapıya rota',desc:'Uluslararası sevkiyat planlaması: taşıma türlerinin karşılaştırılması, belgelerin kontrolü ve teslim koşulları.',inputs:'Yükleme ve teslim noktaları, yük tanımı, ölçüler, ağırlık, koli sayısı ve hazır olma tarihi.',deliverable:'Taşıyıcının onaylaması gereken koşulların listesiyle birlikte navlun teklifi için iş tanımı.',faq:[['Kesin fiyat ne zaman belli olur?','Rota, yük özellikleri, tarih ve teslim koşulları onaylandıktan sonra.'],['Gümrük belgelerini kim hazırlar?','Sorumlular ve belge seti; ülkelere, teslim şekline ve seçilen gümrük müşavirine bağlıdır.']]},
{id:'medical',name:'Sağlık koordinasyonu',short:'Sağlık',slogan:'Tedavi yolculuğunda yol gösterici',desc:'Yurt dışı ziyareti hazırlığı için bilgi bölümü: belge talebi, klinik profili seçimi ve seyahat planlaması.',inputs:'İlgilenilen ülke, uzmanlık alanı, iletişim dili ve tercih edilen süre. Site formuna teşhis ya da tıbbi belge girmeyin.',deliverable:'Lisanslı bir klinik için soru listesi ve seyahat planı. Teşhis ya da tedavi önerisi değildir.',faq:[['Sitede teşhis alabilir miyim?','Hayır. Teşhis ve tedaviye, muayeneden sonra lisanslı bir hekim karar verir.'],['Klinik nasıl seçilir?','Talebinize uygun klinikleri belirler, koşullarını karşılaştırmanıza yardımcı oluruz. Fiyatları ve randevu tarihlerini klinik doğrudan onaylar.']]}
];

export const services={
business:[
 service('market-entry','Pazara giriş değerlendirmesi','market-entry','Ürününüzün Türkiye’de kime gerektiğini, nasıl satılacağını ve yatırımdan önce nelerin kontrol edilmesi gerektiğini netleştirin.','İlk lansmanın koşullarını seçen üreticiler, ithalatçılar ve ekipler için.',
 'Hedef segmentleri ve talep senaryolarını belirlemek|Satış kanallarını ve potansiyel ortak türlerini karşılaştırmak|Maliyetler, belgeler ve yerel kısıtlamalarla ilgili soruların haritasını çıkarmak',
 'Ürün veya hizmet ve satış coğrafyası|Hedef kitle, bütçe aralığı ve lansman zamanı|Neyin test edildiği ve hangi kararların henüz açık olduğu',
 'Test edilecek hipotez ve soruların haritası, giriş seçenekleri ve sonraki adımın öncelikleri.',
 'Türkiye’de önceden bir şirketimizin olması gerekiyor mu?','Hayır. Değerlendirmeye şirket kurulmadan önce başlanabilir. Kesin yapıyı ve yükümlülükleri uzmanlarla birlikte belirlersiniz.'),
 service('company-setup','Şirket kuruluşuna hazırlık','company-setup','Avukata ve muhasebeciye gitmeden önce yapı, faaliyetler ve belgelerle ilgili temel bilgileri toplayın.','Yerel varlık seçeneklerini karşılaştıran ve aynı bilgileri iki kez toplamak istemeyen kurucular için.',
 'Gelecekteki faaliyetleri ve rol dağılımını tanımlamak|Kuruluş, muhasebe ve bankacılıkla ilgili soruların listesini çıkarmak|Elinizdeki belgeleri netleştirilmesi gerekenlerden ayırmak',
 'Mevcut yetki bölgesi ve planlanan iş türü|Kurucu sayısı ve planlanan faaliyetler, kişisel belgeler olmadan|Tercih edilen süre ve kararları kimin verdiği',
 'Yerel uzmanlar için hazır bir iş tanımı ve mutabık kalınacak noktaların listesi. Hukuki ya da vergisel görüşün yerini tutmaz.',
 'Kuruluş belgeleri nasıl sunulur?','Kararlaştırılan prosedürle, yerel uzmanlar aracılığıyla. Sürecin gecikmeden ilerlemesi için tüm temel bilgileri önceden hazırlarız.'),
 service('partner-search','Görüşmelere hazırlık','business','Distribütör, tedarikçi ya da yerel ortak arayışınızı yapılandırın ve ilk toplantı için sorularınızı hazırlayın.','Görüşmelerden önce ya da birkaç muhatabı karşılaştıran şirketler için.',
 'Ortaktan beklentileri ve anlaşmanın asgari koşullarını belirlemek|Kapasite, süreler ve sorumluluklarla ilgili sorular hazırlamak|Cevapları karşılaştıran bir tablo ve doğrulanacak alanlar oluşturmak',
 'Ortağın profili ve rolü|Coğrafya, hacim ve süreyle ilgili beklentiler|Değiştirilemeyecek koşullar',
 'İlk toplantı senaryosu ve ortakları karşılaştırma kriterleri.',
 'Önceden seçtiğimiz bir şirketle toplantıya hazırlanabilir miyiz?','Evet. Şirketin anlaşmadaki rolü ve teyit etmek istediğiniz koşulların listesiyle başlayın.')
],
development:[
 service('site-feasibility','Arsa ön değerlendirmesi','site-feasibility','Projenin kullanımını, büyüklüğünü ve bütçesini etkileyebilecek arsa parametrelerini ve kısıtlamaları bir araya getirin.','Konsept seçmeden önce arsaları karşılaştıran arsa sahipleri ve ekipler için.',
 'Ulaşımı, çevreyi ve altyapı erişimini incelemek|İzin verilen kullanım ve yapılaşma koşullarıyla ilgili sorular hazırlamak|Eksik etütleri ve kaynak belgeleri işaretlemek',
 'Arsanın adresi veya koordinatları|Bilinen kısıtlamalar ve görüşmeye açık belgeler|Planlanan kullanım, alan ve süre',
 'Arsanın veri kartı ve karar öncesi yapılacak kontrollerin listesi.',
 'Sonuç, inşaat yapılabileceğini kanıtlar mı?','Hayır. Parametreler resmi belgelerle ve uzmanlarla doğrulanmalıdır.'),
 service('project-concept','Konsept ve kullanım senaryoları','development','Konut, ticari ya da otel seçeneklerini işlev, etaplama ve gelecekteki kullanıcıların ihtiyaçlarına göre karşılaştırın.','Kullanım amacı ve alan dağılımı henüz kesinleşmemiş projeler için.',
 'İşlev programını ve ana kullanıcı gruplarını oluşturmak|Alan dağılımı ve etaplama seçeneklerini karşılaştırmak|Erişim, hizmet ve işletmeyle ilgili kısıtlamaları belirlemek',
 'Arsanın veya binanın özellikleri|Kullanıcı türü ve beklenen işletme modeli|Bütçe ve süre kısıtları',
 'Seçeneklerin karşılaştırması ile mimarlara ve finans ekibine verilecek iş tanımı için sorular.',
 'Uygulama projesi olarak kullanılabilir mi?','Hayır. Konsept yön seçmek içindir. Çizim ve hesap içermez.'),
 service('delivery-plan','Projeyi uygulamaya hazırlama','delivery-plan','Konsepti, bütçe varsayımlarını ve karar tarihlerini, işe başlamadan önce anlaşılır bir eylem planında toplayın.','Konsepti olan ama henüz koşullar ve aşamalar için genel bir planı olmayan mal sahipleri ve yöneticiler için.',
 'Projeyi bağımlılıklarıyla birlikte aşamalara ve kararlara ayırmak|İhaleler ve onaylar için veri paketini belirlemek|Bütçe risklerini ve gözden geçirme noktalarını kayda geçirmek',
 'Konsept ve bilinen yükleniciler ya da danışmanlar|Hedef tarihler ve mevcut hazırlık düzeyi|Henüz verilmemiş bütçe ve onay kararları',
 'Kilometre taşları ve gerekli belgelerin listesiyle bir iş yol haritası.',
 'Nihai keşif hazır değilse başlayabilir miyiz?','Evet. Planda onaylı tutarlar, varsayımlar ve hesaplanması gerekenler açıkça ayrılmalıdır.')
],
construction:[
 service('cost-review','Keşif ve metraj incelemesi','construction','Tekliflerin karşılaştırılabilir bir iş kapsamını tanımladığından ve tartışmalı kalemlerin sözleşmeden önce görünür olduğundan emin olun.','Yüklenici seçmeden önce ya da proje değişikliğinden sonra işverenler için.',
 'Metrajları, birimleri ve iş kapsamını karşılaştırmak|Eksik, çakışan ya da netleştirilmesi gereken kalemleri belirlemek|Malzeme, ek işler ve sürelerle ilgili varsayımları not etmek',
 'Ayrıntılı keşif|Güncel çizimler ya da iş kapsamının tanımı|Yüklenici teklifleri ve karşılaştırma öncelikleri',
 'Uyuşmazlıkların, açık soruların ve yeniden hesaplanacak kalemlerin listesi.',
 'Elimizdeki teklifleri karşılaştırabilir misiniz?','Evet. Aynı iş tanımını eklemek ve farklı kapsamlı ya da farklı vergi koşullu fiyatları karıştırmamak en iyisidir.'),
 service('tender','İnşaat ihalesi hazırlığı','tender','Tüm teklif verenlere aynı koşulları sunun; böylece yalnızca toplam tutarı değil, iş kapsamını, takvimi ve kabul yöntemini karşılaştırın.','Yüklenici seçim aşamasındaki mal sahipleri ve satın alma ekipleri için.',
 'Sonucu ve işin sınırlarını tanımlamak|Belge gerekliliklerini ticari koşulların değerlendirmesinden ayırmak|Takvimleri, garantileri ve önerilen istisnaları karşılaştırmak',
 'Proje ya da iş tanımı|Son tarihler ve kabul edilebilir etaplama|Yüklenici yeterlilik şartları ve teklif biçimi',
 'Teklif verenlere yönelik soru seti ve teklifleri karşılaştırma tablosu.',
 'Farklı istisnalar içeren teklifleri nasıl karşılaştırırız?','Önce her istisna için yazılı açıklama isteyin, ardından aynı temel iş kapsamını karşılaştırın.'),
 service('site-control','Şantiyede kalite kontrol','site-control','Neyin ne zaman kontrol edileceğini, eksikliklerin nasıl kayda alınacağını ve uygunsuzlukları kimin gidereceğini planlayın.','Gizli işlerin, malzemelerin ve kesin kabulün kontrolünün kararlaştırılması gereken projeler için.',
 'İşler kapanmadan önceki kontrol noktalarını belirlemek|Fotoğraflı kayıt, tutanaklar ve eksiklik defteri üzerinde anlaşmak|Yüklenici, işveren ve teknik denetim arasındaki sorumlulukları ayırmak',
 'İşlerin aşaması ve takvimi|Çizimler, şartnameler ve kabul prosedürü|Ayrı denetim gerektiren işlerin listesi',
 'Atanan uzmanlarla kararlaştırılacak bir kontrol planı ve eksiklik takip formu.',
 'Bu, zorunlu yapı denetiminin yerini tutar mı?','Hayır. Yetkiler, zorunlu denetimler ve uzmanların atanması ayrıca kararlaştırılır.')
],
logistics:[
 service('freight-options','Taşıma rotası seçimi','logistics','Rotaları ve taşıma türlerini süre, maliyet ve yük kısıtlamalarına göre karşılaştırın.','Fiyat istemeden ya da teslimat düzenini değiştirmeden önce ithalatçılar ve ihracatçılar için.',
 'Mümkün olduğunda deniz, kara ve hava seçeneklerini karşılaştırmak|Ana navlunu, aktarmayı ve varış noktasına teslimi ayırmak|Kısıtlamalar, süreler ve teslim koşullarıyla ilgili soruları belirlemek',
 'Yükleme ve teslim noktaları, hazır olma tarihi|Tanım, ağırlık, ölçüler ve koli sayısı|Ambalaj gereklilikleri ve teslim şekli, kararlaştırıldıysa',
 'Teklif için iş tanımı ve talep edilen koşulların karşılaştırmalı listesi. Fiyatı taşıyıcı onaylar.',
 'Yalnızca ağırlığa göre fiyat alabilir miyim?','Hayır. Hesaplama için rota, hacim, yük özellikleri ve hazır olma tarihi gerekir.'),
 service('freight-documents','Taşıma belgelerinin hazırlanması','freight-documents','Belgeleri taşıyıcıya ya da gümrük müşavirine vermeden önce tanımların, rollerin ve yük bilgilerinin tutarlı olduğunu kontrol edin.','Sevkiyat hazırlayan ve veri uyuşmazlıklarını önceden görmek isteyenler için.',
 'Varsa faturayı, çeki listesini ve taşıma belgesi taslağını karşılaştırmak|Kodları, izinleri ve özel şartları gümrük müşaviriyle netleştirmek|Gönderici, taşıyıcı ve alıcı belgelerini birbirinden ayırmak',
 'Malın tanımı ile çıkış ve varış ülkeleri|Taşıma türü ve mevcut taslak belgeler|Yükün özel koşulları ve işlemlerden sorumlu kişiler',
 'Belge kontrol listesi ve sorumlu taraflarla netleştirilecek uyuşmazlıkların listesi.',
 'Formu doldurduktan sonra GTİP kodu onaylanmış sayılır mı?','Hayır. Kodu ve geçerli şartları sorumlu gümrük beyannamecisi ya da bir uzman onaylamalıdır.'),
 service('pickup-delivery','Yükün alınması ve teslimi','pickup-delivery','İlk ve son kilometrede gün kaybetmemek için yükleme saatlerini, teslim noktalarını ve teslim alındı onayını kararlaştırın.','Tedarikçi deposundan, terminalden ya da dağıtım merkezinden yapılan sevkiyatlar için.',
 'Her iki depodaki çalışma saatlerini ve giriş şartlarını netleştirmek|Araç, yükleme ve boşaltma şartlarını kararlaştırmak|Teslim alma ve kabul onayını ve sapma durumunda yapılacakları belirlemek',
 'Depolardaki kesin adresler, zaman aralıkları ve iletişim rolleri|Koli sayısı, ölçüler, ağırlık ve yükleme koşulları|Hedef süre ve yükü teslim almaya yetkili kişi',
 'Onay noktaları ve açık sorularla bir yük devir kontrol planı.',
 'Araç ne kadar sürede ayarlanabilir?','Rotaya ve taşıyıcıların doluluğuna bağlıdır. Yük detayları netleştikten sonra tarihi ve aracı onaylarız.')
],
medical:[
 service('clinic-selection','Klinik profilinin seçimi','clinic-selection','Muayene koşullarını, iletişim dilini ve başvuru yöntemini karşılaştırmak için sağlık kuruluşuna yönelik sorular hazırlayın.','Yurt dışında muayene planlayan hastalar ve refakatçileri için.',
 'İlgili alanda hangi uzmanların hasta kabul ettiğini sormak|Dilleri, randevu biçimini ve ön görüşme imkânını netleştirmek|Koşulların ve maliyetlerin resmi teyidini doğrudan klinikten istemek',
 'Ülke ya da şehir ve uzmanlık alanı|İletişim dili ve uygun tarihler|Refakat ihtiyaçları, tıbbi bilgi olmadan',
 'Klinik için soru listesi. Tedavi yöntemini hekim seçer, randevuyu klinik onaylar.',
 'Hangi tedavinin bana uygun olduğunu öğrenebilir miyim?','Hayır. Buna muayeneden sonra lisanslı bir hekim karar verir.'),
 service('consultation-prep','Kliniğe başvuruya hazırlık','medical','Kliniğin hangi belgeleri önceden istediğini, hangi dilde ve hangi güvenli kanaldan kabul ettiğini netleştirin.','İlk başvuru ya da tekrar ziyaretin organizasyonu için.',
 'Epikriz, sonuçlar ve tercümeyle ilgili şartları netleştirmek|Belge aktarım kanalını doğrudan klinikle kararlaştırmak|Randevu talimatlarını ve uzmana sorulacak soruları kontrol etmek',
 'Biliniyorsa kliniğin adı ve ziyaret biçimi|Tercih edilen dil ve genel seyahat dönemi|Epikriz, tahlil sonuçları ve kişisel belgeleri bu siteye yüklemeyin',
 'Organizasyonla ilgili soruların listesi ve klinikle teyit edilecek şartlar.',
 'Tahlil sonuçlarını form üzerinden yükleyebilir miyim?','Hayır. Tıbbi belgeleri yalnızca doğrudan kliniğin güvenli kanalıyla gönderin.'),
 service('visit-planning','Ziyaret için seyahat planlaması','visit-planning','Randevu tarihini, yolculuğu, konaklamayı ve olası refakati tek bir planda toplayın.','Klinik ön tarihleri bildirdikten sonra hasta ve refakatçileri için.',
 'Önerilen tarihi uçuşlar ve yol süresiyle eşleştirmek|Konaklama ve transfer müsaitliğini netleştirmek|Erteleme için pay bırakmak ve kısıtlamaları klinikle teyit etmek',
 'Şehir, yaklaşık ziyaret tarihi ve refakatçi sayısı|Dil ve erişilebilirlik ihtiyaçları, tıbbi ayrıntı olmadan|Bütçe aralığı ve konaklama tercihleri',
 'Organizasyon planı taslağı. Randevu ve seyahat ayrıca onaylanmalıdır.',
 'Ziyaret tarihi rezerve edilmiş sayılır mı?','Hayır. Tarihi ve tıbbi koşulları klinik onaylar; ulaşım ve konaklama ayrıca onaylanır.')
]
};

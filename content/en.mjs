// English content. Structure mirrors the Russian sources: sectors.mjs, services.mjs, places.mjs,
// dist/assets/data.mjs + atlas-details.mjs (tour text and routes). Ids, colours, prices and coordinates come from the Russian files.
const service=(id,name,asset,lead,fit,scope,inputs,result,question,answer)=>({id,name,asset,lead,fit,scope:scope.split('|'),inputs:inputs.split('|'),result,question,answer});

export const tours={
dolomites:{country:'ITALY',title:'Above the clouds',place:'Dolomites',short:'Dolomites',season:'June – September',intro:'Quiet alpine lakes, limestone peaks and trails that make you want to slow down.',stops:['Cortina d’Ampezzo','Tre Cime di Lavaredo','Lake Braies'],note:'Suits travellers ready for several hours of walking. High trails depend on the weather.'},
cappadocia:{country:'TÜRKİYE',title:'Land at dawn',place:'Cappadocia',short:'Cappadocia',season:'April – June, September – October',intro:'Dawn over the valley, homes carved into tuff and wine on a terrace among pink rocks.',stops:['Göreme','Rose Valley','Uçhisar'],note:'A balloon flight can be added to the request. It depends on the weather and is not part of the indicative price.'},
iceland:{country:'ICELAND',title:'At the water’s edge',place:'South Coast',short:'South Iceland',season:'May – September',intro:'Black beaches, the rhythm of the Atlantic and quiet roads between glaciers and lava fields.',stops:['Vík','Skaftafell','Jökulsárlón'],note:'Walks by the ocean and the glacier happen only in safe conditions and within local restrictions.'},
kyoto:{country:'JAPAN',title:'Kyoto’s quiet',place:'Kyoto and around',short:'Kyoto',season:'March – May, October – November',intro:'Morning gardens, tea quarters and a few days to see the city without rushing.',stops:['Higashiyama','Arashiyama','Uji'],note:'Some sites require advance confirmation. The programme is not tied to a specific hotel.'},
oman:{country:'OMAN',title:'Between rock and sky',place:'Jebel Akhdar',short:'Jebel Akhdar',season:'October – March',intro:'Mountain plateaus above canyons, date-palm oases and caravan trails in warm light.',stops:['Nizwa','Jebel Akhdar','Wadi Bani Khalid'],note:'Mountain trips are planned around road requirements and local conditions.'},
istanbul:{country:'TÜRKİYE',title:'A city of two shores',place:'Istanbul and the Bosphorus',short:'Istanbul',season:'April – June, September – November',intro:'Bosphorus ferries, historic courtyards and neighbourhoods on two shores.',stops:['Karaköy','Sultanahmet','Kadıköy'],note:'Easy to combine with Cappadocia; the order of walks depends on opening hours.'},
georgia:{country:'GEORGIA',title:'Road to the Caucasus',place:'Tbilisi and Kazbegi',short:'Kazbegi',season:'June – September',intro:'Old Tbilisi streets, Greater Caucasus gorges and sunrise over Stepantsminda.',stops:['Tbilisi','Stepantsminda','Gergeti'],note:'The mountain stage changes if roads close or visibility is poor.'},
morocco:{country:'MOROCCO',title:'Light over the Sahara',place:'Marrakech and Erg Chebbi',short:'Morocco',season:'March – May, October – November',intro:'From the souks of Marrakech to the stone valleys of the Atlas and the tall dunes near Merzouga.',stops:['Marrakech','Aït Benhaddou','Merzouga'],note:'There are several long drives between the Atlas and the desert; choose a pace that suits the group.'},
norway:{country:'NORWAY',title:'Under northern skies',place:'Lofoten Islands',short:'Lofoten',season:'June – September',intro:'Red fishing cabins, open shores and mountains dropping straight into the fjord.',stops:['Reine','Hamnøy','Henningsvær'],note:'Time on the open shore depends on wind and rain.'},
kenya:{country:'KENYA',title:'Morning on the savannah',place:'Maasai Mara',short:'Maasai Mara',season:'July – October',intro:'Wide open savannah and early drives to watch wildlife.',stops:['Nairobi','Maasai Mara'],note:'Sightings of particular animals are not guaranteed: the route depends on local conditions.'},
uzbekistan:{country:'UZBEKISTAN',title:'The blue of the road',place:'Samarkand and Bukhara',short:'Samarkand',season:'April – May, September – October',intro:'The tilework of the Registan, the courtyards of Bukhara and the road between Silk Road cities.',stops:['Tashkent','Samarkand','Bukhara'],note:'Travel between cities can be requested by train or private transport.'}
};

export const routes={
dolomites:['Venice or Cortina; finish in Venice','Moderate: mountain trails and changes in altitude','Layers, hiking boots, rain and sun protection','Arrival and transfer to Cortina|Acclimatisation: a walk in the Ampezzo valley|Tre Cime: the loop trail when access is open|Misurina and short scenic walks|Lake Braies in the morning, night in the valley|Ascent to the Lagazuoi area in suitable weather|Spare day for a trail or a stroll around Cortina|Return to Venice'],
cappadocia:['Nevşehir or Kayseri; return flight from the same airport','Easy to moderate: dirt paths, some steps','Shoes with good grip, drinking water, a windbreaker for sunrise','Arrival and sunset in Göreme|Rose Valley and the cave heritage of Göreme|Sunrise viewpoint and a walk around Çavuşin|Uçhisar and Pigeon Valley|Departure to the airport; timing depends on the flight'],
iceland:['Reykjavík; flights via Keflavík','Easy to moderate: short walks, wind and wet trails','Waterproof jacket, non-slip shoes, warm gloves','Arrival via Keflavík and an evening in Reykjavík|Seljalandsfoss and Skógafoss waterfalls when the paths are open|Vík and the permitted viewpoints at Reynisfjara|Drive to Skaftafell along the southern Ring Road|Walk on the open trails of Skaftafell|Jökulsárlón lagoon and the shore with ice fragments|Return via Vík with stops depending on the weather|Spare day around Reykjavík|Transfer to Keflavík'],
kyoto:['Kyoto; international arrival via a convenient airport','Easy: lots of walking, steps at temples','Comfortable shoes and a light raincoat; some temples ask you to take your shoes off','Arrival and a walk along the Kamo River|Morning streets of Higashiyama and the Gion district|The torii gates of Fushimi Inari|Bamboo groves and gardens of Arashiyama|Uji: the tea quarter and a riverside walk|Free day for markets, gardens or museums|Departure from Kyoto'],
oman:['Muscat; a loop through Nizwa','Easy to moderate: mountain paths and a rocky wadi bank','Sun protection, shoes for rocks and modest clothing for visiting villages','Arrival and an evening on the Muscat waterfront|Nizwa: the old town and the souk|Transfer to the Jebel Akhdar plateau by suitable vehicle|Walk past the terraces and villages of the plateau|Drive towards Wadi Bani Khalid|The wadi when conditions allow, return to Muscat|Transfer to your flight'],
istanbul:['Istanbul; arrival and departure via an agreed airport','Easy: a city route with hills and cobblestones','Comfortable shoes, an Istanbulkart for getting around on your own','Arrival and a walk in Karaköy|The historic peninsula and its courtyards|The Bosphorus, Kadıköy and an evening by the water|Free morning and departure'],
georgia:['Tbilisi; to Kazbegi and back','Moderate: mountain roads, a hike if the weather allows','Windproof layer, shoes for mountain trails, a spare layer','Meeting and old Tbilisi|The Georgian Military Road and the Aragvi valley|Stepantsminda and Gergeti Trinity Church|A walk in the surroundings when access is open|Return to Tbilisi and a free evening|Departure from Tbilisi'],
morocco:['Marrakech; back there after the desert','Easy to moderate: long drives, walks on sand','Closed shoes for sand, a hat, a warm layer for the night','Arrival and the Marrakech medina|The High Atlas and the drive to Aït Benhaddou|The Dades valley with stops in old villages|Merzouga and an evening in the Erg Chebbi dunes|Light on the dunes and the drive towards Ouarzazate|Return across the Atlas|Departure from Marrakech'],
norway:['Leknes or Svolvær, depending on flights','Moderate: changeable weather and rocky shores','Raincoat, windproof layer, shoes with good grip','Arrival and a first look at the islands|Reine and the harbours of the southern archipelago|The fishing villages of Hamnøy and Sakrisøy|Haukland and Uttakleiv beaches in suitable weather|Henningsvær and a buffer for rain|Transfer to the airport'],
kenya:['Nairobi; to the Maasai Mara and back','Easy: long car journeys, early starts','Light layers, sun protection, binoculars; discuss health preparation with a specialist','Arrival in Nairobi and rest|Drive to the Maasai Mara and a first look at the area|Morning and evening wildlife viewing|Another day in the field with a local guide|Drive back to Nairobi|Departure from Nairobi'],
uzbekistan:['Tashkent; Samarkand and Bukhara, finish depending on agreed logistics','Easy: walking city tours, heat in the warm months','Light clothes for the sun, comfortable shoes, covered shoulders for religious sites','Arrival in Tashkent|Tashkent: Chorsu and the historic centre|Transfer to Samarkand, a walk at the Registan|Shah-i-Zinda and craft workshops|Transfer to Bukhara and an evening at Lyab-i Hauz|Bukhara: Po-i-Kalyan and a walk through the old town|Departure or return to Tashkent']
};

export const places={
dolomites:[[0,'Ampezzo valley','An alpine town and bell tower at the foot of the Dolomites'],[1,'Three peaks','A trail beneath the north faces of Tre Cime di Lavaredo'],[2,'Boats at the pier','Wooden boats on the turquoise water of Lake Braies']],
cappadocia:[[0,'Hot-air balloons','Balloons over the roofs and rocks of Göreme at sunrise'],[1,'Trails among the rocks','A trail through the pink folded rocks of Cappadocia'],[2,'Rock fortress','Uçhisar castle with caves above stone houses']],
iceland:[[0,'Black beach','A white church with a red roof above the black beach at Vík'],[1,'Svartifoss waterfall','Svartifoss waterfall framed by basalt columns'],[2,'Glacier lagoon','Blue icebergs against the glacier in Jökulsárlón lagoon']],
kyoto:[[0,'Yasaka Pagoda','A paved street and the wooden Yasaka Pagoda in old Kyoto'],[1,'Bamboo grove','A winding path among tall bamboo stalks in Arashiyama'],[2,'Byōdō-in Temple','The Phoenix Hall and its reflection in the pond at Uji']],
oman:[[0,'Old town','View from the fort walls over the mosque and palm groves of Nizwa'],[1,'Mountain terraces','Stone houses and green gardens on the slopes of Jebel Akhdar'],[2,'Oasis in a gorge','An emerald pool among rocks and palms at Wadi Bani Khalid']],
istanbul:[[0,'View from the water','A ferry against the buildings of Karaköy and the Galata Tower'],[1,'Blue Mosque','Domes and minarets of the Blue Mosque in morning light'],[2,'Streets of Moda','A red heritage tram on a street on Istanbul’s Asian side']],
georgia:[[0,'Old town','Balconies of old Tbilisi and Metekhi Church above the Kura'],[1,'Terek valley','The roofs of Stepantsminda in a valley among the Caucasus mountains'],[2,'Trinity Church','The church and bell tower on a green hill near Mount Kazbek']],
morocco:[[0,'Jemaa el-Fna square','The lights of the evening market on the Marrakech square'],[1,'Earthen fortress','The mud-brick walls and towers of Aït Benhaddou on a hillside'],[2,'Erg Chebbi dunes','A caravan on the crest of a sand dune near Merzouga']],
norway:[[0,'Fjord panorama','A view from above of the fishing village of Reine and the islands'],[1,'Fishing cabins','Red cabins by the water against the mountains at Hamnøy'],[2,'Island football pitch','Henningsvær’s football pitch on a rocky island']],
kenya:[[0,'View from Uhuru Park','A panorama of central Nairobi from Uhuru Park'],[1,'Sunrise on the savannah','Giraffes by a lone acacia on the Maasai Mara plain'],[1,'Elephants in tall grass','A mother elephant and her calf crossing the Maasai Mara savannah']],
uzbekistan:[[0,'Chorsu Bazaar','Fruit stalls and the turquoise dome of Chorsu Bazaar in Tashkent'],[1,'Registan Square','Madrasas with patterned portals on Registan Square'],[2,'Po-i-Kalyan ensemble','The Kalyan Minaret and a mosque dome in old Bukhara']]
};

export const sectors=[
{id:'travel',name:'Tourism and travel',short:'Travel',slogan:'Beyond familiar coordinates',desc:'Routes across Türkiye and beyond: from cultural cities to mountains, deserts and safari.'},
{id:'business',name:'Business consulting',short:'Business',slogan:'Entering a new market',desc:'For entrepreneurs assessing a launch, expansion or local presence in Türkiye.',inputs:'Country of registration, industry, intended activity, markets and the target launch date.',deliverable:'An agreed brief with stages, owners and a list of questions for specialists.',faq:[['Do you register companies through the site?','No. Here you can prepare the key facts. The provider and their authority are confirmed separately.'],['What about tax and legal matters?','Written opinions should be requested from qualified local specialists.']]},
{id:'development',name:'Project development',short:'Development',slogan:'From plot to concept',desc:'Site selection, concept work and preparing baseline data for residential, commercial and hospitality projects.',inputs:'Location, plot details, intended use, and rough targets for area, timing and budget.',deliverable:'A site brief, concept options and a list of checks before the investment decision.',faq:[['Can we start without a plot?','Yes. In the brief you can name target districts and selection criteria.'],['Is this a ready investment proposal?','No. Technical and financial conclusions require the baseline data to be verified.']]},
{id:'construction',name:'Construction consulting',short:'Construction',slogan:'Control from estimate to handover',desc:'Tender preparation, estimate review and planning quality control on the construction site.',inputs:'Site address, project stage, drawings or a description of the scope, timing and permit requirements.',deliverable:'A brief for the consultant with the scope of checks, required documents and key dates.',faq:[['Is this a construction contract?','No. The contractor, licences and scope of work are agreed separately.'],['Can we start with an estimate review?','Yes. For an initial brief, the estimate, drawings and a description of the disputed items are enough.']]},
{id:'logistics',name:'Logistics and freight',short:'Logistics',slogan:'From warehouse to door',desc:'Planning international shipments: comparing transport modes, checking documents and agreeing handover terms.',inputs:'Loading and delivery points, cargo description, dimensions, weight, number of packages and ready date.',deliverable:'A brief for a freight quote listing the terms the carrier must confirm.',faq:[['When will there be an exact rate?','Once the route, cargo details, date and delivery terms are confirmed.'],['Who handles the customs documents?','Responsibilities and the set of documents depend on the countries, the delivery terms and the chosen broker.']]},
{id:'medical',name:'Medical coordination',short:'Medical',slogan:'Navigating a treatment trip',desc:'An information section for preparing a visit abroad: requesting documents, choosing a clinic profile and planning the trip.',inputs:'Country of interest, specialist profile, language and preferred timing. Do not enter diagnoses or medical documents in the site form.',deliverable:'A list of questions for a licensed clinic and a trip plan. Not a diagnosis or a prescription.',faq:[['Can I get a diagnosis on the site?','No. Diagnosis and treatment are decided by a licensed doctor after a consultation.'],['Does the site list confirmed clinics?','No. Partners, prices and availability are not stated. They must be confirmed before the trip.']]}
];

export const services={
business:[
 service('market-entry','Market entry assessment','market-entry','Work out who needs your product in Türkiye, how to sell it and what to check before investing.','For manufacturers, importers and teams choosing the terms of a first launch.',
 'Define target segments and demand scenarios|Compare sales channels and types of potential partners|Map out questions on costs, documents and local restrictions',
 'The product or service and sales geography|Target audience, budget range and launch timing|What has already been tested and which decisions are still open',
 'A map of hypotheses and questions to test, entry options and priorities for the next step.',
 'Do we need to have a company in Türkiye already?','No. The assessment can start before registration. The exact structure and obligations are determined with specialists.'),
 service('company-setup','Company launch preparation','company-setup','Gather the facts on structure, operations and documents before you approach a lawyer and an accountant.','For founders comparing forms of local presence who want to avoid collecting the same data twice.',
 'Describe future operations and the split of roles|List questions on registration, accounting and banking|Separate the documents you already have from what needs clarifying',
 'Current jurisdiction and the intended type of business|Number of founders and planned operations, without personal documents|Preferred timing and who makes the decisions',
 'A ready brief for local specialists and a list of points to agree. It does not replace a legal or tax opinion.',
 'Can I submit registration documents here?','No. The site prepares the key facts; documents are submitted separately under an agreed procedure.'),
 service('partner-search','Negotiation preparation','business','Structure your search for a distributor, supplier or local partner and prepare questions for the first meeting.','For companies before negotiations or when comparing several counterparties.',
 'Define partner requirements and the minimum deal terms|Prepare questions on capabilities, timing and responsibilities|Build a comparison table of answers and areas to verify',
 'Partner profile and role|Requirements for geography, volume and timing|Terms that cannot change',
 'A first-meeting script and criteria for comparing partners. The site does not contact them automatically.',
 'Can I prepare for a meeting with a company I have already chosen?','Yes. Start with the company’s role in the deal and the list of terms you want to confirm.')
],
development:[
 service('site-feasibility','Preliminary site assessment','site-feasibility','Bring together site parameters and constraints that may affect the project’s use, size and budget.','For landowners and teams comparing sites before choosing a concept.',
 'Review access, surroundings and availability of utilities|Prepare questions on permitted use and building parameters|Flag missing surveys and source documents',
 'Site address or coordinates|Known constraints and documents available for discussion|Intended use, area and timing',
 'A site data sheet and a list of checks before a decision is made.',
 'Does the result confirm that building is possible?','No. The parameters must be checked against official documents and with specialists.'),
 service('project-concept','Concept and use scenarios','development','Compare residential, commercial or hospitality options by function, phasing and the needs of future users.','For projects where the use and mix of space have not been finally decided.',
 'Draw up a functional programme and the main user groups|Compare options for space allocation and phasing|Flag constraints on access, servicing and operation',
 'Characteristics of the plot or building|Type of users and the expected operating model|Budget and timing constraints',
 'A comparison of options and questions for the brief to architects and the finance team.',
 'Can it be used as a working design?','No. The concept is for choosing a direction. It does not include drawings or calculations.'),
 service('delivery-plan','Preparing a project for delivery','delivery-plan','Turn the concept, budget assumptions and decision dates into a clear action plan before work starts.','For owners and managers who have a concept but no overall plan of terms and stages yet.',
 'Break the project into stages and decisions with dependencies|Define the data package for tenders and approvals|Record budget risks and review points',
 'The concept and any known contractors or consultants|Target dates and the current level of readiness|Budget and approval decisions not yet made',
 'A roadmap of work with milestones and a list of required documents.',
 'Can we start if the final estimate is not ready?','Yes. The plan should clearly separate confirmed amounts, assumptions and what still needs calculating.')
],
construction:[
 service('cost-review','Estimate and quantity review','construction','Check that bids describe a comparable scope of work and that disputed items are visible before the contract is signed.','For clients before choosing a contractor or after design changes.',
 'Compare quantities, units and scope of work|Identify items that are missing, overlap or need clarification|Note assumptions on supplies, extra work and timing',
 'An itemised estimate|Current drawings or a description of the scope|Contractor bids and comparison priorities',
 'A list of discrepancies, open questions and items for a clarifying calculation.',
 'Can you compare bids we have already received?','Yes. It is best to attach the same brief and not mix prices with different scope or tax terms.'),
 service('tender','Construction tender preparation','tender','Set the same conditions for all bidders so you compare scope, schedule and acceptance method, not just the total.','For owners and procurement teams choosing a contractor.',
 'Describe the result and the boundaries of the work|Separate document requirements from the evaluation of commercial terms|Compare schedules, warranties and proposed exclusions',
 'Design or description of the work|Deadlines and acceptable phasing|Contractor qualification requirements and bid format',
 'A set of questions for bidders and a comparison table. The site does not send invitations on your behalf.',
 'How do we compare bids with different exclusions?','First ask for a written explanation of each exclusion, then compare the same baseline scope.'),
 service('site-control','On-site quality control','site-control','Plan what to check and when, how to record issues and who closes non-conformities.','For projects that need agreed control of concealed works, materials and final acceptance.',
 'Define checkpoints before works are covered up|Agree on photo records, reports and the issue log|Split responsibilities between contractor, client and technical supervision',
 'Stage and schedule of works|Drawings, specifications and the acceptance procedure|Works that need separate inspection',
 'A control plan and an issue-tracking form to agree with the appointed specialists.',
 'Does this replace mandatory technical supervision?','No. Authority, mandatory inspections and the appointment of specialists are agreed separately.')
],
logistics:[
 service('freight-options','Freight route selection','logistics','Compare routes and transport modes by time, cost and cargo restrictions.','For importers and exporters before requesting rates or changing the delivery setup.',
 'Compare sea, road and air options where available|Separate main freight, transhipment and delivery to destination|Formulate questions on restrictions, timing and handover terms',
 'Loading and delivery points, ready date|Description, weight, dimensions and number of packages|Packaging requirements and delivery terms, if agreed',
 'A brief for a quote and a comparison list of the terms requested. The rate is confirmed by the carrier.',
 'Can I get a price by weight alone?','No. A quote needs the route, volume, cargo characteristics and the ready date.'),
 service('freight-documents','Shipping document preparation','freight-documents','Check that descriptions, roles and cargo data match before passing documents to the carrier or broker.','For those preparing a shipment who want to spot data mismatches in advance.',
 'Compare the invoice, packing list and draft transport document, if available|Clarify codes, permits and special requirements with the broker|Separate the shipper’s, carrier’s and consignee’s documents',
 'Description of the goods and countries of origin and destination|Transport mode and any draft documents|Special cargo conditions and who handles the paperwork',
 'A document checklist and a list of mismatches to clarify with the responsible parties.',
 'Is the commodity code confirmed once the form is filled in?','No. The code and applicable requirements must be confirmed by the responsible customs declarant or a specialist.'),
 service('pickup-delivery','Cargo pickup and delivery','pickup-delivery','Agree loading windows, handover points and proof of receipt to avoid lost days on the first and last mile.','For shipments from a supplier’s warehouse, a terminal or a distribution centre.',
 'Confirm opening hours and access requirements at both warehouses|Agree vehicle, loading and unloading requirements|Define proof of pickup and receipt and what to do if something deviates',
 'Exact addresses, time windows and contact roles at the warehouses|Number of packages, dimensions, weight and loading conditions|Target timing and the person authorised to receive the cargo',
 'A handover control plan with confirmation points and open questions.',
 'Can I book a truck through the site?','No. The form prepares a request; the carrier and the date are confirmed separately.')
],
medical:[
 service('clinic-selection','Choosing a clinic profile','clinic-selection','Prepare questions for a medical provider to compare consultation terms, language and how to apply.','For patients and companions planning a consultation abroad.',
 'Ask which specialists see patients in the relevant field|Check languages, booking format and the option of a preliminary consultation|Request official confirmation of terms and costs from the clinic itself',
 'Country or city and the general specialist profile|Language and available dates|Support needs, without medical data',
 'A list of questions for the clinic. The site does not choose a treatment or guarantee an appointment.',
 'Can I find out which treatment suits me?','No. That is decided by a licensed doctor after a consultation.'),
 service('consultation-prep','Preparing to contact a clinic','medical','Find out which documents the clinic needs in advance, in which language and through which secure channel.','For a first contact or arranging a follow-up visit.',
 'Clarify requirements for medical summaries, results and translation|Agree the document transfer channel directly with the clinic|Check booking instructions and the list of questions for the specialist',
 'Clinic name and visit format, if known|Preferred language and the general travel period|Do not upload medical summaries, test results or personal documents to this site',
 'A list of practical questions and which requirements to confirm with the clinic.',
 'Can I upload test results through the form?','No. Send medical documents only directly through the clinic’s secure channel.'),
 service('visit-planning','Planning the trip for a visit','visit-planning','Bring the appointment date, travel, accommodation and any companion support into one plan.','For the patient and companions once the clinic has suggested provisional dates.',
 'Match the proposed date with flights and travel time|Check availability of accommodation and transfers|Leave a buffer for rescheduling and confirm restrictions with the clinic',
 'City, approximate visit date and number of companions|Language and accessibility needs, without medical details|Budget range and accommodation preferences',
 'A draft practical plan. The appointment and the trip need separate confirmation.',
 'Is the visit date booked?','No. The clinic confirms the date and medical terms; transport and accommodation are confirmed separately.')
]
};

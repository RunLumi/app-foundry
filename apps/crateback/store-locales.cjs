// Translated App Store listings for Crateback. Written natively (not word for word) on 2026-12-30 by a model and
// checked against the English listing in store.config.js. Native-speaker review is still pending. The app screens are
// in English, and every listing says so. This build has no usage statistics, so every listing says it sends nothing.
// Same limits as English: counts of returnable crates only, no deposits, invoices or payments, no sync, cloud or
// team sharing; the book lives on one phone with a backup file and CSV; reminders are off until the user says yes.

const text = (...paragraphs) => paragraphs.join('\n\n');

const englishDescription = text(
  'At the loading bay: open Crateback and the round is in the order that matters, the customer with the oldest crates first. A stack of bars beside each name shows how much is standing there. Anyone past your waiting limit carries the number of days.',
  'At the door: two boxes for each kind of crate. Out, back. One touch is one crate, a long press brings up a number pad, and "Same as last" repeats the previous delivery. Before you book, the slip tells you where it leaves the customer: holds 14, will hold 17. If they want it in writing, send that one stop as a text.',
  "When a crate is gone for good: count it as lost. It leaves the customer's balance and shows up in the yard, where every crate type is split into home, out and lost.",
  'When somebody disputes the number: open their docket. Each stop is there, and a voided one is struck through instead of erased. Send a statement for this month, last month or everything so far: what they held at the start, what moved, what they held at the end. Your private notes are left out.',
  'How the waiting is counted: a returned crate is taken off the oldest delivery first. Fourteen out in November and six back leaves eight that have been out since November.',
  "Good to know before you install. The book lives on this one phone, with a backup file and a CSV for safe keeping, and it works in a cold store with no signal. Two drivers with two phones keep two books. You can note what a crate is worth to you, but Crateback handles no deposits or bills. It is free, and reminders are off until you say yes. It sends nothing: no account, no advertising, no statistics. The app's screens are in English.",
);

const english = {
  title: 'Crateback: Crate Tracker',
  subtitle: 'Returnable crates by customer',
  promoText:
    'Milk crates, bread trays, kegs: know whose door they are standing at and since when. Count at the door, send the slip, collect the oldest first.',
  description: englishDescription,
};

module.exports = {
  'en-GB': {
    ...english,
    keywords: ['returnable', 'container', 'delivery', 'dairy', 'bakery', 'keg', 'tray', 'pallet', 'wholesale', 'round', 'csv'],
  },
  'en-AU': {
    ...english,
    keywords: ['returnable', 'container', 'delivery', 'dairy', 'bakery', 'keg', 'tray', 'pallet', 'wholesale', 'run', 'csv'],
  },
  'en-CA': {
    ...english,
    keywords: ['returnable', 'container', 'delivery', 'dairy', 'bakery', 'keg', 'tray', 'pallet', 'wholesale', 'route', 'csv'],
  },
  'de-DE': {
    title: 'Crateback: Leergut zählen',
    subtitle: 'Mehrwegkisten je Kunde',
    promoText:
      'Milchkisten, Brotkörbe, Fässer: Sehen Sie, bei wem sie stehen und seit wann. An der Tür zählen, Beleg senden, die ältesten zuerst abholen.',
    keywords: ['pfandkiste', 'lieferung', 'molkerei', 'bäckerei', 'großhandel', 'tour', 'fass', 'palette', 'offline'],
    description: text(
      'An der Rampe: Crateback öffnen, und die Tour steht in der Reihenfolge, die zählt – der Kunde mit den ältesten Kisten zuerst. Ein Balkenstapel neben jedem Namen zeigt, wie viel dort steht. Wer über Ihrer Wartegrenze liegt, trägt die Zahl der Tage.',
      'An der Tür: zwei Felder pro Kistenart. Raus, zurück. Ein Tipp ist eine Kiste, langes Drücken öffnet den Ziffernblock, und „Same as last“ wiederholt die letzte Lieferung. Vor dem Buchen zeigt der Beleg, wo der Kunde danach steht: hat 14, wird 17 haben. Will er es schriftlich, senden Sie diesen einen Stopp als Textnachricht.',
      'Wenn eine Kiste endgültig weg ist: als verloren zählen. Sie verlässt den Kundenstand und erscheint im Hof, wo jede Kistenart nach zu Hause, draußen und verloren aufgeteilt ist.',
      'Wenn jemand die Zahl bestreitet: sein Kundenblatt öffnen. Jeder Stopp ist da, ein stornierter wird durchgestrichen statt gelöscht. Senden Sie eine Aufstellung für diesen Monat, den letzten Monat oder alles bisher: Bestand am Anfang, Bewegungen, Bestand am Ende. Ihre privaten Notizen bleiben außen vor.',
      'So wird die Wartezeit gezählt: Eine zurückgegebene Kiste wird zuerst von der ältesten Lieferung abgezogen. Vierzehn im November raus und sechs zurück lassen acht, die seit November draußen sind.',
      'Gut zu wissen vor dem Installieren. Das Buch liegt auf diesem einen Telefon, mit Sicherungsdatei und CSV zum Aufbewahren, und funktioniert im Kühlhaus ohne Empfang. Zwei Fahrer mit zwei Telefonen führen zwei Bücher. Sie können notieren, was eine Kiste Ihnen wert ist, aber Crateback verwaltet weder Pfand noch Rechnungen. Die App ist kostenlos, und Erinnerungen sind aus, bis Sie zustimmen. Sie sendet nichts: kein Konto, keine Werbung, keine Statistik. Die Bildschirme der App sind auf Englisch.',
    ),
  },
  'fr-FR': {
    title: 'Crateback : suivi des caisses',
    subtitle: 'Caisses consignées par client',
    promoText:
      'Caisses de lait, bannettes à pain, fûts : sachez chez qui ils sont et depuis quand. Comptez à la porte, envoyez le bon, reprenez les plus anciens d’abord.',
    keywords: ['consigne', 'livraison', 'laiterie', 'boulangerie', 'grossiste', 'tournée', 'fût', 'palette', 'bac'],
    description: text(
      'Au quai de chargement : ouvrez Crateback et la tournée est dans l’ordre qui compte, le client aux caisses les plus anciennes en premier. Une pile de barres à côté de chaque nom montre ce qui reste sur place. Tout client au-delà de votre délai d’attente affiche le nombre de jours.',
      'À la porte : deux cases par type de caisse. Sorties, rentrées. Une touche vaut une caisse, un appui long ouvre le pavé numérique, et « Same as last » répète la livraison précédente. Avant de valider, le bon indique où en sera le client : détient 14, détiendra 17. S’il veut une trace écrite, envoyez ce seul passage par message texte.',
      'Quand une caisse est perdue pour de bon : comptez-la comme perdue. Elle quitte le solde du client et apparaît dans le dépôt, où chaque type de caisse est réparti entre présentes, sorties et perdues.',
      'Quand un chiffre est contesté : ouvrez la fiche du client. Chaque passage y est, et un passage annulé est barré au lieu d’être effacé. Envoyez un relevé du mois, du mois dernier ou de tout l’historique : ce qu’il détenait au début, les mouvements, ce qu’il détenait à la fin. Vos notes privées n’y figurent pas.',
      'Comment l’attente est comptée : une caisse rendue est déduite d’abord de la livraison la plus ancienne. Quatorze sorties en novembre et six rentrées en laissent huit dehors depuis novembre.',
      'Bon à savoir avant d’installer. Le carnet reste sur ce seul téléphone, avec un fichier de sauvegarde et un CSV pour le conserver, et il fonctionne en chambre froide sans réseau. Deux chauffeurs avec deux téléphones tiennent deux carnets. Vous pouvez noter ce qu’une caisse vaut pour vous, mais Crateback ne gère ni consignes en argent ni factures. L’app est gratuite et les rappels restent désactivés tant que vous n’avez pas dit oui. Elle n’envoie rien : pas de compte, pas de publicité, pas de statistiques. Les écrans de l’app sont en anglais.',
    ),
  },
  'fr-CA': {
    title: 'Crateback : suivi des caisses',
    subtitle: 'Caisses consignées par client',
    promoText:
      'Caisses de lait, plateaux à pain, barils : sachez chez qui ils sont et depuis quand. Comptez à la porte, envoyez le bon, récupérez les plus vieux en premier.',
    keywords: ['consigne', 'livraison', 'laiterie', 'boulangerie', 'grossiste', 'route', 'baril', 'palette', 'bac'],
    description: text(
      'Au quai de chargement : ouvrez Crateback et la route est dans l’ordre qui compte, le client avec les plus vieilles caisses en premier. Une pile de barres à côté de chaque nom montre ce qui traîne sur place. Tout client qui dépasse votre limite d’attente affiche le nombre de jours.',
      'À la porte : deux cases par type de caisse. Sorties, retours. Une touche vaut une caisse, un appui long ouvre le clavier numérique, et « Same as last » répète la dernière livraison. Avant d’enregistrer, le bon indique où en sera le client : en a 14, en aura 17. S’il veut un écrit, envoyez cet arrêt par message texte.',
      'Quand une caisse est partie pour de bon : comptez-la comme perdue. Elle sort du solde du client et apparaît dans la cour, où chaque type de caisse est réparti entre sur place, dehors et perdues.',
      'Quand quelqu’un conteste le nombre : ouvrez sa fiche. Chaque arrêt y est, et un arrêt annulé est barré plutôt qu’effacé. Envoyez un relevé pour ce mois-ci, le mois dernier ou tout depuis le début : ce qu’il avait au départ, les mouvements, ce qu’il avait à la fin. Vos notes privées sont exclues.',
      'Comment l’attente est calculée : une caisse rapportée est retirée d’abord de la plus vieille livraison. Quatorze sorties en novembre et six retours en laissent huit dehors depuis novembre.',
      'Bon à savoir avant d’installer. Le registre reste sur ce seul téléphone, avec un fichier de sauvegarde et un CSV pour le conserver, et il fonctionne dans une chambre froide sans signal. Deux chauffeurs avec deux téléphones tiennent deux registres. Vous pouvez noter ce qu’une caisse vaut pour vous, mais Crateback ne gère ni dépôts ni factures. L’application est gratuite et les rappels sont désactivés tant que vous n’avez pas dit oui. Elle n’envoie rien : aucun compte, aucune publicité, aucune statistique. Les écrans de l’application sont en anglais.',
    ),
  },
  'es-ES': {
    title: 'Crateback: control de cajas',
    subtitle: 'Cajas retornables por cliente',
    promoText:
      'Cajas de leche, bandejas de pan, barriles: sabe quién los tiene y desde cuándo. Cuenta en la puerta, envía el albarán y recoge primero los más antiguos.',
    keywords: ['envases', 'reparto', 'lácteos', 'panadería', 'mayorista', 'ruta', 'barril', 'palé', 'bebidas'],
    description: text(
      'En el muelle de carga: abre Crateback y la ruta aparece en el orden que importa, primero el cliente con las cajas más antiguas. Una pila de barras junto a cada nombre muestra cuánto hay allí. Quien supera tu límite de espera lleva el número de días.',
      'En la puerta: dos casillas por tipo de caja. Salen, vuelven. Un toque es una caja, una pulsación larga abre el teclado numérico y «Same as last» repite la entrega anterior. Antes de anotar, el albarán dice cómo queda el cliente: tiene 14, tendrá 17. Si lo quiere por escrito, envía esa parada como mensaje de texto.',
      'Cuando una caja se pierde del todo: cuéntala como perdida. Sale del saldo del cliente y aparece en el almacén, donde cada tipo de caja se divide en en casa, fuera y perdidas.',
      'Cuando alguien discute la cifra: abre su ficha. Están todas las paradas, y una anulada aparece tachada en lugar de borrada. Envía un extracto de este mes, del mes pasado o de todo: lo que tenía al principio, los movimientos y lo que tenía al final. Tus notas privadas quedan fuera.',
      'Cómo se cuenta la espera: una caja devuelta se descuenta primero de la entrega más antigua. Catorce entregadas en noviembre y seis devueltas dejan ocho fuera desde noviembre.',
      'Antes de instalar, conviene saber. El libro vive en este único teléfono, con un archivo de copia de seguridad y un CSV para guardarlo, y funciona en una cámara frigorífica sin cobertura. Dos repartidores con dos teléfonos llevan dos libros. Puedes anotar lo que vale una caja para ti, pero Crateback no gestiona fianzas ni facturas. Es gratis y los recordatorios están apagados hasta que digas que sí. No envía nada: sin cuenta, sin publicidad, sin estadísticas. Las pantallas de la app están en inglés.',
    ),
  },
  'es-MX': {
    title: 'Crateback: control de cajas',
    subtitle: 'Cajas retornables por cliente',
    promoText:
      'Cajas de leche, charolas de pan, barriles: sepa quién los tiene y desde cuándo. Cuente en la puerta, mande la nota y recoja primero los más antiguos.',
    keywords: ['envases', 'reparto', 'lácteos', 'panadería', 'mayoreo', 'ruta', 'barril', 'tarima', 'refrescos'],
    description: text(
      'En el andén de carga: abra Crateback y la ruta aparece en el orden que importa, primero el cliente con las cajas más antiguas. Una pila de barras junto a cada nombre muestra cuánto hay ahí. Quien pasa su límite de espera lleva el número de días.',
      'En la puerta: dos casillas por tipo de caja. Salen, regresan. Un toque es una caja, mantener presionado abre el teclado numérico y “Same as last” repite la entrega anterior. Antes de registrar, la nota dice cómo queda el cliente: tiene 14, tendrá 17. Si lo quiere por escrito, mande esa parada como mensaje de texto.',
      'Cuando una caja ya no va a volver: cuéntela como perdida. Sale del saldo del cliente y aparece en la bodega, donde cada tipo de caja se divide en en casa, afuera y perdidas.',
      'Cuando alguien discute la cantidad: abra su ficha. Ahí están todas las paradas, y una anulada queda tachada en lugar de borrada. Mande un estado de este mes, del mes pasado o de todo: lo que tenía al inicio, los movimientos y lo que tenía al final. Sus notas privadas no se incluyen.',
      'Cómo se cuenta la espera: una caja devuelta se descuenta primero de la entrega más antigua. Catorce entregadas en noviembre y seis devueltas dejan ocho afuera desde noviembre.',
      'Bueno saberlo antes de instalar. La libreta vive solo en este teléfono, con un archivo de respaldo y un CSV para guardarla, y funciona en un cuarto frío sin señal. Dos choferes con dos teléfonos llevan dos libretas. Puede anotar cuánto vale una caja para usted, pero Crateback no maneja depósitos ni facturas. Es gratis y los recordatorios están apagados hasta que usted diga que sí. No envía nada: sin cuenta, sin publicidad, sin estadísticas. Las pantallas de la app están en inglés.',
    ),
  },
  'pt-BR': {
    title: 'Crateback: controle de caixas',
    subtitle: 'Engradados por cliente',
    promoText:
      'Caixas de leite, bandejas de pão, barris: saiba com quem estão e desde quando. Conte na porta, envie o comprovante e recolha primeiro os mais antigos.',
    keywords: ['vasilhame', 'retornável', 'entrega', 'laticínios', 'padaria', 'atacado', 'rota', 'barril', 'palete'],
    description: text(
      'Na doca: abra o Crateback e a rota já está na ordem que importa, primeiro o cliente com as caixas mais antigas. Uma pilha de barras ao lado de cada nome mostra quanto está parado ali. Quem passou do seu limite de espera aparece com o número de dias.',
      'Na porta: dois campos para cada tipo de caixa. Saiu, voltou. Um toque é uma caixa, um toque longo abre o teclado numérico, e “Same as last” repete a entrega anterior. Antes de registrar, o comprovante mostra como o cliente fica: tem 14, vai ter 17. Se ele quiser por escrito, envie essa parada como mensagem de texto.',
      'Quando uma caixa sumiu de vez: conte como perdida. Ela sai do saldo do cliente e aparece no pátio, onde cada tipo de caixa é dividido em em casa, fora e perdidas.',
      'Quando alguém contesta o número: abra a ficha do cliente. Todas as paradas estão lá, e uma anulada fica riscada em vez de apagada. Envie um extrato deste mês, do mês passado ou de tudo até agora: o que ele tinha no início, o que se movimentou e o que tinha no fim. Suas anotações particulares ficam de fora.',
      'Como a espera é contada: uma caixa devolvida é abatida primeiro da entrega mais antiga. Catorze saídas em novembro e seis de volta deixam oito fora desde novembro.',
      'Bom saber antes de instalar. O caderno fica só neste celular, com um arquivo de backup e um CSV para guardar, e funciona numa câmara fria sem sinal. Dois motoristas com dois celulares mantêm dois cadernos. Você pode anotar quanto uma caixa vale para você, mas o Crateback não cuida de caução nem de cobranças. É grátis, e os lembretes ficam desligados até você aceitar. Ele não envia nada: sem conta, sem publicidade, sem estatísticas. As telas do app são em inglês.',
    ),
  },
  'pt-PT': {
    title: 'Crateback: controlo de caixas',
    subtitle: 'Grades retornáveis por cliente',
    promoText:
      'Grades de leite, tabuleiros de pão, barris: saiba com quem estão e desde quando. Conte à porta, envie o talão e recolha primeiro os mais antigos.',
    keywords: ['vasilhame', 'entregas', 'lacticínios', 'padaria', 'grossista', 'volta', 'barril', 'palete'],
    description: text(
      'No cais de carga: abra o Crateback e a volta está pela ordem que interessa, primeiro o cliente com as caixas mais antigas. Uma pilha de barras junto a cada nome mostra quanto lá está. Quem ultrapassa o seu limite de espera mostra o número de dias.',
      'À porta: duas casas para cada tipo de caixa. Saíram, voltaram. Um toque é uma caixa, um toque longo abre o teclado numérico, e “Same as last” repete a entrega anterior. Antes de registar, o talão diz como fica o cliente: tem 14, ficará com 17. Se quiser por escrito, envie essa paragem por mensagem.',
      'Quando uma caixa desapareceu de vez: conte-a como perdida. Sai do saldo do cliente e aparece no armazém, onde cada tipo de caixa se divide em em casa, fora e perdidas.',
      'Quando alguém contesta o número: abra a ficha do cliente. Estão lá todas as paragens, e uma anulada fica riscada em vez de apagada. Envie um extrato deste mês, do mês passado ou de tudo até agora: o que tinha no início, o que se movimentou e o que tinha no fim. As suas notas privadas ficam de fora.',
      'Como se conta a espera: uma caixa devolvida é abatida primeiro à entrega mais antiga. Catorze saídas em novembro e seis de volta deixam oito fora desde novembro.',
      'Convém saber antes de instalar. O registo fica apenas neste telemóvel, com um ficheiro de cópia de segurança e um CSV para o guardar, e funciona numa câmara frigorífica sem rede. Dois motoristas com dois telemóveis mantêm dois registos. Pode anotar quanto uma caixa vale para si, mas o Crateback não trata de cauções nem de faturas. É gratuito e os lembretes ficam desligados até dizer que sim. Não envia nada: sem conta, sem publicidade, sem estatísticas. Os ecrãs da aplicação estão em inglês.',
    ),
  },
  it: {
    title: 'Crateback: conta cassette',
    subtitle: 'Vuoti a rendere per cliente',
    promoText:
      'Casse del latte, ceste del pane, fusti: sappi da chi sono e da quando. Conta alla porta, invia la bolletta e ritira prima i più vecchi.',
    keywords: ['consegne', 'latticini', 'panificio', 'ingrosso', 'giro', 'fusto', 'pallet', 'bevande', 'offline'],
    description: text(
      'Alla ribalta di carico: apri Crateback e il giro è nell’ordine che conta, prima il cliente con le cassette più vecchie. Una pila di barre accanto a ogni nome mostra quanto è fermo lì. Chi ha superato il tuo limite di attesa riporta il numero di giorni.',
      'Alla porta: due caselle per ogni tipo di cassa. Uscite, rientrate. Un tocco vale una cassa, una pressione lunga apre il tastierino, e “Same as last” ripete la consegna precedente. Prima di registrare, la bolletta dice come resta il cliente: ne ha 14, ne avrà 17. Se lo vuole per iscritto, invia quella fermata come messaggio.',
      'Quando una cassa è persa del tutto: contala come persa. Esce dal saldo del cliente e compare nel magazzino, dove ogni tipo di cassa è diviso tra in sede, fuori e perse.',
      'Quando qualcuno contesta il numero: apri la sua scheda. Ci sono tutte le fermate, e una annullata è barrata invece che cancellata. Invia un estratto di questo mese, del mese scorso o di tutto finora: quante ne aveva all’inizio, i movimenti, quante ne aveva alla fine. Le tue note private restano escluse.',
      'Come si conta l’attesa: una cassa resa viene tolta prima dalla consegna più vecchia. Quattordici uscite a novembre e sei rientrate ne lasciano otto fuori da novembre.',
      'Da sapere prima di installare. Il registro sta solo su questo telefono, con un file di backup e un CSV per conservarlo, e funziona in una cella frigorifera senza segnale. Due autisti con due telefoni tengono due registri. Puoi annotare quanto vale per te una cassa, ma Crateback non gestisce cauzioni né fatture. È gratis e i promemoria restano spenti finché non dici di sì. Non invia nulla: nessun account, nessuna pubblicità, nessuna statistica. Le schermate dell’app sono in inglese.',
    ),
  },
  'nl-NL': {
    title: 'Crateback: kratten tellen',
    subtitle: 'Emballage per klant',
    promoText:
      'Melkkratten, broodkratten, fusten: weet bij wie ze staan en sinds wanneer. Tel aan de deur, stuur de bon en haal de oudste eerst op.',
    keywords: ['statiegeld', 'retour', 'levering', 'zuivel', 'bakkerij', 'groothandel', 'ronde', 'fust', 'pallet'],
    description: text(
      'Bij het laadperron: open Crateback en de ronde staat in de volgorde die telt, de klant met de oudste kratten eerst. Een stapel balkjes naast elke naam laat zien hoeveel daar staat. Wie over je wachtgrens heen is, krijgt het aantal dagen erbij.',
      'Aan de deur: twee vakken per soort krat. Uit, terug. Eén tik is één krat, lang drukken opent een cijfertoetsenbord en “Same as last” herhaalt de vorige levering. Voor je boekt, zegt de bon waar de klant uitkomt: heeft er 14, krijgt er 17. Wil de klant het zwart op wit, stuur dan die ene stop als tekstbericht.',
      'Is een krat voorgoed weg: tel hem als vermist. Hij verdwijnt van het saldo van de klant en verschijnt op het erf, waar elk kratsoort is verdeeld in thuis, uit en vermist.',
      'Als iemand het aantal betwist: open zijn klantkaart. Elke stop staat er, en een vervallen stop wordt doorgestreept in plaats van gewist. Stuur een overzicht van deze maand, vorige maand of alles tot nu toe: wat de klant aan het begin had, wat er bewoog en wat er aan het eind stond. Je eigen notities blijven eruit.',
      'Zo wordt de wachttijd geteld: een teruggebrachte krat gaat eerst van de oudste levering af. Veertien uit in november en zes terug laat er acht achter die sinds november buiten staan.',
      'Goed om te weten voor je installeert. Het boek staat alleen op deze telefoon, met een back-upbestand en een CSV om te bewaren, en werkt in een koelcel zonder bereik. Twee chauffeurs met twee telefoons houden twee boeken bij. Je kunt noteren wat een krat voor jou waard is, maar Crateback regelt geen statiegeld of facturen. De app is gratis en herinneringen staan uit tot je ja zegt. Hij verstuurt niets: geen account, geen reclame, geen statistieken. De schermen van de app zijn in het Engels.',
    ),
  },
  sv: {
    title: 'Crateback: håll koll på back',
    subtitle: 'Returbackar per kund',
    promoText:
      'Mjölkbackar, brödbackar, fat: se hos vem de står och sedan när. Räkna vid dörren, skicka lappen och hämta de äldsta först.',
    keywords: ['returemballage', 'leverans', 'mejeri', 'bageri', 'grossist', 'runda', 'fat', 'pall', 'offline'],
    description: text(
      'Vid lastkajen: öppna Crateback så ligger rundan i den ordning som spelar roll, kunden med de äldsta backarna först. En stapel streck vid varje namn visar hur mycket som står där. Den som passerat din väntegräns visas med antalet dagar.',
      'Vid dörren: två rutor för varje sorts back. Ut, tillbaka. Ett tryck är en back, ett långt tryck tar fram sifferknappar och ”Same as last” upprepar förra leveransen. Innan du bokför visar lappen var kunden hamnar: har 14, får 17. Vill kunden ha det skriftligt skickar du det stoppet som textmeddelande.',
      'När en back är borta för gott: räkna den som förlorad. Den lämnar kundens saldo och syns på gården, där varje backtyp delas upp i hemma, ute och förlorade.',
      'När någon ifrågasätter antalet: öppna kundens kort. Alla stopp finns där, och ett makulerat stryks över i stället för att raderas. Skicka en sammanställning för den här månaden, förra månaden eller allt hittills: vad kunden hade i början, vad som rörde sig och vad kunden hade i slutet. Dina egna anteckningar följer inte med.',
      'Så räknas väntan: en återlämnad back dras först från den äldsta leveransen. Fjorton ut i november och sex tillbaka ger åtta som varit ute sedan november.',
      'Bra att veta innan du installerar. Boken finns bara på den här telefonen, med en säkerhetskopia och en CSV för förvaring, och fungerar i kylrum utan täckning. Två förare med två telefoner för två böcker. Du kan notera vad en back är värd för dig, men Crateback hanterar varken pant eller fakturor. Appen är gratis och påminnelser är avstängda tills du säger ja. Den skickar ingenting: inget konto, ingen reklam, ingen statistik. Appens skärmar är på engelska.',
    ),
  },
  da: {
    title: 'Crateback: styr på kasserne',
    subtitle: 'Returkasser pr. kunde',
    promoText:
      'Mælkekasser, brødkasser, fustager: se hvem der har dem og siden hvornår. Tæl ved døren, send sedlen, og hent de ældste først.',
    keywords: ['returemballage', 'levering', 'mejeri', 'bageri', 'grossist', 'rute', 'fustage', 'palle', 'offline'],
    description: text(
      'Ved læsserampen: åbn Crateback, og turen står i den rækkefølge, der tæller, kunden med de ældste kasser først. En stak streger ved hvert navn viser, hvor meget der står der. Den, der har overskredet din ventegrænse, vises med antal dage.',
      'Ved døren: to felter til hver slags kasse. Ud, retur. Ét tryk er én kasse, et langt tryk åbner taltastaturet, og “Same as last” gentager forrige levering. Før du bogfører, viser sedlen, hvor kunden ender: har 14, får 17. Vil kunden have det på skrift, så send det ene stop som en sms.',
      'Når en kasse er væk for altid: tæl den som tabt. Den forlader kundens saldo og dukker op i gården, hvor hver kassetype er delt i hjemme, ude og tabt.',
      'Når nogen bestrider tallet: åbn kundens kort. Hvert stop står der, og et annulleret er streget over i stedet for slettet. Send en opgørelse for denne måned, sidste måned eller alt indtil nu: hvad kunden havde ved start, hvad der flyttede sig, og hvad kunden havde til slut. Dine private noter kommer ikke med.',
      'Sådan tælles ventetiden: en returneret kasse trækkes først fra den ældste levering. Fjorten ud i november og seks retur efterlader otte, der har været ude siden november.',
      'Godt at vide, før du installerer. Bogen ligger kun på denne telefon, med en sikkerhedskopi og en CSV til opbevaring, og virker i et kølerum uden signal. To chauffører med to telefoner fører to bøger. Du kan notere, hvad en kasse er værd for dig, men Crateback håndterer hverken pant eller fakturaer. Appen er gratis, og påmindelser er slået fra, til du siger ja. Den sender intet: ingen konto, ingen reklamer, ingen statistik. Appens skærme er på engelsk.',
    ),
  },
  no: {
    title: 'Crateback: hold styr på kasser',
    subtitle: 'Returkasser per kunde',
    promoText:
      'Melkekasser, brødkasser, fat: se hvem som har dem og siden når. Tell ved døra, send lappen og hent de eldste først.',
    keywords: ['returemballasje', 'levering', 'meieri', 'bakeri', 'grossist', 'rute', 'fat', 'pall', 'offline'],
    description: text(
      'Ved lasterampa: åpne Crateback, og runden står i rekkefølgen som teller, kunden med de eldste kassene først. En stabel streker ved hvert navn viser hvor mye som står der. Den som har passert ventegrensen din, vises med antall dager.',
      'Ved døra: to felt for hver kassetype. Ut, tilbake. Ett trykk er én kasse, et langt trykk åpner talltastaturet, og «Same as last» gjentar forrige levering. Før du bokfører, viser lappen hvor kunden havner: har 14, får 17. Vil kunden ha det skriftlig, sender du det ene stoppet som tekstmelding.',
      'Når en kasse er borte for godt: tell den som tapt. Den går ut av kundens saldo og dukker opp på gården, der hver kassetype er delt i hjemme, ute og tapt.',
      'Når noen bestrider tallet: åpne kundekortet. Hvert stopp står der, og et annullert er strøket over i stedet for slettet. Send en oversikt for denne måneden, forrige måned eller alt så langt: hva kunden hadde ved start, hva som flyttet seg, og hva kunden hadde til slutt. De private notatene dine blir ikke med.',
      'Slik telles ventetiden: en returnert kasse trekkes først fra den eldste leveransen. Fjorten ut i november og seks tilbake gir åtte som har vært ute siden november.',
      'Greit å vite før du installerer. Boka ligger bare på denne telefonen, med en sikkerhetskopi og en CSV til oppbevaring, og virker på kjølelager uten dekning. To sjåfører med to telefoner fører to bøker. Du kan notere hva en kasse er verdt for deg, men Crateback håndterer verken pant eller fakturaer. Appen er gratis, og påminnelser er av til du sier ja. Den sender ingenting: ingen konto, ingen reklame, ingen statistikk. Skjermbildene i appen er på engelsk.',
    ),
  },
  fi: {
    title: 'Crateback: laatikkoseuranta',
    subtitle: 'Palautuslaatikot asiakkaittain',
    promoText:
      'Maitokorit, leipälaatikot, tynnyrit: näe, kenellä ne ovat ja mistä lähtien. Laske ovella, lähetä kuitti ja nouda vanhimmat ensin.',
    keywords: ['kuljetus', 'toimitus', 'meijeri', 'leipomo', 'tukku', 'reitti', 'tynnyri', 'lava', 'kori'],
    description: text(
      'Lastauslaiturilla: avaa Crateback, ja kierros on tärkeässä järjestyksessä, vanhimpien laatikoiden asiakas ensin. Palkkipino nimen vieressä näyttää, paljonko siellä seisoo. Odotusrajasi ylittäneen kohdalla näkyy päivien määrä.',
      'Ovella: kaksi ruutua jokaiselle laatikkotyypille. Ulos, takaisin. Yksi napautus on yksi laatikko, pitkä painallus avaa numeronäppäimet, ja ”Same as last” toistaa edellisen toimituksen. Ennen kirjausta kuitti kertoo, mihin asiakas jää: hallussa 14, tulee olemaan 17. Jos asiakas haluaa sen kirjallisena, lähetä tuo käynti tekstiviestinä.',
      'Kun laatikko on lopullisesti poissa: laske se hävinneeksi. Se poistuu asiakkaan saldosta ja näkyy pihalla, jossa jokainen tyyppi on jaettu kotona, ulkona ja hävinneet.',
      'Kun joku kiistää määrän: avaa asiakkaan kortti. Jokainen käynti on siellä, ja mitätöity on yliviivattu eikä poistettu. Lähetä yhteenveto tältä kuulta, viime kuulta tai koko ajalta: mitä asiakkaalla oli alussa, mitä liikkui ja mitä oli lopussa. Omat muistiinpanosi jäävät pois.',
      'Näin odotus lasketaan: palautettu laatikko vähennetään ensin vanhimmasta toimituksesta. Neljätoista ulos marraskuussa ja kuusi takaisin jättää kahdeksan, jotka ovat olleet ulkona marraskuusta.',
      'Hyvä tietää ennen asennusta. Kirja on vain tässä puhelimessa, talteen saat varmuuskopiotiedoston ja CSV:n, ja se toimii kylmävarastossa ilman kenttää. Kaksi kuljettajaa kahdella puhelimella pitää kahta kirjaa. Voit merkitä, minkä arvoinen laatikko on sinulle, mutta Crateback ei hoida pantteja eikä laskuja. Sovellus on ilmainen, ja muistutukset ovat pois, kunnes hyväksyt ne. Se ei lähetä mitään: ei tiliä, ei mainoksia, ei tilastoja. Sovelluksen näytöt ovat englanniksi.',
    ),
  },
  pl: {
    title: 'Crateback: ewidencja skrzynek',
    subtitle: 'Skrzynki zwrotne u klientów',
    promoText:
      'Skrzynki po mleku, kosze na chleb, kegi: wiesz, u kogo stoją i od kiedy. Licz przy drzwiach, wyślij kwit i odbieraj najpierw najstarsze.',
    keywords: ['opakowania', 'dostawy', 'mleczarnia', 'piekarnia', 'hurt', 'trasa', 'keg', 'paleta', 'napoje'],
    description: text(
      'Na rampie: otwierasz Crateback i trasa jest w kolejności, która się liczy, najpierw klient z najstarszymi skrzynkami. Stos pasków przy każdej nazwie pokazuje, ile tam stoi. Przy każdym, kto przekroczył Twój limit czekania, widnieje liczba dni.',
      'Przy drzwiach: dwa pola dla każdego rodzaju skrzynki. Wydane, zwrócone. Jedno dotknięcie to jedna skrzynka, dłuższe przytrzymanie otwiera klawiaturę numeryczną, a „Same as last” powtarza poprzednią dostawę. Przed zapisaniem kwit pokazuje, z czym zostaje klient: ma 14, będzie miał 17. Jeśli chce to na piśmie, wyślij ten przystanek SMS-em.',
      'Gdy skrzynka przepadła na dobre: policz ją jako utraconą. Znika z salda klienta i pojawia się na placu, gdzie każdy rodzaj dzieli się na w firmie, u klientów i utracone.',
      'Gdy ktoś kwestionuje liczbę: otwórz jego kartę. Są tam wszystkie przystanki, a unieważniony jest przekreślony, nie usunięty. Wyślij zestawienie za ten miesiąc, poprzedni lub cały okres: stan na początku, ruchy i stan na końcu. Twoje prywatne notatki są pomijane.',
      'Jak liczone jest czekanie: zwrócona skrzynka schodzi najpierw z najstarszej dostawy. Czternaście wydanych w listopadzie i sześć zwrotów to osiem na zewnątrz od listopada.',
      'Warto wiedzieć przed instalacją. Zeszyt jest tylko na tym telefonie, z plikiem kopii zapasowej i CSV na wszelki wypadek, i działa w chłodni bez zasięgu. Dwóch kierowców z dwoma telefonami prowadzi dwa zeszyty. Możesz zapisać, ile skrzynka jest dla Ciebie warta, ale Crateback nie obsługuje kaucji ani faktur. Aplikacja jest darmowa, a przypomnienia są wyłączone, dopóki się nie zgodzisz. Niczego nie wysyła: bez konta, bez reklam, bez statystyk. Ekrany aplikacji są po angielsku.',
    ),
  },
  cs: {
    title: 'Crateback: evidence přepravek',
    subtitle: 'Vratné přepravky u zákazníků',
    promoText:
      'Přepravky na mléko, na pečivo, sudy: víte, u koho stojí a od kdy. Spočítejte u dveří, pošlete lístek a nejstarší svezte jako první.',
    keywords: ['obaly', 'rozvoz', 'mlékárna', 'pekárna', 'velkoobchod', 'trasa', 'sud', 'paleta', 'nápoje'],
    description: text(
      'U rampy: otevřete Crateback a trasa je seřazená tak, jak na tom záleží, zákazník s nejstaršími přepravkami první. Sloupek čárek u každého jména ukazuje, kolik tam toho stojí. Kdo překročil vaši čekací lhůtu, má u sebe počet dní.',
      'U dveří: dvě políčka pro každý druh přepravky. Ven, zpět. Jeden dotyk je jedna přepravka, dlouhé podržení otevře číselník a „Same as last“ zopakuje minulou dodávku. Než zápis potvrdíte, lístek ukáže, jak na tom zákazník bude: má 14, bude mít 17. Chce-li to písemně, pošlete tuto zastávku jako textovou zprávu.',
      'Když je přepravka nadobro pryč: započtěte ji jako ztracenou. Zmizí ze zákazníkova stavu a objeví se na dvoře, kde je každý druh rozdělen na doma, venku a ztracené.',
      'Když někdo počet zpochybní: otevřete jeho kartu. Je tam každá zastávka a zrušená je přeškrtnutá, ne smazaná. Pošlete výpis za tento měsíc, minulý měsíc nebo za celou dobu: co měl na začátku, co se pohnulo a co měl na konci. Vaše soukromé poznámky v něm nejsou.',
      'Jak se počítá čekání: vrácená přepravka se odečte nejprve z nejstarší dodávky. Čtrnáct vydaných v listopadu a šest vrácených nechá osm venku od listopadu.',
      'Dobré vědět před instalací. Kniha je jen v tomto telefonu, se záložním souborem a CSV k uchování, a funguje v chladírně bez signálu. Dva řidiči se dvěma telefony vedou dvě knihy. Můžete si poznamenat, jakou hodnotu pro vás přepravka má, ale Crateback neřeší zálohy ani faktury. Aplikace je zdarma a připomínky jsou vypnuté, dokud je nepovolíte. Nic neodesílá: žádný účet, žádná reklama, žádné statistiky. Obrazovky aplikace jsou v angličtině.',
    ),
  },
  sk: {
    title: 'Crateback: prepravky pod okom',
    subtitle: 'Vratné prepravky u zákazníkov',
    promoText:
      'Prepravky na mlieko, na pečivo, sudy: viete, u koho stoja a odkedy. Spočítajte pri dverách, pošlite lístok a najstaršie zvezte ako prvé.',
    keywords: ['obaly', 'rozvoz', 'mliekareň', 'pekáreň', 'veľkoobchod', 'trasa', 'sud', 'paleta', 'nápoje'],
    description: text(
      'Pri rampe: otvorte Crateback a trasa je zoradená tak, ako na tom záleží, zákazník s najstaršími prepravkami prvý. Stĺpček čiarok pri každom mene ukazuje, koľko tam stojí. Kto prekročil vašu čakaciu lehotu, má pri sebe počet dní.',
      'Pri dverách: dve políčka pre každý druh prepravky. Von, späť. Jeden dotyk je jedna prepravka, dlhé podržanie otvorí číselník a „Same as last“ zopakuje minulú dodávku. Pred zápisom lístok ukáže, ako na tom zákazník bude: má 14, bude mať 17. Ak to chce písomne, pošlite túto zastávku ako textovú správu.',
      'Keď je prepravka nadobro preč: započítajte ju ako stratenú. Zmizne zo stavu zákazníka a objaví sa na dvore, kde je každý druh rozdelený na doma, vonku a stratené.',
      'Keď niekto počet spochybní: otvorte jeho kartu. Je tam každá zastávka a zrušená je prečiarknutá, nie vymazaná. Pošlite výpis za tento mesiac, minulý mesiac alebo za celé obdobie: čo mal na začiatku, čo sa pohlo a čo mal na konci. Vaše súkromné poznámky v ňom nie sú.',
      'Ako sa počíta čakanie: vrátená prepravka sa odpočíta najprv z najstaršej dodávky. Štrnásť vydaných v novembri a šesť vrátených nechá osem vonku od novembra.',
      'Dobré vedieť pred inštaláciou. Kniha je len v tomto telefóne, so záložným súborom a CSV na uchovanie, a funguje v chladiarni bez signálu. Dvaja vodiči s dvoma telefónmi vedú dve knihy. Môžete si poznačiť, akú hodnotu pre vás prepravka má, ale Crateback nerieši zálohy ani faktúry. Aplikácia je zadarmo a pripomienky sú vypnuté, kým ich nepovolíte. Nič neodosiela: žiadny účet, žiadna reklama, žiadne štatistiky. Obrazovky aplikácie sú v angličtine.',
    ),
  },
  hu: {
    title: 'Crateback: ládanyilvántartó',
    subtitle: 'Visszaváltandó ládák vevőnként',
    promoText:
      'Tejesrekesz, kenyeresláda, hordó: lássa, kinél áll és mióta. Számolja meg az ajtónál, küldje el a cédulát, és a legrégebbit hozza el először.',
    keywords: ['göngyöleg', 'szállítás', 'tejüzem', 'pékség', 'nagyker', 'túra', 'hordó', 'raklap', 'ital'],
    description: text(
      'A rakodórámpánál: nyissa meg a Cratebacket, és a túra a lényeges sorrendben áll, elöl a legrégebbi ládákkal rendelkező vevő. A nevek melletti vonalkaoszlop mutatja, mennyi áll ott. Aki túllépte a várakozási határt, annál a napok száma is látszik.',
      'Az ajtónál: két mező minden ládafajtához. Ki, vissza. Egy érintés egy láda, a hosszú nyomás számbillentyűzetet nyit, a „Same as last” pedig megismétli az előző szállítást. Könyvelés előtt a cédula megmutatja, hol tart majd a vevő: 14 van nála, 17 lesz. Ha írásban kéri, küldje el ezt az egy megállót szöveges üzenetben.',
      'Ha egy láda végleg eltűnt: számolja elveszettnek. Lekerül a vevő egyenlegéről, és megjelenik az udvarban, ahol minden fajta otthon, kint és elveszett bontásban látható.',
      'Ha valaki vitatja a számot: nyissa meg a lapját. Minden megálló ott van, a sztornózott áthúzva, nem törölve. Küldjön kimutatást erről a hónapról, a múlt hónapról vagy az egész időszakról: mennyi volt nála az elején, mi mozgott, és mennyi maradt a végén. A saját jegyzetei kimaradnak.',
      'Így számoljuk a várakozást: a visszahozott láda először a legrégebbi szállításból vonódik le. Tizennégy kiment novemberben, hat visszajött: nyolc november óta van kint.',
      'Telepítés előtt jó tudni. A könyv csak ezen a telefonon van, megőrzéshez biztonsági mentéssel és CSV-vel, és térerő nélkül a hűtőkamrában is működik. Két sofőr két telefonnal két könyvet vezet. Feljegyezheti, mennyit ér Önnek egy láda, de a Crateback nem kezel betétdíjat és számlát. Ingyenes, az emlékeztetők pedig ki vannak kapcsolva, amíg nem engedélyezi. Semmit sem küld: nincs fiók, nincs reklám, nincs statisztika. Az alkalmazás képernyői angol nyelvűek.',
    ),
  },
  ro: {
    title: 'Crateback: evidență navete',
    subtitle: 'Navete returnabile pe client',
    promoText:
      'Navete de lapte, lăzi de pâine, keguri: vezi la cine stau și de când. Numeri la ușă, trimiți bonul și recuperezi întâi pe cele mai vechi.',
    keywords: ['ambalaje', 'livrare', 'lactate', 'brutărie', 'angro', 'traseu', 'keg', 'paleți', 'băuturi'],
    description: text(
      'La rampă: deschizi Crateback și traseul e în ordinea care contează, întâi clientul cu cele mai vechi navete. O stivă de bare lângă fiecare nume arată cât stă acolo. Cine a depășit limita ta de așteptare are trecut numărul de zile.',
      'La ușă: două căsuțe pentru fiecare tip de navetă. Plecate, întoarse. O atingere înseamnă o navetă, apăsarea lungă deschide tastatura numerică, iar „Same as last” repetă livrarea anterioară. Înainte să înregistrezi, bonul îți arată unde ajunge clientul: are 14, va avea 17. Dacă vrea în scris, trimiți acea oprire ca mesaj text.',
      'Când o navetă s-a dus definitiv: o treci la pierdute. Iese din soldul clientului și apare în curte, unde fiecare tip e împărțit în acasă, plecate și pierdute.',
      'Când cineva contestă numărul: îi deschizi fișa. Fiecare oprire e acolo, iar una anulată apare tăiată, nu ștearsă. Trimiți un extras pentru luna aceasta, luna trecută sau tot istoricul: ce avea la început, ce s-a mișcat și ce avea la sfârșit. Notele tale private nu apar.',
      'Cum se numără așteptarea: o navetă întoarsă se scade mai întâi din cea mai veche livrare. Paisprezece plecate în noiembrie și șase întoarse lasă opt afară din noiembrie.',
      'Bine de știut înainte de instalare. Registrul stă doar pe acest telefon, cu un fișier de rezervă și un CSV pentru păstrare, și merge în depozitul frigorific fără semnal. Doi șoferi cu două telefoane țin două registre. Poți nota cât valorează o navetă pentru tine, dar Crateback nu se ocupă de garanții sau facturi. E gratuit, iar mementourile sunt oprite până spui da. Nu trimite nimic: fără cont, fără reclame, fără statistici. Ecranele aplicației sunt în engleză.',
    ),
  },
  hr: {
    title: 'Crateback: evidencija gajbi',
    subtitle: 'Povratne gajbe po kupcu',
    promoText:
      'Gajbe za mlijeko, košare za kruh, bačve: znajte kod koga stoje i otkad. Prebrojite na vratima, pošaljite listić i najprije pokupite najstarije.',
    keywords: ['ambalaža', 'dostava', 'mljekara', 'pekara', 'veleprodaja', 'ruta', 'bačva', 'paleta', 'piće'],
    description: text(
      'Na rampi: otvorite Crateback i ruta je poredana kako treba, prvi je kupac s najstarijim gajbama. Stupac crtica uz svako ime pokazuje koliko ondje stoji. Tko je prešao vaš rok čekanja, uz njega piše broj dana.',
      'Na vratima: dva polja za svaku vrstu gajbe. Van, natrag. Jedan dodir je jedna gajba, dugi pritisak otvara brojčanu tipkovnicu, a „Same as last” ponavlja prethodnu dostavu. Prije knjiženja listić pokazuje na čemu kupac ostaje: ima 14, imat će 17. Ako želi pisani trag, pošaljite to jedno stajanje kao SMS.',
      'Kad gajba nestane zauvijek: upišite je kao izgubljenu. Izlazi iz stanja kupca i pojavljuje se u dvorištu, gdje je svaka vrsta podijeljena na doma, vani i izgubljene.',
      'Kad netko ospori broj: otvorite njegovu karticu. Tu je svako stajanje, a stornirano je prekriženo, ne izbrisano. Pošaljite izvod za ovaj mjesec, prošli mjesec ili sve dosad: što je imao na početku, što se kretalo i što je imao na kraju. Vaše privatne bilješke nisu uključene.',
      'Kako se broji čekanje: vraćena gajba najprije se oduzima od najstarije dostave. Četrnaest izdanih u studenome i šest vraćenih ostavlja osam vani od studenoga.',
      'Dobro je znati prije instaliranja. Knjiga je samo na ovom telefonu, uz datoteku sigurnosne kopije i CSV za čuvanje, i radi u hladnjači bez signala. Dva vozača s dva telefona vode dvije knjige. Možete zabilježiti koliko vam gajba vrijedi, ali Crateback ne vodi kaucije ni račune. Besplatan je, a podsjetnici su isključeni dok ne pristanete. Ne šalje ništa: bez računa, bez oglasa, bez statistike. Zasloni aplikacije su na engleskom.',
    ),
  },
  ca: {
    title: 'Crateback: control de caixes',
    subtitle: 'Caixes retornables per client',
    promoText:
      'Caixes de llet, safates de pa, barrils: sàpigues qui els té i des de quan. Compta a la porta, envia l’albarà i recull primer els més antics.',
    keywords: ['envasos', 'repartiment', 'lactis', 'fleca', 'majorista', 'ruta', 'barril', 'palet', 'begudes'],
    description: text(
      'Al moll de càrrega: obre Crateback i la ruta surt en l’ordre que importa, primer el client amb les caixes més antigues. Una pila de barres al costat de cada nom mostra quantes n’hi ha. Qui supera el teu límit d’espera porta el nombre de dies.',
      'A la porta: dues caselles per a cada mena de caixa. Surten, tornen. Un toc és una caixa, una pulsació llarga obre el teclat numèric i «Same as last» repeteix el lliurament anterior. Abans d’anotar, l’albarà diu com queda el client: en té 14, en tindrà 17. Si ho vol per escrit, envia aquella parada com a missatge de text.',
      'Quan una caixa s’ha perdut del tot: compta-la com a perduda. Surt del saldo del client i apareix al magatzem, on cada mena de caixa es divideix entre a casa, fora i perdudes.',
      'Quan algú discuteix la xifra: obre la seva fitxa. Hi són totes les parades, i una d’anul·lada apareix ratllada en lloc d’esborrada. Envia un extracte d’aquest mes, del mes passat o de tot fins ara: què tenia al principi, els moviments i què tenia al final. Les teves notes privades en queden fora.',
      'Com es compta l’espera: una caixa retornada es descompta primer del lliurament més antic. Catorze de lliurades al novembre i sis de tornades en deixen vuit fora des del novembre.',
      'Convé saber-ho abans d’instal·lar. El llibre viu només en aquest telèfon, amb un fitxer de còpia de seguretat i un CSV per guardar-lo, i funciona en una cambra frigorífica sense cobertura. Dos repartidors amb dos telèfons porten dos llibres. Pots anotar què val una caixa per a tu, però Crateback no gestiona fiances ni factures. És gratuït i els recordatoris estan desactivats fins que diguis que sí. No envia res: sense compte, sense publicitat, sense estadístiques. Les pantalles de l’app són en anglès.',
    ),
  },
  el: {
    title: 'Crateback: μέτρημα τελάρων',
    subtitle: 'Επιστρεφόμενα ανά πελάτη',
    promoText:
      'Τελάρα γάλακτος, κασόνια ψωμιού, βαρέλια: δείτε ποιος τα έχει και από πότε. Μετρήστε στην πόρτα, στείλτε το δελτίο, μαζέψτε πρώτα τα παλιότερα.',
    keywords: ['διανομή', 'γάλα', 'αρτοποιείο', 'χονδρική', 'βαρέλι', 'παλέτα'],
    description: text(
      'Στη ράμπα: ανοίγετε το Crateback και το δρομολόγιο είναι με τη σειρά που μετράει, πρώτος ο πελάτης με τα παλιότερα τελάρα. Μια στήλη από μπάρες δίπλα σε κάθε όνομα δείχνει πόσα βρίσκονται εκεί. Όποιος ξεπέρασε το όριο αναμονής σας εμφανίζεται με τον αριθμό ημερών.',
      'Στην πόρτα: δύο πεδία για κάθε είδος τελάρου. Βγήκαν, γύρισαν. Ένα άγγιγμα είναι ένα τελάρο, το παρατεταμένο πάτημα ανοίγει αριθμητικό πληκτρολόγιο και το «Same as last» επαναλαμβάνει την προηγούμενη παράδοση. Πριν καταχωρίσετε, το δελτίο δείχνει πού μένει ο πελάτης: έχει 14, θα έχει 17. Αν το θέλει γραπτά, στείλτε αυτή τη στάση ως μήνυμα κειμένου.',
      'Όταν ένα τελάρο χάθηκε οριστικά: μετρήστε το ως χαμένο. Φεύγει από το υπόλοιπο του πελάτη και εμφανίζεται στην αυλή, όπου κάθε είδος χωρίζεται σε στην έδρα, έξω και χαμένα.',
      'Όταν κάποιος αμφισβητεί τον αριθμό: ανοίξτε την καρτέλα του. Κάθε στάση είναι εκεί, και μια ακυρωμένη φαίνεται διαγραμμένη με γραμμή αντί να σβήνεται. Στείλτε κατάσταση για αυτόν τον μήνα, τον προηγούμενο ή όλο το διάστημα: τι είχε στην αρχή, τι κινήθηκε, τι είχε στο τέλος. Οι ιδιωτικές σας σημειώσεις δεν περιλαμβάνονται.',
      'Πώς μετριέται η αναμονή: ένα τελάρο που επιστρέφει αφαιρείται πρώτα από την παλιότερη παράδοση. Δεκατέσσερα έξω τον Νοέμβριο και έξι πίσω αφήνουν οκτώ έξω από τον Νοέμβριο.',
      'Καλό να ξέρετε πριν την εγκατάσταση. Το βιβλίο μένει μόνο σε αυτό το τηλέφωνο, με αρχείο αντιγράφου ασφαλείας και CSV για φύλαξη, και δουλεύει σε ψυκτικό θάλαμο χωρίς σήμα. Δύο οδηγοί με δύο τηλέφωνα κρατούν δύο βιβλία. Μπορείτε να σημειώσετε πόσο αξίζει για εσάς ένα τελάρο, αλλά το Crateback δεν διαχειρίζεται εγγυήσεις ή τιμολόγια. Είναι δωρεάν και οι υπενθυμίσεις μένουν κλειστές μέχρι να πείτε ναι. Δεν στέλνει τίποτα: χωρίς λογαριασμό, χωρίς διαφημίσεις, χωρίς στατιστικά. Οι οθόνες της εφαρμογής είναι στα αγγλικά.',
    ),
  },
  ru: {
    title: 'Crateback: учёт ящиков',
    subtitle: 'Возвратная тара по клиентам',
    promoText:
      'Молочные ящики, хлебные лотки, кеги: видно, у кого они стоят и с какого дня. Посчитайте у двери, отправьте квиток, забирайте самые старые первыми.',
    keywords: ['доставка', 'молоко', 'пекарня', 'опт', 'маршрут', 'кега', 'поддон'],
    description: text(
      'На погрузке: откройте Crateback — маршрут уже в нужном порядке, первым клиент с самыми старыми ящиками. Стопка полосок рядом с именем показывает, сколько там стоит. У тех, кто превысил ваш срок ожидания, указано число дней.',
      'У двери: два поля на каждый вид ящика. Отдали, вернули. Одно касание — один ящик, долгое нажатие открывает цифровую клавиатуру, а «Same as last» повторяет прошлую поставку. Перед записью квиток показывает, что будет у клиента: есть 14, станет 17. Нужно письменно — отправьте эту остановку текстовым сообщением.',
      'Если ящик пропал окончательно: запишите его как утерянный. Он уходит с остатка клиента и появляется во дворе, где каждый вид тары разделён на у себя, у клиентов и утерянные.',
      'Если с числом спорят: откройте карточку клиента. Там все остановки, а аннулированная зачёркнута, а не стёрта. Отправьте выписку за этот месяц, прошлый месяц или за всё время: что было в начале, что двигалось и что осталось в конце. Ваши личные заметки в неё не входят.',
      'Как считается ожидание: возвращённый ящик списывается сначала с самой старой поставки. Четырнадцать отдано в ноябре, шесть вернулось — восемь на руках с ноября.',
      'Полезно знать до установки. Книга хранится только в этом телефоне, для сохранности есть файл резервной копии и CSV, и всё работает в холодном складе без связи. Два водителя с двумя телефонами ведут две книги. Можно записать, сколько ящик стоит для вас, но залогами и счетами Crateback не занимается. Приложение бесплатное, напоминания выключены, пока вы не согласитесь. Оно ничего не отправляет: ни аккаунта, ни рекламы, ни статистики. Экраны приложения на английском языке.',
    ),
  },
  uk: {
    title: 'Crateback: облік ящиків',
    subtitle: 'Зворотна тара по клієнтах',
    promoText:
      'Молочні ящики, хлібні лотки, кеги: видно, у кого вони стоять і відколи. Порахуйте біля дверей, надішліть квиток і спершу забирайте найстаріші.',
    keywords: ['доставка', 'молоко', 'пекарня', 'опт', 'маршрут', 'кега', 'піддон'],
    description: text(
      'На завантаженні: відкрийте Crateback — маршрут уже в потрібному порядку, першим клієнт із найстарішими ящиками. Стовпчик смужок біля назви показує, скільки там стоїть. У тих, хто перевищив ваш строк очікування, вказано кількість днів.',
      'Біля дверей: два поля на кожен вид ящика. Віддали, повернули. Один дотик — один ящик, довге натискання відкриває цифрову клавіатуру, а «Same as last» повторює попередню поставку. Перед записом квиток показує, що буде в клієнта: є 14, стане 17. Треба письмово — надішліть цю зупинку текстовим повідомленням.',
      'Якщо ящик зник остаточно: запишіть його як втрачений. Він зникає з залишку клієнта й з’являється у дворі, де кожен вид тари поділено на в себе, у клієнтів і втрачені.',
      'Якщо кількість заперечують: відкрийте картку клієнта. Там усі зупинки, а скасована перекреслена, а не стерта. Надішліть виписку за цей місяць, минулий місяць або за весь час: що було на початку, що рухалося і що лишилося наприкінці. Ваші особисті нотатки до неї не входять.',
      'Як рахується очікування: повернений ящик списується спершу з найстарішої поставки. Чотирнадцять віддано в листопаді, шість повернулося — вісім на руках із листопада.',
      'Корисно знати до встановлення. Книга зберігається лише в цьому телефоні, для надійності є файл резервної копії та CSV, і все працює в холодному складі без зв’язку. Два водії з двома телефонами ведуть дві книги. Можна записати, скільки ящик вартий для вас, але заставами й рахунками Crateback не займається. Застосунок безкоштовний, нагадування вимкнені, доки ви не погодитеся. Він нічого не надсилає: без облікового запису, без реклами, без статистики. Екрани застосунку англійською мовою.',
    ),
  },
  tr: {
    title: 'Crateback: kasa takibi',
    subtitle: 'Müşteri bazında iade kasalar',
    promoText:
      'Süt kasası, ekmek kasası, fıçı: kimde durduğunu ve ne zamandan beri olduğunu bilin. Kapıda sayın, fişi gönderin, en eskileri önce toplayın.',
    keywords: ['depozitolu', 'teslimat', 'süt', 'fırın', 'toptan', 'dağıtım', 'fıçı', 'palet', 'içecek'],
    description: text(
      'Yükleme rampasında: Crateback’i açın, tur önemli olan sırayla karşınızda; kasaları en eski olan müşteri en üstte. Her adın yanındaki çubuk yığını orada ne kadar kasa durduğunu gösterir. Bekleme sınırınızı aşanların yanında gün sayısı yazar.',
      'Kapıda: her kasa türü için iki kutu. Giden, dönen. Bir dokunuş bir kasadır, uzun basınca sayı tuşları açılır, “Same as last” önceki teslimatı tekrarlar. Kaydetmeden önce fiş müşterinin durumunu söyler: elinde 14 var, 17 olacak. Yazılı isterse o durağı kısa mesaj olarak gönderin.',
      'Bir kasa tamamen gittiyse: kayıp sayın. Müşterinin bakiyesinden çıkar ve avluda görünür; orada her kasa türü içeride, dışarıda ve kayıp olarak ayrılır.',
      'Biri sayıya itiraz ederse: kartını açın. Her durak oradadır; iptal edilen silinmez, üstü çizilir. Bu ay, geçen ay veya bugüne kadarki her şey için döküm gönderin: başta elinde ne vardı, ne hareket etti, sonda ne kaldı. Özel notlarınız eklenmez.',
      'Bekleme nasıl sayılır: dönen kasa önce en eski teslimattan düşülür. Kasımda on dört giden ve altı dönen, kasımdan beri dışarıda duran sekiz kasa bırakır.',
      'Kurmadan önce bilmeniz iyi olur. Defter yalnızca bu telefonda durur, saklamak için yedek dosyası ve CSV vardır, çekmeyen soğuk depoda da çalışır. İki telefonlu iki şoför iki ayrı defter tutar. Bir kasanın sizin için değerini not edebilirsiniz ama Crateback depozito veya fatura işlemez. Ücretsizdir, hatırlatmalar siz onay verene kadar kapalıdır. Hiçbir şey göndermez: hesap yok, reklam yok, istatistik yok. Uygulamanın ekranları İngilizcedir.',
    ),
  },
  'ar-SA': {
    title: 'Crateback: تتبع الصناديق',
    subtitle: 'الصناديق المرتجعة لكل عميل',
    promoText:
      'صناديق الحليب وأقفاص الخبز والبراميل: اعرف عند من هي ومنذ متى. عُدّها عند الباب، أرسل القسيمة، واسترجع الأقدم أولاً.',
    keywords: ['توصيل', 'ألبان', 'مخبز', 'جملة', 'برميل', 'طبلية', 'مشروبات'],
    description: text(
      'عند رصيف التحميل: افتح Crateback لتجد جولتك بالترتيب المهم، العميل صاحب أقدم الصناديق أولاً. تظهر بجانب كل اسم أعمدة تبيّن كم صندوقاً لديه. ومن تجاوز مهلة الانتظار التي حددتها يظهر معه عدد الأيام.',
      'عند الباب: خانتان لكل نوع من الصناديق، خرج وعاد. اللمسة الواحدة صندوق واحد، والضغط المطوّل يفتح لوحة الأرقام، و«Same as last» يكرر التسليم السابق. قبل التسجيل تخبرك القسيمة بما سيصبح عليه العميل: لديه 14 وسيصبح 17. وإن أراده مكتوباً، أرسل هذه الزيارة رسالةً نصية.',
      'حين يضيع صندوق نهائياً: احسبه مفقوداً. يخرج من رصيد العميل ويظهر في الساحة، حيث يُقسَّم كل نوع إلى: عندك، في الخارج، مفقود.',
      'حين يعترض أحدهم على العدد: افتح بطاقته. كل زيارة مسجلة، والملغاة يُشطب عليها ولا تُمحى. أرسل كشفاً لهذا الشهر أو الشهر الماضي أو كل ما سبق: ما كان لديه في البداية، وما تحرك، وما بقي في النهاية. ملاحظاتك الخاصة لا تُضمَّن.',
      'كيف يُحسب الانتظار: الصندوق المرتجع يُخصم من أقدم تسليم أولاً. أربعة عشر خرجت في نوفمبر وعادت ستة، فتبقى ثمانية في الخارج منذ نوفمبر.',
      'يحسن أن تعرف قبل التثبيت. الدفتر محفوظ على هذا الهاتف وحده، مع ملف نسخة احتياطية وملف CSV للاحتفاظ به، ويعمل في غرفة التبريد بلا شبكة. سائقان بهاتفين يعني دفترين منفصلين. يمكنك تدوين قيمة الصندوق عندك، لكن Crateback لا يتعامل مع التأمينات أو الفواتير. التطبيق مجاني، والتذكيرات متوقفة حتى توافق. لا يرسل شيئاً: لا حساب ولا إعلانات ولا إحصاءات. شاشات التطبيق باللغة الإنجليزية.',
    ),
  },
  he: {
    title: 'Crateback: מעקב ארגזים',
    subtitle: 'ארגזים להחזרה לפי לקוח',
    promoText:
      'ארגזי חלב, מגשי לחם, חביות: לדעת אצל מי הם עומדים ומאז מתי. סופרים בדלת, שולחים את התעודה ואוספים קודם את הישנים ביותר.',
    keywords: ['חלוקה', 'מחלבה', 'מאפייה', 'סיטונאות', 'קו', 'חבית', 'משטח', 'משקאות'],
    description: text(
      'ברציף ההעמסה: פותחים את Crateback והסבב מסודר לפי מה שחשוב, הלקוח עם הארגזים הישנים ביותר ראשון. ערימת פסים ליד כל שם מראה כמה עומד שם. מי שעבר את מגבלת ההמתנה שלכם מוצג עם מספר הימים.',
      'בדלת: שתי תיבות לכל סוג ארגז. יצאו, חזרו. נגיעה אחת היא ארגז אחד, לחיצה ארוכה פותחת לוח מספרים, ו־“Same as last” חוזר על האספקה הקודמת. לפני הרישום התעודה מראה איפה הלקוח יעמוד: מחזיק 14, יחזיק 17. אם הוא רוצה את זה בכתב, שולחים את העצירה הזאת בהודעת טקסט.',
      'כשארגז אבד לתמיד: סופרים אותו כאבוד. הוא יורד מהיתרה של הלקוח ומופיע בחצר, שם כל סוג ארגז מחולק לאצלנו, בחוץ ואבודים.',
      'כשמישהו חולק על המספר: פותחים את הכרטיס שלו. כל עצירה נמצאת שם, ועצירה שבוטלה מסומנת בקו ולא נמחקת. שולחים דוח לחודש הזה, לחודש שעבר או לכל התקופה: מה היה לו בהתחלה, מה זז ומה נשאר בסוף. ההערות הפרטיות שלכם לא נכללות.',
      'איך נספרת ההמתנה: ארגז שחזר יורד קודם מהאספקה הישנה ביותר. ארבעה־עשר שיצאו בנובמבר ושישה שחזרו משאירים שמונה בחוץ מאז נובמבר.',
      'כדאי לדעת לפני ההתקנה. הפנקס נמצא רק בטלפון הזה, עם קובץ גיבוי ו־CSV לשמירה, והוא עובד בחדר קירור בלי קליטה. שני נהגים עם שני טלפונים מנהלים שני פנקסים. אפשר לרשום כמה ארגז שווה לכם, אבל Crateback לא מטפל בפיקדונות או בחשבוניות. האפליקציה חינמית, והתזכורות כבויות עד שתאשרו. היא לא שולחת כלום: בלי חשבון, בלי פרסומות, בלי סטטיסטיקה. מסכי האפליקציה באנגלית.',
    ),
  },
  hi: {
    title: 'Crateback: क्रेट हिसाब',
    subtitle: 'ग्राहकवार लौटने वाले क्रेट',
    promoText:
      'दूध के क्रेट, ब्रेड की ट्रे, केग: जानें किसके पास हैं और कब से। दरवाज़े पर गिनें, पर्ची भेजें, सबसे पुराने पहले वापस लें।',
    keywords: ['डिलीवरी', 'डेयरी', 'बेकरी', 'थोक', 'ट्रे', 'केग'],
    description: text(
      'लोडिंग के समय: Crateback खोलें और आपका फेरा सही क्रम में दिखता है, सबसे पुराने क्रेट वाला ग्राहक सबसे ऊपर। हर नाम के पास बनी पट्टियाँ बताती हैं कि वहाँ कितने क्रेट पड़े हैं। जो आपकी तय प्रतीक्षा सीमा पार कर चुका है, उसके साथ दिनों की संख्या दिखती है।',
      'दरवाज़े पर: हर तरह के क्रेट के लिए दो खाने। दिए, लौटे। एक टच यानी एक क्रेट, देर तक दबाने पर अंक पैड खुलता है, और “Same as last” पिछली डिलीवरी दोहराता है। दर्ज करने से पहले पर्ची बताती है कि ग्राहक के पास क्या रहेगा: अभी 14, होंगे 17। अगर उन्हें लिखित में चाहिए, तो उस एक स्टॉप को टेक्स्ट संदेश से भेजें।',
      'जब क्रेट हमेशा के लिए चला जाए: उसे खोया हुआ गिनें। वह ग्राहक के हिसाब से हट जाता है और यार्ड में दिखता है, जहाँ हर तरह के क्रेट घर पर, बाहर और खोए हुए में बँटे होते हैं।',
      'जब कोई गिनती पर सवाल करे: उसका खाता खोलें। हर स्टॉप वहाँ है, और रद्द किया गया स्टॉप मिटाने के बजाय कटा हुआ दिखता है। इस महीने, पिछले महीने या अब तक का विवरण भेजें: शुरू में कितने थे, क्या आया-गया, और अंत में कितने रहे। आपके निजी नोट शामिल नहीं होते।',
      'प्रतीक्षा कैसे गिनी जाती है: लौटा हुआ क्रेट पहले सबसे पुरानी डिलीवरी से घटता है। नवंबर में चौदह दिए और छह लौटे, तो आठ नवंबर से बाहर हैं।',
      'इंस्टॉल करने से पहले जान लें। हिसाब सिर्फ़ इसी फ़ोन में रहता है, सुरक्षित रखने के लिए बैकअप फ़ाइल और CSV के साथ, और बिना सिग्नल वाले कोल्ड स्टोर में भी काम करता है। दो फ़ोन वाले दो ड्राइवर दो अलग हिसाब रखते हैं। आप लिख सकते हैं कि एक क्रेट की आपके लिए क्या कीमत है, पर Crateback जमा राशि या बिल नहीं संभालता। यह मुफ़्त है, और रिमाइंडर आपके हाँ कहने तक बंद रहते हैं। यह कुछ नहीं भेजता: न खाता, न विज्ञापन, न आँकड़े। ऐप की स्क्रीन अंग्रेज़ी में हैं।',
    ),
  },
  th: {
    title: 'Crateback: นับลังหมุนเวียน',
    subtitle: 'ลังคืนได้ แยกตามลูกค้า',
    promoText:
      'ลังนม ถาดขนมปัง ถังเคก รู้ว่าค้างอยู่ที่ร้านไหนและตั้งแต่เมื่อไร นับที่หน้าร้าน ส่งใบสรุป แล้วเก็บของเก่าสุดก่อน',
    keywords: ['ส่งของ', 'นมสด', 'เบเกอรี่', 'ขายส่ง', 'พาเลท'],
    description: text(
      'ตอนขึ้นของ: เปิด Crateback แล้วรอบส่งจะเรียงตามลำดับที่สำคัญ ลูกค้าที่มีลังค้างนานที่สุดอยู่บนสุด แถบที่ซ้อนกันข้างชื่อบอกว่ามีลังอยู่ที่นั่นเท่าไร รายที่เกินระยะรอที่คุณตั้งไว้จะแสดงจำนวนวัน',
      'ที่หน้าร้าน: ลังแต่ละชนิดมีสองช่อง ส่งออกและรับคืน แตะหนึ่งครั้งคือหนึ่งลัง กดค้างเพื่อเปิดแป้นตัวเลข และปุ่ม “Same as last” ทำซ้ำรอบส่งครั้งก่อน ก่อนบันทึก ใบสรุปจะบอกยอดของลูกค้า: มีอยู่ 14 จะเป็น 17 ถ้าลูกค้าอยากได้เป็นลายลักษณ์อักษร ส่งยอดจุดนั้นเป็นข้อความได้',
      'เมื่อลังหายไปแน่แล้ว: นับเป็นลังสูญหาย ยอดจะหักออกจากลูกค้าและไปแสดงในหน้าลาน ซึ่งแยกลังแต่ละชนิดเป็นอยู่กับเรา อยู่ข้างนอก และสูญหาย',
      'เมื่อมีคนแย้งตัวเลข: เปิดบัตรของลูกค้า ทุกจุดส่งอยู่ครบ รายการที่ยกเลิกจะถูกขีดฆ่าแทนการลบ ส่งใบแจ้งยอดของเดือนนี้ เดือนก่อน หรือทั้งหมดได้ มียอดต้นงวด รายการเคลื่อนไหว และยอดปลายงวด โดยไม่รวมบันทึกส่วนตัวของคุณ',
      'วิธีนับระยะรอ: ลังที่คืนมาจะตัดจากรอบส่งที่เก่าสุดก่อน ส่งออกสิบสี่ใบในเดือนพฤศจิกายน คืนมาหกใบ เหลือแปดใบที่ค้างตั้งแต่พฤศจิกายน',
      'ควรรู้ก่อนติดตั้ง สมุดบัญชีอยู่ในโทรศัพท์เครื่องนี้เครื่องเดียว มีไฟล์สำรองและ CSV ไว้เก็บรักษา ใช้ได้แม้ในห้องเย็นที่ไม่มีสัญญาณ คนขับสองคนใช้สองเครื่องก็เป็นสองเล่ม คุณจดมูลค่าของลังไว้ได้ แต่ Crateback ไม่จัดการเงินมัดจำหรือใบแจ้งหนี้ ใช้ฟรี และการแจ้งเตือนจะปิดไว้จนกว่าคุณจะอนุญาต แอปไม่ส่งข้อมูลใดๆ ออกไป: ไม่มีบัญชี ไม่มีโฆษณา ไม่มีสถิติ หน้าจอในแอปเป็นภาษาอังกฤษ',
    ),
  },
  vi: {
    title: 'Crateback: Theo dõi két',
    subtitle: 'Két luân chuyển theo khách',
    promoText:
      'Két sữa, khay bánh mì, bom bia: biết đang nằm ở quán nào và từ bao giờ. Đếm tại cửa, gửi phiếu, thu két lâu nhất trước.',
    keywords: ['vỏ chai', 'giao hàng', 'sữa', 'lò bánh', 'bán sỉ', 'tuyến', 'bom bia', 'pallet'],
    description: text(
      'Lúc lên hàng: mở Crateback là tuyến giao đã xếp đúng thứ tự cần thiết, khách giữ két lâu nhất đứng đầu. Chồng vạch cạnh mỗi tên cho thấy đang đọng bao nhiêu ở đó. Ai quá hạn chờ bạn đặt sẽ hiện kèm số ngày.',
      'Tại cửa: mỗi loại két có hai ô. Giao ra, thu về. Chạm một lần là một két, nhấn giữ để mở bàn phím số, còn “Same as last” lặp lại lần giao trước. Trước khi ghi sổ, phiếu cho biết khách sẽ còn bao nhiêu: đang giữ 14, sẽ giữ 17. Nếu khách muốn có chữ, gửi riêng điểm giao đó bằng tin nhắn.',
      'Khi két mất hẳn: tính là thất lạc. Két được trừ khỏi số dư của khách và hiện ở bãi, nơi mỗi loại két được chia thành ở nhà, đang ở ngoài và thất lạc.',
      'Khi có người thắc mắc con số: mở phiếu theo dõi của họ. Mọi điểm giao đều còn đó, lần bị hủy được gạch ngang chứ không xóa. Gửi bảng kê tháng này, tháng trước hoặc toàn bộ: đầu kỳ giữ bao nhiêu, đã ra vào thế nào, cuối kỳ còn bao nhiêu. Ghi chú riêng của bạn không được gửi kèm.',
      'Cách tính thời gian chờ: két trả về được trừ vào lần giao cũ nhất trước. Giao mười bốn két trong tháng 11, thu về sáu, còn tám két ở ngoài từ tháng 11.',
      'Nên biết trước khi cài. Sổ chỉ nằm trên chiếc điện thoại này, có tệp sao lưu và CSV để giữ an toàn, và vẫn chạy trong kho lạnh không sóng. Hai tài xế với hai điện thoại là hai sổ riêng. Bạn có thể ghi giá trị một két đối với mình, nhưng Crateback không quản lý tiền cọc hay hóa đơn. Ứng dụng miễn phí, lời nhắc tắt cho đến khi bạn đồng ý. Không gửi đi gì cả: không tài khoản, không quảng cáo, không thống kê. Giao diện ứng dụng bằng tiếng Anh.',
    ),
  },
  id: {
    title: 'Crateback: Catat Krat',
    subtitle: 'Krat kembali per pelanggan',
    promoText:
      'Krat susu, nampan roti, tong: tahu ada di pintu siapa dan sejak kapan. Hitung di depan pintu, kirim slipnya, tarik yang paling lama dulu.',
    keywords: ['kemasan', 'pengiriman', 'susu', 'toko roti', 'grosir', 'rute', 'galon', 'palet', 'minuman'],
    description: text(
      'Di tempat muat: buka Crateback dan rute sudah tersusun sesuai yang penting, pelanggan dengan krat terlama di urutan teratas. Tumpukan garis di samping tiap nama menunjukkan berapa yang tertahan di sana. Yang melewati batas tunggu Anda diberi jumlah harinya.',
      'Di depan pintu: dua kotak untuk tiap jenis krat. Keluar, kembali. Satu sentuhan satu krat, tekan lama memunculkan tombol angka, dan “Same as last” mengulang kiriman sebelumnya. Sebelum dicatat, slip menunjukkan posisi pelanggan: memegang 14, akan menjadi 17. Kalau minta tertulis, kirim satu kunjungan itu sebagai pesan teks.',
      'Kalau krat sudah benar-benar hilang: hitung sebagai hilang. Krat keluar dari saldo pelanggan dan muncul di gudang, tempat tiap jenis krat dibagi menjadi di tempat, di luar dan hilang.',
      'Kalau ada yang membantah angkanya: buka kartunya. Semua kunjungan ada, dan yang dibatalkan dicoret, bukan dihapus. Kirim rekap bulan ini, bulan lalu atau semuanya: yang dipegang di awal, pergerakannya, dan yang dipegang di akhir. Catatan pribadi Anda tidak disertakan.',
      'Cara menghitung lama tunggu: krat yang kembali dipotong dari kiriman terlama dulu. Empat belas keluar pada November dan enam kembali menyisakan delapan yang di luar sejak November.',
      'Perlu diketahui sebelum memasang. Buku ini hanya ada di ponsel ini, dengan berkas cadangan dan CSV untuk disimpan, dan tetap jalan di ruang pendingin tanpa sinyal. Dua sopir dengan dua ponsel punya dua buku. Anda bisa mencatat nilai satu krat bagi Anda, tetapi Crateback tidak mengurus deposit atau tagihan. Gratis, dan pengingat mati sampai Anda menyetujui. Tidak mengirim apa pun: tanpa akun, tanpa iklan, tanpa statistik. Layar aplikasi berbahasa Inggris.',
    ),
  },
  ms: {
    title: 'Crateback: Jejak Krat',
    subtitle: 'Krat pulangan ikut pelanggan',
    promoText:
      'Krat susu, dulang roti, tong: tahu di kedai siapa ia berada dan sejak bila. Kira di pintu, hantar slip, kutip yang paling lama dahulu.',
    keywords: ['bekas', 'penghantaran', 'tenusu', 'kedai roti', 'borong', 'laluan', 'tong', 'palet'],
    description: text(
      'Di tempat memunggah: buka Crateback dan pusingan sudah disusun mengikut yang penting, pelanggan dengan krat paling lama di atas. Susunan palang di sebelah setiap nama menunjukkan berapa banyak yang ada di situ. Sesiapa yang melepasi had menunggu anda dipaparkan bersama bilangan hari.',
      'Di pintu: dua kotak bagi setiap jenis krat. Keluar, kembali. Satu sentuhan satu krat, tekan lama membuka pad nombor, dan “Same as last” mengulang penghantaran sebelumnya. Sebelum direkodkan, slip menunjukkan kedudukan pelanggan: pegang 14, akan jadi 17. Jika mahu bertulis, hantar satu singgahan itu sebagai mesej teks.',
      'Apabila krat hilang terus: kira sebagai hilang. Ia keluar daripada baki pelanggan dan muncul di kawasan stor, tempat setiap jenis krat dibahagikan kepada di premis, di luar dan hilang.',
      'Apabila ada yang mempertikaikan angka: buka kad mereka. Setiap singgahan ada, dan yang dibatalkan dipalang, bukan dipadam. Hantar penyata bulan ini, bulan lalu atau semuanya setakat ini: apa yang dipegang pada awal, pergerakan, dan baki pada akhir. Nota peribadi anda tidak disertakan.',
      'Cara tempoh menunggu dikira: krat yang dipulangkan ditolak daripada penghantaran paling lama dahulu. Empat belas keluar pada November dan enam kembali meninggalkan lapan yang berada di luar sejak November.',
      'Elok tahu sebelum memasang. Buku ini tersimpan pada telefon ini sahaja, dengan fail sandaran dan CSV untuk disimpan, dan berfungsi di bilik sejuk tanpa isyarat. Dua pemandu dengan dua telefon menyimpan dua buku. Anda boleh catat nilai sebuah krat kepada anda, tetapi Crateback tidak mengurus deposit atau bil. Ia percuma, dan peringatan dimatikan sehingga anda bersetuju. Ia tidak menghantar apa-apa: tiada akaun, tiada iklan, tiada statistik. Skrin aplikasi dalam bahasa Inggeris.',
    ),
  },
  'zh-Hans': {
    title: 'Crateback：周转箱记账',
    subtitle: '按客户记录待回收的箱筐',
    promoText: '牛奶箱、面包筐、啤酒桶：谁家还压着、压了多久，一看就清楚。门口点数，发张小票，最久的先收回。',
    keywords: ['送货', '乳品', '烘焙', '批发', '托盘', '回收', '配送', '台账'],
    description: text(
      '装车时：打开 Crateback，送货线路已按轻重缓急排好，压箱最久的客户排在最前。每个名字旁的条形堆叠显示那里还压着多少。超过你设定天数的客户会标出天数。',
      '到门口：每种箱子两个格，送出、收回。点一下记一个，长按弹出数字键盘，“Same as last”可重复上次的送货。记账前，小票会告诉你结果：现有 14 个，记后 17 个。客户要书面凭据，就把这一站以文字消息发给他。',
      '箱子确实找不回来了：记为丢失。它会从客户余数中扣除，并显示在货场页，那里把每种箱子分为在库、在外和丢失。',
      '有人对数目有异议：打开他的明细。每一次送货都在，作废的记录划线保留而不删除。可发送本月、上月或全部的对账单：期初持有、期间进出、期末持有。你的私人备注不会带出。',
      '天数怎么算：收回的箱子先冲抵最早的一次送货。11 月送出 14 个、收回 6 个，剩下 8 个就是从 11 月起一直在外。',
      '安装前请了解。账本只存在这一部手机上，可用备份文件和 CSV 妥善保存，冷库里没有信号也能用。两位司机用两部手机，就是两本账。你可以记下一个箱子对你值多少钱，但 Crateback 不处理押金或账单。应用免费，提醒默认关闭，经你同意才开启。它不发送任何数据：无需账号，没有广告，没有统计。应用界面为英文。',
    ),
  },
  'zh-Hant': {
    title: 'Crateback：周轉箱記帳',
    subtitle: '依客戶記錄待回收的籃箱',
    promoText: '牛奶籃、麵包箱、啤酒桶：哪家還押著、押了多久，一看就知道。門口點數，傳張單據，最久的先收回。',
    keywords: ['送貨', '乳品', '烘焙', '批發', '棧板', '回收', '配送', '空籃'],
    description: text(
      '裝車時：打開 Crateback，送貨路線已依輕重緩急排好，籃箱押最久的客戶排最前面。每個名稱旁的長條堆疊顯示那裡還押著多少。超過你設定天數的客戶會標出天數。',
      '到門口：每種籃箱兩個格子，送出、收回。點一下記一個，長按叫出數字鍵盤，「Same as last」可重複上次的送貨。記帳前，單據會告訴你結果：目前 14 個，記完 17 個。客戶要書面紀錄，就把這一站以文字訊息傳給他。',
      '籃箱確定拿不回來了：記為遺失。它會從客戶的結餘扣除，並出現在貨場頁，那裡把每種籃箱分成在庫、在外和遺失。',
      '有人對數量有意見：打開他的明細。每一次送貨都在，作廢的紀錄以刪除線保留而不抹除。可傳送本月、上月或全部的對帳單：期初持有、期間進出、期末持有。你的私人備註不會帶出。',
      '天數怎麼算：收回的籃箱先抵最早的一次送貨。11 月送出 14 個、收回 6 個，剩下 8 個就是從 11 月起一直在外。',
      '安裝前請先知道。帳本只存在這一支手機上，可用備份檔和 CSV 妥善保存，冷藏庫沒訊號也能用。兩位司機用兩支手機，就是兩本帳。你可以記下一個籃箱對你值多少錢，但 Crateback 不處理押金或帳單。App 免費，提醒預設關閉，經你同意才開啟。它不傳送任何資料：免帳號、無廣告、無統計。App 畫面為英文。',
    ),
  },
  ja: {
    title: 'Crateback：通い箱の管理',
    subtitle: '得意先ごとの返却待ちを記録',
    promoText: '牛乳ケース、パン箱、樽。どの店にいつから残っているかがわかります。店先で数えて控えを送り、古いものから回収。',
    keywords: ['配達', '牛乳', 'パン屋', '卸売', '番重', '回収', 'コンテナ', '台帳'],
    description: text(
      '積み込み場で：Cratebackを開けば、配達先は大事な順に並んでいます。いちばん古い箱が残る得意先が先頭です。名前の横の積み上がったバーで残数がわかり、設定した待ち日数を超えた先には日数が表示されます。',
      '店先で：箱の種類ごとに「出した」「戻った」の2つの枠。1タップで1箱、長押しでテンキー、「Same as last」で前回と同じ数を入力できます。記帳前に控えが結果を示します（現在14、記帳後17）。書面がほしいと言われたら、その訪問分をテキストで送れます。',
      '箱が戻らないと分かったら紛失として記録します。得意先の残数から外れ、置き場の画面で箱の種類ごとに「手元」「貸出中」「紛失」に分けて表示されます。',
      '数が合わないと言われたら、その得意先の記録を開きます。訪問はすべて残り、取り消した分は削除せず打ち消し線で示します。今月、先月、全期間の明細を送れます。期首の数、出入り、期末の数が載り、あなたの非公開メモは含まれません。',
      '待ち日数の数え方：戻った箱は古い納品分から順に差し引きます。11月に14箱出して6箱戻れば、残り8箱は11月から出ている扱いです。',
      'インストール前に知っておいてください。帳簿はこの1台の中だけにあり、バックアップファイルとCSVで保管できます。電波の届かない冷蔵庫内でも使えます。2人のドライバーが2台使えば帳簿は2冊です。箱1つの参考金額はメモできますが、保証金や請求は扱いません。無料で、通知は許可するまでオフです。何も送信しません。アカウントも広告も統計もありません。アプリの画面表示は英語です。',
    ),
  },
  ko: {
    title: 'Crateback: 회수 상자 장부',
    subtitle: '거래처별 빈 상자 관리',
    promoText: '우유 상자, 빵 트레이, 생맥주 통이 어느 거래처에 언제부터 있는지 확인하세요. 문 앞에서 세고, 전표를 보내고, 오래된 것부터 회수하세요.',
    keywords: ['배송', '유제품', '제과점', '도매', '납품', '케그', '팔레트', '공병'],
    description: text(
      '상차장에서: Crateback을 열면 배송 순회가 중요한 순서로 정렬됩니다. 가장 오래된 상자를 가진 거래처가 맨 위입니다. 이름 옆에 쌓인 막대가 남아 있는 수량을 보여 주고, 정한 대기 기한을 넘긴 곳에는 날짜 수가 표시됩니다.',
      '문 앞에서: 상자 종류마다 두 칸, 나감과 들어옴. 한 번 누르면 한 개, 길게 누르면 숫자판이 열리고, “Same as last”로 지난 배송을 반복합니다. 기록하기 전에 전표가 결과를 알려 줍니다. 지금 14개, 기록 후 17개. 거래처가 글로 받길 원하면 그 방문 건만 문자로 보내세요.',
      '상자를 완전히 잃었다면 분실로 처리하세요. 거래처 잔량에서 빠지고 창고 화면에 나타납니다. 그곳에서는 상자 종류별로 보유, 외부, 분실로 나눠 보여 줍니다.',
      '수량에 이의가 있으면 해당 거래처 기록을 여세요. 모든 방문이 남아 있고, 취소한 건은 지우지 않고 줄을 그어 표시합니다. 이번 달, 지난달, 전체 기간의 내역서를 보낼 수 있습니다. 처음 보유량, 오간 수량, 마지막 보유량이 담기며 개인 메모는 빠집니다.',
      '대기 일수 계산법: 돌려받은 상자는 가장 오래된 배송분부터 차감합니다. 11월에 14개 나가고 6개가 돌아오면, 남은 8개는 11월부터 나가 있는 것입니다.',
      '설치 전에 알아 두세요. 장부는 이 휴대전화 한 대에만 저장되며, 백업 파일과 CSV로 보관할 수 있고, 신호가 없는 냉장 창고에서도 작동합니다. 기사 두 명이 두 대를 쓰면 장부도 두 개입니다. 상자 하나의 가치를 적어 둘 수는 있지만 보증금이나 청구서는 다루지 않습니다. 무료이며, 알림은 동의하기 전까지 꺼져 있습니다. 아무것도 보내지 않습니다. 계정도, 광고도, 통계도 없습니다. 앱 화면은 영어로 되어 있습니다.',
    ),
  },
};

const LOGO="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2096%2096%27%3E%3Cdefs%3E%3CclipPath%20id%3D%27c%27%3E%3Ccircle%20cx%3D%2740%27%20cy%3D%2754%27%20r%3D%2727%27%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cpath%20d%3D%27M14%2088%20L22%2066%20L44%2078%20Z%27%20fill%3D%27%230F4C5C%27%2F%3E%3Ccircle%20cx%3D%2740%27%20cy%3D%2754%27%20r%3D%2727%27%20fill%3D%27%230F4C5C%27%2F%3E%3Cpath%20d%3D%27M92%2074%20L82%2050%20L62%2058%20Z%27%20fill%3D%27%23F4B27A%27%2F%3E%3Ccircle%20cx%3D%2760%27%20cy%3D%2736%27%20r%3D%2725%27%20fill%3D%27%23F4B27A%27%20fill-opacity%3D%27.93%27%2F%3E%3Ccircle%20cx%3D%2760%27%20cy%3D%2736%27%20r%3D%2725%27%20fill%3D%27%23D98B4A%27%20fill-opacity%3D%27.9%27%20clip-path%3D%27url%28%23c%29%27%2F%3E%3C%2Fsvg%3E", AV_PARENT="data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20200%20200'%3E%3Crect%20width%3D'200'%20height%3D'200'%20fill%3D'%23DCEAF2'%2F%3E%3Cpath%20d%3D'M30%20200c0-42%2030-62%2070-62s70%2020%2070%2062z'%20fill%3D'%232A6A92'%2F%3E%3Crect%20x%3D'84'%20y%3D'112'%20width%3D'32'%20height%3D'38'%20rx%3D'14'%20fill%3D'%23E0AC85'%2F%3E%3Ccircle%20cx%3D'100'%20cy%3D'86'%20r%3D'40'%20fill%3D'%23E0AC85'%2F%3E%3Cpath%20d%3D'M58%2084c-4-34%2018-48%2042-48s46%2014%2042%2048c-8-18-20-24-42-24s-34%206-42%2024z'%20fill%3D'%232B2B2B'%2F%3E%3Ccircle%20cx%3D'86'%20cy%3D'88'%20r%3D'4'%20fill%3D'%23222'%2F%3E%3Ccircle%20cx%3D'114'%20cy%3D'88'%20r%3D'4'%20fill%3D'%23222'%2F%3E%3Cpath%20d%3D'M86%20104q14%2012%2028%200'%20stroke%3D'%237a3b2e'%20stroke-width%3D'4'%20fill%3D'none'%20stroke-linecap%3D'round'%2F%3E%3C%2Fsvg%3E", AV_TEEN="data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20200%20200'%3E%3Crect%20width%3D'200'%20height%3D'200'%20fill%3D'%23EDE7FD'%2F%3E%3Cpath%20d%3D'M30%20200c0-42%2030-62%2070-62s70%2020%2070%2062z'%20fill%3D'%230F4C5C'%2F%3E%3Crect%20x%3D'84'%20y%3D'112'%20width%3D'32'%20height%3D'38'%20rx%3D'14'%20fill%3D'%23E8B98F'%2F%3E%3Ccircle%20cx%3D'100'%20cy%3D'86'%20r%3D'40'%20fill%3D'%23E8B98F'%2F%3E%3Cg%20fill%3D'%234A2F22'%3E%3Ccircle%20cx%3D'66'%20cy%3D'64'%20r%3D'16'%2F%3E%3Ccircle%20cx%3D'84'%20cy%3D'50'%20r%3D'17'%2F%3E%3Ccircle%20cx%3D'106'%20cy%3D'47'%20r%3D'17'%2F%3E%3Ccircle%20cx%3D'126'%20cy%3D'56'%20r%3D'16'%2F%3E%3Ccircle%20cx%3D'137'%20cy%3D'72'%20r%3D'12'%2F%3E%3C%2Fg%3E%3Ccircle%20cx%3D'86'%20cy%3D'88'%20r%3D'4'%20fill%3D'%23222'%2F%3E%3Ccircle%20cx%3D'114'%20cy%3D'88'%20r%3D'4'%20fill%3D'%23222'%2F%3E%3Cpath%20d%3D'M86%20104q14%2012%2028%200'%20stroke%3D'%237a3b2e'%20stroke-width%3D'4'%20fill%3D'none'%20stroke-linecap%3D'round'%2F%3E%3C%2Fsvg%3E";
const T = {
  appName:['مساحة أمان','Masahat Aman','Masahat Aman'],
  tagline:['دفتر العلاقة بين الوالد والابن','Le journal parent–ado','The parent–teen journal'],
  home:['الرئيسية','Accueil','Home'], cal:['التقويم','Calendrier','Calendar'], newPost:['تدوين جديد','Nouvelle entrée','New entry'],
  games:['الألعاب','Jeux','Games'], profile:['الملف','Profil','Profile'],
  sos:['لحظة صعبة؟','Moment difficile ?','Hard moment?'], activity:['النشاط','Activité','Activity'],
  phrase:['جملة اليوم','Phrase du jour','Phrase of the day'],
  challenge:['تحدّي اليوم','Défi du jour','Today’s challenge'], breathe:['تنفّس','Respirer','Breathe'],
  gameOfDay:['لعبة اليوم','Jeu du jour','Game of the day'], memory:['ذكرى','Souvenir','Memory'],
  promptQ:['كيف كان يومك مع {0}؟','Comment s’est passée la journée avec {0} ?','How was your day with {0}?'],
  parent:['وليّ الأمر','Parent','Parent'], teen:['الابن','Ado','Teen'],
  today:['اليوم','Aujourd’hui','Today'], yesterday:['أمس','Hier','Yesterday'],
  sayLike:['قل مثلًا','Vous pouvez dire','You could say'], avoid:['تجنّب','À éviter','Avoid'],
  situationFor:['موقف اليوم: {0}','Situation du jour : {0}','Today’s situation: {0}'],
  acceptCh:['سجّلها كلحظة جيدة','Noter comme bon moment','Log as a good moment'],
  specialDay:['يوم مميّز','Jour marquant','Special day'],
  likedLine:['أضفته إلى أيامك المميّزة','Ajouté à vos jours marquants','Added to your special days'],
  myMood:['مزاجي','Mon humeur','My mood'], iReacted:['تصرّفت','Ma réaction','I reacted'], teenTook:['ابني','Mon ado','My teen'],
  good:['لحظات جيدة','Bons moments','Good moments'], note:['ملاحظة','Note','Note'], plan:['طبّقت خطة المختص','Plan du spécialiste appliqué','Specialist plan applied'],
  edit:['تعديل','Modifier','Edit'], del:['حذف','Supprimer','Delete'], cancel:['إلغاء','Annuler','Cancel'],
  delQ:['حذف هذا اليوم نهائيًا؟','Supprimer définitivement cette journée ?','Delete this day for good?'],
  deleted:['تم الحذف','Supprimé','Deleted'], shareSp:['شارك مع المختص','Partager avec le spécialiste','Share with the specialist'],
  copy:['نسخ','Copier','Copy'], copied:['تم النسخ','Copié','Copied'], copyNo:['تعذّر النسخ. حدّد النص وانسخه بيدك.','Copie impossible. Sélectionnez le texte et copiez-le.','Could not copy. Select the text and copy it.'],
  dayHas:['يوم {0} مسجّل من قبل','Le {0} est déjà noté','{0} is already logged'], dayHasS:['ما أضفته الآن لم يُحفظ بعد. ماذا تريد أن تفعل؟','Ce que vous venez d’ajouter n’est pas encore enregistré. Que voulez-vous faire ?','What you just added is not saved yet. What would you like to do?'],
  dayAdd:['أضفه إلى ذلك اليوم','L’ajouter à ce jour-là','Add it to that day'], dayOpen:['افتح ذلك اليوم دونه','Ouvrir ce jour-là sans mon ajout','Open that day without it'], dayStay:['ابقَ في هذا اليوم','Rester sur ce jour','Stay on this day'],
  leaveQ:['لم يُحفظ ما كتبته. أعد المحاولة للخروج.','Texte non enregistré. Recommencez pour quitter.','Your text is not saved. Do it again to leave.'],
  saveNo:['لم يُحفظ: ذاكرة المتصفح ممتلئة.','Non enregistré : la mémoire du navigateur est pleine.','Not saved: the browser’s storage is full.'],
  next:['التالي','Suivant','Next'], publish:['احفظ','Enregistrer','Save'], saved:['تم الحفظ','Enregistré','Saved'],
  posted:['تمت إضافة يومك','Journée ajoutée','Your day was added'],
  q1:['ماذا حدث اليوم؟','Que s’est-il passé aujourd’hui ?','What happened today?'],
  q1ph:['اكتب الموقف كما حدث، بكلماتك. لا يلزم أن يكون مهمًا.','Décrivez la situation avec vos mots. Elle n’a pas besoin d’être importante.','Describe what happened in your own words. It doesn’t have to be big.'],
  q2:['كيف حالك أنت اليوم؟','Comment vous sentez-vous ?','How are you today?'],
  q3a:['كيف تصرّفت أنت؟','Comment avez-vous réagi ?','How did you react?'],
  q3b:['كيف استقبل ابنك الموقف؟','Comment votre ado l’a-t-il pris ?','How did your teen take it?'],
  q4:['لحظات جيدة (حتى ثلاث)','Bons moments (trois max.)','Good moments (up to three)'],
  q4ph:['ولو كانت صغيرة جدًا','Même tout petit','Even a tiny one'],
  noteph:['شيء تريد تذكّره…','Une chose à retenir…','Something to remember…'],
  stepOf:['{0} من {1}','{0} sur {1}','{0} of {1}'],
  month:['الشهر','Mois','Month'], year:['السنة','Année','Year'], toToday:['اليوم','Aujourd’hui','Today'],
  logged:['أيام مسجّلة','jours notés','days logged'], goodN:['لحظات جيدة','bons moments','good moments'], logged1:['يوم مسجّل','jour noté','day logged'], goodN1:['لحظة جيدة','bon moment','good moment'],
  moodMonth:['المزاج هذا الشهر','Humeur du mois','Mood this month'], bestMoments:['أجمل لحظات الشهر','Plus beaux moments du mois','Best moments this month'],
  noMonth:['لا توجد أيام مسجّلة في هذا الشهر بعد.','Aucune journée notée ce mois-ci.','No days logged this month yet.'],
  yearStat:[{one:'يوم واحد مسجّل من {1}',two:'يومان مسجّلان من {1}',few:'{0} أيام مسجّلة من {1}',many:'{0} يومًا مسجّلًا من {1}',other:'{0} يوم مسجّل من {1}'},{one:'{0} jour noté sur {1}',other:'{0} jours notés sur {1}'},'{0} of {1} days logged'],
  legendEmpty:['فارغ','Vide','Empty'],
  points:['نقطة','points','points'], ptsPlus:[{one:'+نقطة واحدة',two:'+نقطتان',few:'+{0} نقاط',many:'+{0} نقطة'},'+{0} points',{one:'+{0} point',other:'+{0} points'}],
  bioDefault:['دفتر علاقتنا السنوي — خطوة صغيرة كل يوم.','Notre journal de l’année — un petit pas chaque jour.','Our yearly journal — one small step every day.'],
  editProfile:['تعديل الملف','Modifier le profil','Edit profile'], weekly:['التقرير الأسبوعي','Rapport hebdo','Weekly report'],
  allDays:['كل الأيام','Tous les jours','All days'], specials:['أيام مميّزة','Jours marquants','Special days'],
  noPosts:['سجّل يومك الأول','Notez votre première journée','Log your first day'],
  noPostsSub:['عندما تسجّل يومًا سيظهر هنا.','Vos journées apparaîtront ici.','Your days will show up here.'],
  noSpecial:['لا أيام مميّزة بعد','Pas encore de jours marquants','No special days yet'],
  noSpecialSub:['اضغط على القلب في أي يوم لتضيفه هنا.','Touchez le cœur d’une journée pour l’ajouter ici.','Tap the heart on any day to add it here.'],
  settings:['الإعدادات','Réglages','Settings'], names:['الأسماء','Prénoms','Names'],
  parentName:['اسم وليّ الأمر','Prénom du parent','Parent’s name'], teenName:['اسم الابن','Prénom de l’ado','Teen’s name'],
  bio:['نبذة','Bio','Bio'], photos:['الصور','Photos','Photos'],
  photoNote:['تبقى الصور على جهازك ولا تُرسل في التقارير.','Les photos restent sur votre appareil et ne sont jamais envoyées.','Photos stay on your device and are never sent.'],
  specialist:['المختص','Spécialiste','Specialist'], spName:['اسم المختص','Nom du spécialiste','Specialist’s name'],
  spNum:['رقم واتساب المختص','Numéro WhatsApp du spécialiste','Specialist’s WhatsApp number'],
  lang:['اللغة','Langue','Language'], theme:['المظهر','Apparence','Appearance'],
  auto:['تلقائي','Auto','Auto'], light:['فاتح','Clair','Light'], dark:['داكن','Sombre','Dark'],
  backup:['النسخة الاحتياطية','Sauvegarde','Backup'], copyData:['نسخ البيانات','Copier les données','Copy data'],
  dlData:['تنزيل ملف','Télécharger un fichier','Download file'], importData:['استيراد ملف','Importer un fichier','Import file'],
  imported:['تم الاستيراد','Importé','Imported'], badFile:['ملف غير صالح','Fichier invalide','Invalid file'],
  reset:['مسح كل البيانات','Effacer toutes les données','Erase all data'], resetQ:['اضغط مرة أخرى للتأكيد','Touchez encore pour confirmer','Tap again to confirm'],
  close:['إغلاق','Fermer','Close'], start:['ابدأ','Commencer','Start'],
  welcomeS:['دقيقتان كل يوم لتفهم ابنك أكثر. كل شيء يبقى على جهازك.','Deux minutes par jour pour mieux comprendre votre ado. Tout reste sur votre appareil.','Two minutes a day to understand your teen better. Everything stays on your device.'],
  repTitle:['التقرير الأسبوعي للمختص','Rapport hebdomadaire','Weekly report for the specialist'],
  repSub:['راجع الملخص ثم أرسله عبر واتساب.','Relisez le résumé puis envoyez-le par WhatsApp.','Review the summary, then send it on WhatsApp.'],
  sendWa:['إرسال عبر واتساب','Envoyer par WhatsApp','Send on WhatsApp'], prevWeek:['الأسبوع السابق','Semaine précédente','Previous week'], thisWeek:['هذا الأسبوع','Cette semaine','This week'],
  reflTitle:['تأمّل الأسبوع','Réflexion de la semaine','Weekly reflection'],
  r1:['الموقف الأبرز هذا الأسبوع','Situation marquante','Key situation'], r2:['كيف كانت حالتي؟','Comment me suis-je senti·e ?','How did I feel?'],
  r3:['ما الذي نجح؟','Qu’est-ce qui a marché ?','What worked?'], r4:['كيف بدا ابني؟','Comment allait mon ado ?','How did my teen seem?'], r5:['ماذا سأجرّب الأسبوع القادم؟','Que vais-je essayer ?','What will I try next week?'],
  repDue:['حان وقت إرسال التقرير الأسبوعي','C’est le moment d’envoyer le rapport','Time to send the weekly report'],
  hi:['مرحبًا','Bonjour','Hello'],
  repHead:['ملخص الأسبوع من {0} إلى {1} — مساحة أمان','Résumé de la semaine du {0} au {1} — Masahat Aman','Week summary {0} to {1} — Masahat Aman'],
  repDays:['الأيام المسجّلة: {0} من 7','Jours notés : {0} sur 7','Days logged: {0} of 7'],
  repMoods:['المزاج','Humeur','Mood'], repSits:['المواقف','Situations','Situations'], repRefl:['تأمّل الأسبوع','Réflexion','Reflection'],
  sosT:['خذ دقيقة قبل أن تردّ','Prenez une minute avant de répondre','Take a minute before you respond'],
  s1:['توقّف','Stop','Pause'], s1d:['لا تردّ الآن. خفّض صوتك وأرخِ كتفيك.','Ne répondez pas tout de suite. Baissez la voix.','Don’t respond yet. Lower your voice.'],
  s2:['تنفّس','Respirez','Breathe'], s2d:['ثلاثة أنفاس: شهيق 4 ثوانٍ، زفير 6.','Trois respirations : 4 s inspire, 6 s expire.','Three breaths: in for 4, out for 6.'],
  s3:['سمِّ ما يحدث','Nommez','Name it'], s3d:['أنا متوتر الآن، وابني منزعج.','Je suis tendu·e, mon ado est contrarié.','I’m tense, my teen is upset.'],
  s4:['تواصل ثم صحّح','Lien, puis cadre','Connect, then correct'], s4d:['جملة تواصل، والنقاش لاحقًا.','Une phrase de lien, la discussion plus tard.','One connecting line; talk later.'],
  breathNow:['تنفّس الآن','Respirer maintenant','Breathe now'], whatSay:['ماذا أقول الآن؟','Que dire maintenant ?','What do I say now?'],
  askSp:['اطلب توجيه المختص','Demander conseil','Ask the specialist'],
  safety:['إذا كان هناك خطر على سلامة ابنك أو سلامتك، اتصل فورًا بالإسعاف 15 أو الشرطة 19.','En cas de danger, appelez le 15 (secours) ou le 19 (police).','If anyone is in danger, call 15 (ambulance) or 19 (police) now.'],
  helpMsg:['مرحبًا، أمرّ بموقف صعب مع ابني وأحتاج إلى توجيه.','Bonjour, je vis un moment difficile avec mon ado et j’ai besoin de conseils.','Hello, I’m going through a hard moment with my teen and need guidance.'],
  calmMin:['دقيقة هدوء','Une minute de calme','A calm minute'], breathTxt:['شهيق أربع ثوانٍ، زفير ست ثوانٍ.','Inspirez 4 s, expirez 6 s.','Breathe in 4 s, out 6 s.'],
  afterDone:['بعد أن تنجزه','Une fois fait','Once done'], logIt:['سجّله كلحظة جيدة في دفتر اليوم.','Notez-le comme bon moment.','Log it as a good moment.'], logNow:['سجّل الآن','Noter maintenant','Log it now'],
  play:['العب','Jouer','Play'], playAgain:['العب مرة أخرى','Rejouer','Play again'], done:['تم','Terminé','Done'],
  gamesT:['ألعاب وتمارين','Jeux et exercices','Games & exercises'],
  gamesS:['مبنية على العلاج المعرفي السلوكي','Inspirés des TCC','Based on CBT'],
  catAll:['الكل','Tout','All'], catThink:['الأفكار','Pensées','Thoughts'], catFeel:['المشاعر','Émotions','Feelings'], catAct:['السلوك','Comportement','Behaviour'], catCalm:['الهدوء','Calme','Calm'],
  together:['معًا','Ensemble','Together'], forParent:['للوالد','Parent','Parent'], forTeen:['للابن','Ado','Teen'], min:['د','min','min'],
  cbtT:['ما هو العلاج المعرفي السلوكي؟','Les TCC, c’est quoi ?','What is CBT?'],
  cbtD:['أفكارنا تؤثر في مشاعرنا، ومشاعرنا في تصرفاتنا. حين نراجع الفكرة، يهدأ الشعور والتصرف. هذه الألعاب تدرّب على ذلك خطوة خطوة.','Nos pensées influencent nos émotions, qui influencent nos actes. Repérer une pensée et la revoir change l’émotion et apaise le comportement. Ces jeux l’entraînent pas à pas.','Our thoughts shape our feelings, and our feelings shape what we do. Noticing a thought and rethinking it changes the feeling and calms the behaviour. These games practise that step by step.'],
  correct:['صحيح!','Correct !','Correct!'], notQuite:['ليس تمامًا','Pas tout à fait','Not quite'],
  scoreL:['النتيجة','Score','Score'], qOf:['سؤال {0} من {1}','Question {0} sur {1}','Question {0} of {1}'],
  endT:['أحسنتما!','Bravo !','Well done!'], endOne:['أحسنت!','Bravo !','Well done!'], endS:[{one:'ربحتما نقطة واحدة.',two:'ربحتما نقطتين.',few:'ربحتما {0} نقاط.',many:'ربحتما {0} نقطة.'},'Vous gagnez {0} points.','You earned {0} points.'],
  thought:['فكرة','Pensée','Thought'], feeling:['شعور','Émotion','Feeling'], behaviour:['سلوك','Comportement','Behaviour'],
  triQ:['هل هذه فكرة أم شعور أم سلوك؟','Pensée, émotion ou comportement ?','Thought, feeling or behaviour?'],
  whichDist:['ما نوع هذا الفخّ في التفكير؟','Quel piège de pensée est-ce ?','Which thinking trap is this?'],
  pickBalanced:['اختر الفكرة الأكثر توازنًا','Choisissez la pensée la plus équilibrée','Pick the most balanced thought'],
  thermQ1:['ما الشعور الآن؟','Quelle émotion maintenant ?','What’s the feeling now?'], thermQ2:['ما شدّته من 0 إلى 10؟','Son intensité de 0 à 10 ?','How strong, 0 to 10?'],
  thermQ3:['اختر طريقة تهدئة وجرّبها دقيقة','Choisissez une stratégie et essayez-la une minute','Pick a strategy and try it for a minute'],
  thermQ4:['والآن، كم شدّته؟','Et maintenant, quelle intensité ?','And now, how strong?'],
  thermRes:['انخفض الشعور من {0} إلى {1}. أنت تتعلّم التحكم فيه.','L’émotion est passée de {0} à {1}. Vous apprenez à la réguler.','The feeling went from {0} to {1}. You’re learning to regulate it.'],
  thermSame:['لا بأس إن لم ينخفض كثيرًا. تسمية الشعور أول خطوة، جرّب طريقة أخرى.','Pas grave si ça baisse peu. Nommer l’émotion est déjà un pas ; essayez une autre stratégie.','It’s fine if it didn’t drop much. Naming the feeling is a first step; try another strategy.'],
  chartS:['اختر حتى 3 سلوكات، وضع نجمة كل يوم يتحقق فيه السلوك.','Choisissez jusqu’à 3 comportements et ajoutez une étoile chaque jour réussi.','Pick up to 3 behaviours and add a star each day it happens.'],
  addBeh:['أضف سلوكًا','Ajouter','Add behaviour'], behPh:['سلوك آخر…','Autre comportement…','Another behaviour…'],
  reward:['المكافأة المتفق عليها','Récompense convenue','Agreed reward'], rewardPh:['مثلًا: نزهة يوم الأحد','Ex. : sortie dimanche','e.g. a Sunday outing'],
  goal:[{one:'الهدف: نجمة واحدة',two:'الهدف: نجمتان',few:'الهدف: {0} نجوم',many:'الهدف: {0} نجمة'},{one:'Objectif : {0} étoile',other:'Objectif : {0} étoiles'},{one:'Goal: {0} star',other:'Goal: {0} stars'}], starsN:[{one:'نجمة واحدة هذا الأسبوع',two:'نجمتان هذا الأسبوع',few:'{0} نجوم هذا الأسبوع',many:'{0} نجمة هذا الأسبوع'},{one:'{0} étoile cette semaine',other:'{0} étoiles cette semaine'},{one:'{0} star this week',other:'{0} stars this week'}],
  rewardWon:['وصلتما إلى الهدف! حان وقت المكافأة.','Objectif atteint ! Place à la récompense.','Goal reached! Time for the reward.'],
  chartTip:['امدح السلوك فور حدوثه بجملة محددة، واجعل المكافأة صغيرة وقريبة.','Félicitez le comportement tout de suite et précisément ; gardez une récompense petite et proche.','Praise the behaviour right away and specifically; keep the reward small and soon.'],
  ps1:['ما المشكلة بالضبط؟','Quel est le problème exactement ?','What exactly is the problem?'],
  ps2:['اكتبوا كل الحلول الممكنة، دون حكم','Toutes les solutions possibles, sans juger','All possible solutions, no judging'],
  ps3:['قيّموا كل حل','Évaluez chaque solution','Rate each solution'],
  ps4:['اختاروا الحل الأفضل وخطّطوا له','Choisissez la meilleure et planifiez','Pick the best one and plan it'],
  ps5:['متى ستراجعون النتيجة؟','Quand ferez-vous le point ?','When will you review it?'],
  psPh1:['مثلًا: الخلاف كل صباح على الاستيقاظ','Ex. : la dispute chaque matin pour se lever','e.g. the daily morning fight about getting up'],
  solPh:['حل ممكن…','Une solution…','A possible solution…'], addSol:['أضف حلًا','Ajouter une solution','Add solution'],
  planPh:['من يفعل ماذا ومتى؟','Qui fait quoi, et quand ?','Who does what, and when?'], reviewPh:['مثلًا: بعد أسبوع','Ex. : dans une semaine','e.g. in a week'],
  savePlan:['احفظ الخطة','Enregistrer le plan','Save plan'], plansSaved:['خططكم المحفوظة','Vos plans','Your saved plans'],
  good3:['جيد','Bien','Good'], ok3:['ممكن','Possible','Maybe'], bad3:['صعب','Difficile','Hard'],
  inhale:['شهيق','Inspire','Breathe in'], hold:['احبس','Retiens','Hold'], exhale:['زفير','Expire','Breathe out'],
  boxS:['4 ثوانٍ لكل ضلع، أربع دورات.','4 secondes par côté, quatre tours.','4 seconds per side, four rounds.'],
  begin:['ابدأ','Démarrer','Begin'], again:['مرة أخرى','Encore','Again'],
  emoQ:['أي كلمة تصف هذا الموقف بدقة؟','Quel mot décrit le mieux la situation ?','Which word fits this situation best?'],
  daysAgo:[{one:'منذ يوم',two:'منذ يومين',few:'منذ {0} أيام',many:'منذ {0} يومًا'},'il y a {0} jours','{0} days ago']
};

const MOODS = ['هادئ','متفائل','متعب','قلق','غاضب','حزين'];
const MOOD_KEY = {'هادئ':'calm','متفائل':'hopeful','متعب':'tired','قلق':'anxious','غاضب':'angry','حزين':'sad'};
const MOOD_T = {'هادئ':['هادئ','Calme','Calm'],'متفائل':['متفائل','Optimiste','Hopeful'],'متعب':['متعب','Fatigué·e','Tired'],'قلق':['قلق','Anxieux·se','Anxious'],'غاضب':['غاضب','En colère','Angry'],'حزين':['حزين','Triste','Sad']};
const PARENT_R = {'هدأت وتكلمت':['هدأت وتكلمت','Je me suis calmé·e et j’ai parlé','I calmed down and talked'],'استمعت أولاً':['استمعت أولاً','J’ai d’abord écouté','I listened first'],'رفعت صوتي':['رفعت صوتي','J’ai haussé le ton','I raised my voice'],'انسحبت من الحديث':['انسحبت من الحديث','Je me suis retiré·e','I withdrew from the conversation'],'اعتذرت':['اعتذرت','Je me suis excusé·e','I apologised']};
const TEEN_R = {'تقبّل بهدوء':['تقبّل بهدوء','Il l’a pris calmement','Took it calmly'],'شارك معي':['شارك معي','Il s’est confié','Opened up to me'],'صمت':['صمت','Silence','Went quiet'],'تضايق':['تضايق','Il s’est vexé','Got upset'],'غضب':['غضب','Il s’est fâché','Got angry']};

const SITS = [
 {id:'anger',c:'g2',l:{ar:'غضب وصراخ',fr:'Colère et cris',en:'Anger and shouting'},
  say:[{ar:'أرى أنك غاضب جدًا. أنا هنا، وسنتكلم حين نهدأ نحن الاثنين.',fr:'Je vois que tu es très en colère. Je suis là, on en parlera quand on sera calmes.',en:'I can see you’re really angry. I’m here, and we’ll talk when we’ve both calmed down.'},
       {ar:'من حقك أن تغضب، لكن لا نؤذي ولا نُهين بعضنا.',fr:'Tu as le droit d’être en colère, mais on ne se blesse pas.',en:'You’re allowed to be angry, but we don’t hurt or insult each other.'}],
  avoid:{ar:'«اخفض صوتك وإلا سترى ما سأفعل.»',fr:'« Baisse le ton, sinon tu vas voir. »',en:'“Lower your voice or you’ll see.”'}},
 {id:'refuse',c:'g1',l:{ar:'رفض وعناد',fr:'Refus et opposition',en:'Refusal and defiance'},
  say:[{ar:'أفهم أنك لا تريد ذلك الآن. ما الذي يجعله صعبًا؟',fr:'Je comprends que tu n’en as pas envie. Qu’est-ce qui est difficile ?',en:'I get that you don’t want to right now. What makes it hard?'},
       {ar:'لديك خياران: الآن أو بعد العشاء. أيّهما يناسبك؟',fr:'Deux options : maintenant ou après le dîner. Laquelle ?',en:'Two options: now or after dinner. Which works for you?'}],
  avoid:{ar:'«لأنني قلت ذلك، وانتهى الكلام.»',fr:'« Parce que je l’ai dit, point. »',en:'“Because I said so.”'}},
 {id:'screens',c:'g3',l:{ar:'الهاتف والشاشات',fr:'Téléphone et écrans',en:'Phone and screens'},
  say:[{ar:'أعرف أن ما تشاهده ممتع. بعد عشر دقائق نغلقه معًا.',fr:'Je sais que c’est sympa. Dans dix minutes, on éteint ensemble.',en:'I know it’s fun. In ten minutes we’ll switch it off together.'},
       {ar:'لنتفق على قاعدة واحدة نلتزم بها كلنا، وأنا أيضًا.',fr:'Fixons une règle que nous respectons tous, moi aussi.',en:'Let’s agree on one rule we all follow, me included.'}],
  avoid:{ar:'سحب الهاتف بالقوة أمام الآخرين.',fr:'Arracher le téléphone devant les autres.',en:'Grabbing the phone in front of others.'}},
 {id:'study',c:'g5',l:{ar:'الدراسة والنتائج',fr:'Études et notes',en:'School and grades'},
  say:[{ar:'النتيجة لا تحدد قيمتك. ما الجزء الأصعب عليك؟',fr:'Une note ne définit pas ta valeur. Qu’est-ce qui est le plus dur ?',en:'A grade doesn’t define you. Which part is hardest?'},
       {ar:'كيف أساعدك دون أن أضغط عليك؟',fr:'Comment t’aider sans te mettre la pression ?',en:'How can I help without pressuring you?'}],
  avoid:{ar:'المقارنة بإخوته أو بأصدقائه.',fr:'Le comparer à ses frères ou amis.',en:'Comparing them with siblings or friends.'}},
 {id:'silence',c:'g4',l:{ar:'انعزال وصمت',fr:'Repli et silence',en:'Withdrawal and silence'},
  say:[{ar:'لاحظت أنك هادئ مؤخرًا. لن أضغط عليك، وأنا موجود حين تريد.',fr:'Tu es silencieux ces temps-ci. Je n’insiste pas, je suis là.',en:'You’ve been quiet lately. I won’t push; I’m here when you want.'},
       {ar:'هل نخرج نتمشّى قليلًا؟',fr:'On sort marcher un peu ?',en:'Shall we go for a short walk?'}],
  avoid:{ar:'«ما بك؟ تكلّم الآن!»',fr:'« Qu’est-ce que tu as ? Parle ! »',en:'“What’s wrong? Talk now!”'}},
 {id:'repair',c:'g0',l:{ar:'بعد خطأ منّي',fr:'Après mon erreur',en:'After my mistake'},
  say:[{ar:'صرخت عليك قبل قليل، وكان ذلك خطأ منّي. أنا آسف.',fr:'J’ai crié tout à l’heure, c’était une erreur. Je suis désolé·e.',en:'I shouted earlier, and that was my mistake. I’m sorry.'},
       {ar:'كيف شعرت حين حدث ذلك؟',fr:'Comment t’es-tu senti ?',en:'How did you feel when it happened?'}],
  avoid:{ar:'«أنا آسف، لكن أنت من بدأ.»',fr:'« Désolé·e, mais c’est toi qui as commencé. »',en:'“Sorry, but you started it.”'}}
];

const CHALLENGES = [
 {ar:'اسأل ابنك سؤالًا مفتوحًا: ما أفضل شيء حدث لك اليوم؟',fr:'Posez une question ouverte : « Quelle est la meilleure chose de ta journée ? »',en:'Ask an open question: “What was the best part of your day?”'},
 {ar:'امدح مجهوده لا نتيجته، بجملة واحدة محدّدة.',fr:'Félicitez l’effort, pas le résultat, en une phrase précise.',en:'Praise the effort, not the result, in one specific sentence.'},
 {ar:'خصّص عشر دقائق بلا هاتف لتسمعه فقط.',fr:'Dix minutes sans téléphone, juste pour l’écouter.',en:'Ten phone-free minutes, just to listen.'},
 {ar:'قل له شيئًا تقدّره فيه، دون أن تضيف «لكن».',fr:'Dites-lui une qualité que vous appréciez, sans « mais ».',en:'Tell them one thing you appreciate, without a “but”.'},
 {ar:'اطلب رأيه في قرار عائلي صغير.',fr:'Demandez son avis sur une petite décision familiale.',en:'Ask their opinion on a small family decision.'},
 {ar:'شاركه ذكرى جميلة من طفولته.',fr:'Partagez un beau souvenir de son enfance.',en:'Share a happy memory from their childhood.'},
 {ar:'إذا أخطأت اليوم، اعتذر بجملة قصيرة وصادقة.',fr:'Si vous vous êtes trompé·e, excusez-vous simplement.',en:'If you got it wrong today, apologise in one short, sincere sentence.'}
];

/* ---------------- CBT games content ---------------- */
const TRI = [
 {ar:'«سيفشل في الامتحان مثل المرة الماضية.»',fr:'« Il va rater l’examen comme la dernière fois. »',en:'“He’ll fail the exam like last time.”',a:0},
 {ar:'شعرت بضيق في صدري وتوتر.',fr:'J’ai senti une boule dans la poitrine, de la tension.',en:'I felt tightness in my chest and tension.',a:1},
 {ar:'رفعت صوتي وأغلقت الباب بقوة.',fr:'J’ai haussé le ton et claqué la porte.',en:'I raised my voice and slammed the door.',a:2},
 {ar:'«لا أحد في هذا البيت يحترمني.»',fr:'« Personne ne me respecte dans cette maison. »',en:'“Nobody in this house respects me.”',a:0},
 {ar:'حزن وخيبة أمل.',fr:'De la tristesse et de la déception.',en:'Sadness and disappointment.',a:1},
 {ar:'دخل غرفته ولم يتكلم طوال المساء.',fr:'Il est allé dans sa chambre et n’a plus parlé.',en:'He went to his room and didn’t talk all evening.',a:2},
 {ar:'«ربما كان متعبًا من المدرسة فقط.»',fr:'« Il était peut-être juste fatigué de l’école. »',en:'“Maybe he was just tired from school.”',a:0},
 {ar:'ارتياح بعد أن تكلّمنا.',fr:'Du soulagement après avoir parlé.',en:'Relief after we talked.',a:1},
 {ar:'جلست بجانبه وسألته عن يومه.',fr:'Je me suis assis·e à côté de lui et l’ai questionné sur sa journée.',en:'I sat next to him and asked about his day.',a:2}
];
const TRI_EXPL = [
 {ar:'الفكرة جملة نقولها في رأسنا عن أنفسنا أو الآخرين أو المستقبل.',fr:'Une pensée est une phrase qu’on se dit dans la tête.',en:'A thought is a sentence we say in our head.'},
 {ar:'الشعور ما نحسّه في الداخل وفي الجسد: خوف، غضب، حزن، ارتياح…',fr:'Une émotion se ressent à l’intérieur et dans le corps.',en:'A feeling is what we sense inside and in the body.'},
 {ar:'السلوك ما نفعله ويستطيع الآخرون رؤيته.',fr:'Un comportement est ce que l’on fait et que les autres voient.',en:'Behaviour is what we do that others can see.'}
];
const DIST = [
 {n:{ar:'التعميم',fr:'Généralisation',en:'Overgeneralising'},d:{ar:'نحكم على كل شيء انطلاقًا من موقف واحد («دائمًا»، «أبدًا»).',fr:'Tirer une règle générale d’un seul fait (« toujours », « jamais »).',en:'Drawing a rule from one event (“always”, “never”).'}},
 {n:{ar:'قراءة الأفكار',fr:'Lecture de pensée',en:'Mind reading'},d:{ar:'نفترض أننا نعرف ما يفكر فيه الآخر دون دليل.',fr:'Supposer savoir ce que l’autre pense, sans preuve.',en:'Assuming we know what others think, without evidence.'}},
 {n:{ar:'التهويل',fr:'Catastrophisme',en:'Catastrophising'},d:{ar:'نتوقع أسوأ نتيجة ممكنة ونعاملها كأنها أكيدة.',fr:'Imaginer le pire comme s’il était certain.',en:'Expecting the worst as if it were certain.'}},
 {n:{ar:'الكل أو لا شيء',fr:'Tout ou rien',en:'All-or-nothing'},d:{ar:'نرى الأمور أبيض أو أسود، بلا منطقة وسطى.',fr:'Voir en noir ou blanc, sans nuance.',en:'Seeing things as black or white, no middle ground.'}},
 {n:{ar:'إلصاق التسميات',fr:'Étiquetage',en:'Labelling'},d:{ar:'نصف شخصًا كله بكلمة واحدة بسبب تصرّف.',fr:'Résumer une personne à un mot à cause d’un acte.',en:'Summing up a whole person with one word.'}}
];
const DISTQ = [
 {ar:'«لا يرتّب غرفته أبدًا.»',fr:'« Il ne range jamais sa chambre. »',en:'“He never tidies his room.”',a:0},
 {ar:'«لم يردّ على رسالتي، أكيد لا يحترمني.»',fr:'« Il n’a pas répondu, c’est sûr qu’il ne me respecte pas. »',en:'“He didn’t reply, so he must not respect me.”',a:1},
 {ar:'«إذا رسب في هذا الامتحان سيضيع مستقبله.»',fr:'« S’il rate cet examen, son avenir est fichu. »',en:'“If he fails this exam, his future is ruined.”',a:2},
 {ar:'«إمّا أن يحصل على 20/20 أو أنه فاشل.»',fr:'« Soit il a 20/20, soit c’est un échec. »',en:'“Either he gets full marks or he’s a failure.”',a:3},
 {ar:'«ابني كسول.»',fr:'« Mon fils est paresseux. »',en:'“My son is lazy.”',a:4},
 {ar:'«أصدقاؤه يرونني أمًّا قاسية.»',fr:'« Ses amis me trouvent sévère. »',en:'“His friends think I’m a harsh mum.”',a:1},
 {ar:'«كل مرة نتكلم ينتهي الأمر بشجار.»',fr:'« À chaque fois qu’on parle, ça finit en dispute. »',en:'“Every time we talk it ends in a fight.”',a:0}
];
const REFRAME = [
 {q:{ar:'«ابني لا يسمع كلامي أبدًا.»',fr:'« Mon fils ne m’écoute jamais. »',en:'“My son never listens to me.”'},
  o:[{ar:'«لا فائدة من الكلام معه.»',fr:'« Inutile de lui parler. »',en:'“There’s no point talking to him.”'},
     {ar:'«لم يسمع هذه المرة، وقد سمعني في مواقف أخرى. سأجرّب طريقة مختلفة.»',fr:'« Pas cette fois, mais il m’a écouté d’autres fois. J’essaie autrement. »',en:'“Not this time, but he has listened before. I’ll try another way.”'},
     {ar:'«سأعاقبه حتى يسمع.»',fr:'« Je vais le punir jusqu’à ce qu’il écoute. »',en:'“I’ll punish him until he listens.”'}],a:1},
 {q:{ar:'«أنا أمّ/أب فاشل.»',fr:'« Je suis un mauvais parent. »',en:'“I’m a failure as a parent.”'},
  o:[{ar:'«أخطأت اليوم، وأستطيع أن أصلح وأتعلّم.»',fr:'« Je me suis trompé·e aujourd’hui, je peux réparer et apprendre. »',en:'“I got it wrong today, and I can repair and learn.”'},
     {ar:'«كل الآباء أفضل منّي.»',fr:'« Tous les parents font mieux que moi. »',en:'“Every other parent does better.”'},
     {ar:'«لا يهم، هو المخطئ.»',fr:'« Peu importe, c’est sa faute. »',en:'“Whatever, it’s his fault.”'}],a:0},
 {q:{ar:'«سيقضي حياته على الهاتف.»',fr:'« Il va passer sa vie sur son téléphone. »',en:'“He’ll spend his whole life on his phone.”'},
  o:[{ar:'«يجب أن أكسر الهاتف.»',fr:'« Je dois casser ce téléphone. »',en:'“I should break that phone.”'},
     {ar:'«لا حل لهذا الجيل.»',fr:'« Cette génération est perdue. »',en:'“This generation is hopeless.”'},
     {ar:'«يستعمل الهاتف كثيرًا الآن. يمكننا الاتفاق على أوقات واضحة.»',fr:'« Il l’utilise beaucoup en ce moment ; on peut fixer des horaires. »',en:'“He uses it a lot right now; we can agree on clear times.”'}],a:2},
 {q:{ar:'«لا يحبّني، يفضّل أصدقاءه.»',fr:'« Il ne m’aime pas, il préfère ses amis. »',en:'“He doesn’t love me, he prefers his friends.”'},
  o:[{ar:'«من الطبيعي أن يقترب المراهق من أصدقائه، وما زال يحتاجني.»',fr:'« C’est normal à son âge d’aller vers ses amis ; il a encore besoin de moi. »',en:'“It’s normal for teens to lean on friends; he still needs me.”'},
     {ar:'«سأمنعه من رؤيتهم.»',fr:'« Je vais l’empêcher de les voir. »',en:'“I’ll stop him from seeing them.”'},
     {ar:'«لم أعد مهمًّا في حياته.»',fr:'« Je ne compte plus pour lui. »',en:'“I don’t matter to him anymore.”'}],a:0},
 {q:{ar:'«(للابن) أبي لا يفهمني أبدًا.»',fr:'« (Ado) Mon père ne me comprend jamais. »',en:'“(Teen) My dad never understands me.”'},
  o:[{ar:'«لا فائدة من الكلام.»',fr:'« Ça ne sert à rien de parler. »',en:'“There’s no point talking.”'},
     {ar:'«لم يفهمني اليوم. يمكنني أن أشرح بهدوء أو أكتب له.»',fr:'« Il ne m’a pas compris aujourd’hui ; je peux expliquer calmement ou lui écrire. »',en:'“He didn’t get me today; I can explain calmly or write to him.”'},
     {ar:'«سأتجاهله.»',fr:'« Je vais l’ignorer. »',en:'“I’ll ignore him.”'}],a:1}
];
const EMO = [
 {q:{ar:'انتظر نتيجة الامتحان طوال الليل ولم ينم.',fr:'Il a attendu son résultat toute la nuit sans dormir.',en:'He waited all night for his exam result and couldn’t sleep.'},o:[{ar:'قلق',fr:'Inquiet',en:'Anxious'},{ar:'ملل',fr:'Ennui',en:'Bored'},{ar:'فخر',fr:'Fier',en:'Proud'}],a:0},
 {q:{ar:'رسم لوحة وعلّقها الجميع في الصالون.',fr:'Il a peint un tableau que tout le monde a accroché au salon.',en:'He painted a picture and everyone hung it in the living room.'},o:[{ar:'غيرة',fr:'Jaloux',en:'Jealous'},{ar:'فخر',fr:'Fier',en:'Proud'},{ar:'خوف',fr:'Peur',en:'Scared'}],a:1},
 {q:{ar:'وعدوه بالخروج ثم أُلغيت النزهة في آخر لحظة.',fr:'On lui avait promis une sortie, annulée au dernier moment.',en:'They promised an outing, then cancelled at the last minute.'},o:[{ar:'خيبة أمل',fr:'Déçu',en:'Disappointed'},{ar:'ارتياح',fr:'Soulagé',en:'Relieved'},{ar:'فضول',fr:'Curieux',en:'Curious'}],a:0},
 {q:{ar:'ضحك عليه زملاؤه أمام القسم.',fr:'Ses camarades se sont moqués de lui devant la classe.',en:'Classmates laughed at him in front of the class.'},o:[{ar:'إحراج',fr:'Gêné',en:'Embarrassed'},{ar:'حماس',fr:'Enthousiaste',en:'Excited'},{ar:'هدوء',fr:'Calme',en:'Calm'}],a:0},
 {q:{ar:'اعتذر له أبوه بعد شجار.',fr:'Son père s’est excusé après une dispute.',en:'His dad apologised after an argument.'},o:[{ar:'ارتياح',fr:'Soulagé',en:'Relieved'},{ar:'غضب',fr:'En colère',en:'Angry'},{ar:'ملل',fr:'Ennui',en:'Bored'}],a:0},
 {q:{ar:'أخوه الصغير أخذ هاتفه دون إذن.',fr:'Son petit frère a pris son téléphone sans demander.',en:'His little brother took his phone without asking.'},o:[{ar:'امتنان',fr:'Reconnaissant',en:'Grateful'},{ar:'انزعاج',fr:'Agacé',en:'Annoyed'},{ar:'حزن',fr:'Triste',en:'Sad'}],a:1}
];
const EMOTIONS = [
 {ar:'غضب',fr:'Colère',en:'Anger'},{ar:'قلق',fr:'Inquiétude',en:'Worry'},{ar:'حزن',fr:'Tristesse',en:'Sadness'},
 {ar:'إحباط',fr:'Frustration',en:'Frustration'},{ar:'خوف',fr:'Peur',en:'Fear'},{ar:'إحراج',fr:'Gêne',en:'Embarrassment'}
];
const COPING = [
 {ar:'تنفّس بطيء: 4 ثوانٍ شهيق، 6 زفير',fr:'Respiration lente : 4 s / 6 s',en:'Slow breathing: in 4, out 6'},
 {ar:'اشرب كوب ماء وغيّر المكان',fr:'Boire un verre d’eau et changer de pièce',en:'Drink water and change rooms'},
 {ar:'سمِّ 5 أشياء تراها حولك',fr:'Nommer 5 choses autour de soi',en:'Name 5 things you can see'},
 {ar:'اكتب ما تشعر به في سطرين',fr:'Écrire ce qu’on ressent en deux lignes',en:'Write how you feel in two lines'},
 {ar:'شدّ عضلاتك 5 ثوانٍ ثم أرخِها',fr:'Contracter les muscles 5 s puis relâcher',en:'Tense your muscles 5 s, then release'}
];
const BEH_PRESETS = [
 {ar:'ترتيب الغرفة',fr:'Ranger sa chambre',en:'Tidy the room'},{ar:'إنهاء الواجبات قبل الشاشة',fr:'Devoirs avant les écrans',en:'Homework before screens'},
 {ar:'التحدث بهدوء عند الخلاف',fr:'Parler calmement en cas de désaccord',en:'Speak calmly in disagreements'},{ar:'النوم في الوقت المتفق عليه',fr:'Se coucher à l’heure convenue',en:'Bed at the agreed time'},
 {ar:'المساعدة في البيت',fr:'Aider à la maison',en:'Help at home'}
];

const GAMES = [
 {id:'tri',cat:'think',c:'g0',ic:'triangle',who:'together',mins:3,t:{ar:'مثلث الفكرة والشعور والسلوك',fr:'Triangle pensée–émotion–action',en:'Thought–feeling–behaviour triangle'},d:{ar:'ميّزوا بين ما نفكّر فيه وما نشعر به وما نفعله.',fr:'Distinguer ce qu’on pense, ressent et fait.',en:'Tell apart what we think, feel and do.'}},
 {id:'dist',cat:'think',c:'g1',ic:'search',who:'parent',mins:4,t:{ar:'صيّاد الأفكار',fr:'Chasseur de pièges',en:'Thought-trap hunter'},d:{ar:'اكتشف فخاخ التفكير التي تزيد التوتر.',fr:'Repérer les pièges de pensée qui augmentent la tension.',en:'Spot thinking traps that raise tension.'}},
 {id:'reframe',cat:'think',c:'g3',ic:'refresh',who:'together',mins:4,t:{ar:'أعد صياغة الفكرة',fr:'Reformuler la pensée',en:'Reframe the thought'},d:{ar:'اختر الفكرة الأكثر توازنًا وواقعية.',fr:'Choisir la pensée la plus équilibrée.',en:'Choose the most balanced thought.'}},
 {id:'emo',cat:'feel',c:'g4',ic:'smile',who:'teen',mins:3,t:{ar:'قاموس المشاعر',fr:'Dictionnaire des émotions',en:'Feelings dictionary'},d:{ar:'سمِّ الشعور بدقة: نصف الطريق إلى تهدئته.',fr:'Nommer l’émotion, c’est déjà l’apaiser.',en:'Naming a feeling is half of calming it.'}},
 {id:'therm',cat:'feel',c:'g2',ic:'thermo',who:'together',mins:3,t:{ar:'ميزان المشاعر',fr:'Thermomètre des émotions',en:'Feelings thermometer'},d:{ar:'قِس شدّة الشعور قبل التهدئة وبعدها.',fr:'Mesurer l’émotion avant et après s’apaiser.',en:'Rate a feeling before and after calming down.'}},
 {id:'chart',cat:'act',c:'g5',ic:'star',who:'together',mins:1,wide:true,t:{ar:'جدول السلوك بالنجوم',fr:'Tableau des étoiles',en:'Star behaviour chart'},d:{ar:'تعزيز إيجابي يومي لسلوك متفق عليه، مع مكافأة.',fr:'Renforcement positif quotidien avec une récompense.',en:'Daily positive reinforcement with a reward.'}},
 {id:'ps',cat:'act',c:'g1',ic:'puzzle',who:'together',mins:6,t:{ar:'حل المشكلة في 5 خطوات',fr:'Problème en 5 étapes',en:'Problem-solving in 5 steps'},d:{ar:'حوّلوا الخلاف إلى خطة مشتركة.',fr:'Transformer un conflit en plan commun.',en:'Turn a conflict into a shared plan.'}},
 {id:'box',cat:'calm',c:'g3',ic:'square',who:'together',mins:2,t:{ar:'تنفّس المربّع',fr:'Respiration carrée',en:'Box breathing'},d:{ar:'أربع دورات لتهدئة الجسد قبل الحوار.',fr:'Quatre tours pour apaiser le corps.',en:'Four rounds to calm the body.'}}
];

Object.assign(T,{
  plans:['خطط المختص','Plans du spécialiste','Specialist plans'],
  journey:['رحلة الخمسة أشهر','Le parcours de 5 mois','The 5-month journey'],
  m1:['خطة الأسبوع الأول','Plan de la 1re semaine','Week-1 plan'], m2:['خطة نهاية الشهر الثاني','Plan de fin du 2e mois','End of month 2 plan'], m3:['خطة نهاية الشهر الخامس','Plan de fin du 5e mois','End of month 5 plan'],
  received:['وصلت','Reçu','Received'], dueSoon:['قريبًا','Bientôt','Soon'], waiting:['بانتظار الخطة','En attente','Awaiting plan'], upcoming:['لاحقًا','À venir','Upcoming'],
  dayOf:['اليوم {0} من 150','Jour {0} sur 150','Day {0} of 150'],
  addPlan:['أضف خطة','Ajouter un plan','Add plan'], editPlan:['تعديل الخطة','Modifier le plan','Edit plan'],
  planTitle:['عنوان الخطة','Titre du plan','Plan title'], planBody:['نص الخطة (الصقه من رسالة المختص)','Texte du plan (collez le message)','Plan text (paste the message)'],
  planDate:['تاريخ الاستلام','Date de réception','Date received'], status:['الحالة','Statut','Status'], planNotes:['ملاحظاتي','Mes notes','My notes'],
  noPlans:['لا توجد خطط بعد','Aucun plan pour l’instant','No plans yet'], noPlansSub:['عندما تصلك خطة من المختص عبر واتساب، أضفها هنا لتتابع تطبيقها يومًا بيوم.','Quand un plan arrive par WhatsApp, ajoutez-le ici pour suivre son application.','When a plan arrives on WhatsApp, add it here to track it day by day.'],
  appliedDays:[{one:'طُبّقت يومًا واحدًا',two:'طُبّقت يومين',few:'طُبّقت {0} أيام',many:'طُبّقت {0} يومًا'},{one:'Appliqué {0} jour',other:'Appliqué {0} jours'},{one:'Applied on {0} day',other:'Applied on {0} days'}], applyToday:['سجّل تطبيقها اليوم','Noter une application aujourd’hui','Log it for today'],
  showMore:['عرض الكل','Voir tout','Show all'], showLess:['إخفاء','Masquer','Hide'],
  planQ:['هل طبّقت خطة المختص اليوم؟','Avez-vous appliqué un plan aujourd’hui ?','Did you apply a specialist plan today?'],
  none:['لا','Non','No'], addPlansHint:['أضف خطط المختص من ملفك لتربطها بأيامك.','Ajoutez les plans du spécialiste depuis votre profil.','Add specialist plans from your profile to link them.'],
  appliedPlan:['طبّقت','Appliqué','Applied'], repPlans:['الخطط المطبّقة','Plans appliqués','Plans applied'],
  monthRefl:['تأمّل الشهر','Réflexion du mois','Monthly reflection'],
  mr1:['نيّتي لهذا الشهر','Mon intention ce mois-ci','My intention this month'], mr2:['التحدّي الأكبر','Le plus grand défi','The biggest challenge'],
  mr3:['شيء أنا ممتنّ له','Une chose pour laquelle je suis reconnaissant·e','Something I’m grateful for'], mr4:['ماذا تعلّمت؟','Qu’ai-je appris ?','What did I learn?'],
  search:['بحث','Rechercher','Search'], searchPh:['ابحث في أيامك…','Rechercher dans vos journées…','Search your days…'], noResults:['لا نتائج','Aucun résultat','No results'],
  results:[{one:'نتيجة واحدة',two:'نتيجتان',few:'{0} نتائج',many:'{0} نتيجة'},{one:'{0} résultat',other:'{0} résultats'},{one:'{0} result',other:'{0} results'}],
  lockT:['قفل التطبيق برمز','Verrouiller avec un code','Lock with a passcode'], lockS:['يحمي دفترك عندما يستعمل أحد آخر الهاتف.','Protège votre journal quand quelqu’un d’autre utilise le téléphone.','Protects your journal when someone else uses the phone.'],
  enterPin:['أدخل الرمز','Entrez le code','Enter passcode'], newPin:['اختر رمزًا من 4 أرقام','Choisissez un code à 4 chiffres','Choose a 4-digit code'], confirmPin:['أعد إدخال الرمز','Confirmez le code','Confirm the code'],
  pinMismatch:['الرمزان غير متطابقين','Les codes ne correspondent pas','Codes don’t match'], pinWrong:['رمز غير صحيح','Code incorrect','Wrong code'], pinOn:['تم تفعيل القفل','Verrouillage activé','Lock enabled'], pinOff:['تم إيقاف القفل','Verrouillage désactivé','Lock disabled'],
  forgot:['نسيت الرمز؟','Code oublié ?','Forgot code?'], forgotQ:['لا يمكن استرجاع الرمز. لفتح التطبيق يجب مسح كل البيانات من هذا الجهاز. اضغط مرة أخرى للتأكيد.','Le code est irrécupérable. Pour rouvrir, il faut effacer toutes les données de cet appareil. Touchez encore pour confirmer.','The code can’t be recovered. To reopen, all data on this device must be erased. Tap again to confirm.'],
  badges:['الأوسمة','Badges','Badges'], b1:['أول لعبة','Premier jeu','First game'], b2:['كل الألعاب','Tous les jeux','All games'], b3:['100 نقطة','100 points','100 points'], b4:['7 أيام مسجّلة','7 jours notés','7 days logged'], b5:['30 يومًا مسجّلًا','30 jours notés','30 days logged']
});
const STATUSES=['لم تبدأ','قيد التطبيق','مطبّقة جزئياً','مكتملة','مؤجلة'];
const STATUS_T={'لم تبدأ':['لم تبدأ','Pas commencé','Not started'],'قيد التطبيق':['قيد التطبيق','En cours','In progress'],'مطبّقة جزئياً':['مطبّقة جزئياً','Partiellement appliqué','Partly applied'],'مكتملة':['مكتملة','Terminé','Completed'],'مؤجلة':['مؤجلة','Reporté','Postponed']};
const STATUS_C={'لم تبدأ':'#8C8C8C','قيد التطبيق':'#2F76A0','مطبّقة جزئياً':'#D4A94E','مكتملة':'#2E9E6B','مؤجلة':'#7A5C8A'};
Object.assign(T,{
  teenMode:['وضع الابن','Mode ado','Teen mode'], iAm:['أنا {0}','Je suis {0}','I’m {0}'], teenSpace:['مساحة {0}','L’espace de {0}','{0}’s space'],
  tHi:['مرحبًا {0}! هذه مساحتك.','Salut {0} ! C’est ton espace.','Hi {0}! This is your space.'],
  tq1:['كيف حالك اليوم؟','Comment tu te sens aujourd’hui ?','How are you feeling today?'],
  tq2:['ماذا تحتاج من والديك اليوم؟','De quoi as-tu besoin aujourd’hui ?','What do you need from your parents today?'],
  tq3:['شيء تريد قوله؟ (اختياري)','Quelque chose à dire ? (facultatif)','Anything you want to say? (optional)'],
  tq3ph:['اكتب بحرية…','Écris librement…','Write freely…'],
  priv:['خاص: لن يرى والداي هذه الرسالة','Privé : mes parents ne verront pas ce message','Private: my parents won’t see this message'],
  tSend:['أرسل','Envoyer','Send'], tSent:['شكرًا! سجّلنا مزاجك اليوم.','Merci ! Ton humeur est notée.','Thanks! Your mood is saved.'],
  tAgain:['عدّل تسجيل اليوم','Modifier aujourd’hui','Edit today’s check-in'], tGames:['ألعاب لك','Jeux pour toi','Games for you'],
  tToday:['اليوم','Aujourd’hui','Today'], tNotes:['دفتري','Carnet','My notes'], tWins:['انتصاراتي','Victoires','My wins'],
  tDaysN:['أيام سجّلت فيها مزاجك: {0}','Jours où tu as noté ton humeur : {0}','Days you shared your mood: {0}'],
  tSure:['متأكد؟','Sûr ?','Sure?'],
  tNotesPriv:['هذا الدفتر لك وحدك: لا يظهر لوالديك، ولا في التقارير ولا في ملف النسخة الاحتياطية. لكنه يبقى على هذا الهاتف، فمن يفتح مساحتك هنا يستطيع قراءته.','Ce carnet est à toi : tes parents ne le voient pas, ni dans les bilans ni dans le fichier de sauvegarde. Mais il reste sur ce téléphone : quelqu’un qui ouvre ton espace ici peut le lire.','This notebook is yours: your parents don’t see it, and it is not in the reports or the backup file. But it stays on this phone, so someone who opens your space here can read it.'],
  tNotePh:['اكتب ما تريد، لنفسك فقط…','Écris ce que tu veux, juste pour toi…','Write anything, just for you…'],
  tKeep:['احفظ في دفتري','Garder dans mon carnet','Keep in my notes'], tNoNotes:['لا شيء هنا بعد.','Rien ici pour l’instant.','Nothing here yet.'],
  tWinQ:['ما انتصارك الصغير اليوم؟','Ta petite victoire du jour ?','What is your small win today?'],
  tWinPh:['مثلًا: أنهيت واجبي قبل العشاء','Ex. : j’ai fini mes devoirs avant le dîner','e.g. I finished my homework before dinner'],
  tWinShare:['يمكن لـ{0} أن يراه','{0} peut le voir','{0} can see it'], tWinSeen:['يراه {0}','{0} le voit','{0} sees it'],
  tWinAdd:['أضف إلى جرّتي','Ajouter à mon bocal','Add to my jar'],
  tWinsN:[{one:'في جرّتك انتصار صغير واحد. وهو مهم.',two:'في جرّتك انتصاران صغيران. كل واحد منهما مهم.',few:'في جرّتك {0} انتصارات صغيرة. كل واحد منها مهم.',many:'في جرّتك {0} انتصارًا صغيرًا. كل واحد منها مهم.'},{one:'{0} petite victoire dans ton bocal. Elle compte.',other:'{0} petites victoires dans ton bocal. Chacune compte.'},{one:'{0} small win in your jar. It counts.',other:'{0} small wins in your jar. Each one counts.'}],
  tWinsNone:['جرّتك تنتظر أول انتصار صغير.','Ton bocal attend sa première petite victoire.','Your jar is waiting for its first small win.'],
  tWinOf:['انتصار صغير','Petite victoire','Small win'],
  back2:['رجوع','Retour','Back'],
  teenSaid:['{0} قال','{0} a dit','{0} said'], needs:['يحتاج','Besoin','Needs'], privMsg:['رسالة خاصة','Message privé','Private message'],
  teenToday:['سجّل {0} مزاجه اليوم','{0} a noté son humeur','{0} checked in today'], repTeen:['تسجيلات الابن','Check-ins de l’ado','Teen check-ins'],
  catTalk:['الحوار','Dialogue','Talk'],
  talkT:['بطاقات الحوار','Cartes de dialogue','Conversation cards'],
  lv1:['خفيفة','Légères','Light'], lv2:['أعمق','Plus profondes','Deeper'], lv3:['عنّا','Sur nous','About us'], lv4:['المدرسة','École','School'], lv5:['المستقبل','Avenir','Future'], lv6:['ماذا لو؟','Et si… ?','What if?'],
  newN:['جديدة: {0}',{one:'{0} nouvelle',other:'{0} nouvelles'},'{0} new'], seenAll:['رأيتما كل بطاقات هذه المجموعة، نعيدها من جديد.','Vous avez vu toutes les cartes de ce paquet : on recommence.','You’ve seen every card in this pack: starting again.'],
  swipeHint:['اسحب للبطاقة التالية','Glissez pour la carte suivante','Swipe for the next card'], cardN:['بطاقة {0} من {1}','Carte {0} sur {1}','Card {0} of {1}'],
  wrapT:['ملخص {0}','Bilan de {0}','{0} recap'], wrapIntro:['شهرك في مساحة أمان','Votre mois dans Masahat Aman','Your month in Masahat Aman'],
  wrapDays:[{one:'سجّلت يومًا واحدًا',two:'سجّلت يومين',few:'سجّلت {0} أيام',many:'سجّلت {0} يومًا'},{one:'Vous avez noté {0} jour',other:'Vous avez noté {0} jours'},{one:'You logged {0} day',other:'You logged {0} days'}], wrapMood:['المزاج الأكثر حضورًا','Humeur la plus fréquente','Most frequent mood'],
  wrapBest:['أجمل لحظة','Le plus beau moment','The best moment'], wrapGood:[{one:'لحظة جيدة واحدة',two:'لحظتان جيدتان',few:'{0} لحظات جيدة',many:'{0} لحظة جيدة'},{one:'{0} bon moment',other:'{0} bons moments'},{one:'{0} good moment',other:'{0} good moments'}],
  wrapPlan:['الخطة الأكثر تطبيقًا','Plan le plus appliqué','Most applied plan'], wrapEnd:['خطوة صغيرة كل يوم تصنع فرقًا كبيرًا.','Un petit pas chaque jour fait une grande différence.','One small step a day makes a big difference.'],
  wrapBtn:['ملخص الشهر','Bilan du mois','Month recap'], wrapShare:['أرسله للمختص','Envoyer au spécialiste','Send to specialist'],
  mvIntroS:['كل نقطة مضيئة يوم سجّلتماه','Chaque point qui brille est un jour noté','Each glowing dot is a day you logged'],
  mvColors:['ألوان الشهر','Les couleurs du mois','The colours of the month'],
  mvColorsS:['كل خط يوم، ويطول مع اللحظات الجيدة','Chaque trait est un jour, plus haut avec les bons moments','Each line is a day, taller with good moments'],
  mvTimes:[{one:'حضر مرة واحدة هذا الشهر',two:'حضر مرتين هذا الشهر',few:'حضر {0} مرات هذا الشهر',many:'حضر {0} مرة هذا الشهر'},'{0} fois ce mois-ci',{one:'Once this month',other:'{0} times this month'}],
  mvMoments:['لحظات تستحق أن تبقى','Des moments à garder','Moments worth keeping'],
  mvHelp:['الأيام الطيبة جاءت غالبًا مع','Les bons jours venaient souvent avec','Good days often came with'],
  mvHelpN:['أيام طيبة: {0} من {1}',{one:'{0} bon jour sur {1}',other:'{0} bons jours sur {1}'},{one:'{0} good day out of {1}',other:'{0} good days out of {1}'}],
  mvStep:['خطوة إلى الأمام','Un pas en avant','A step forward'],
  mvMore:['لحظات جيدة أكثر من الشهر الماضي: +{0}',{one:'{0} bon moment de plus que le mois dernier',other:'{0} bons moments de plus que le mois dernier'},{one:'{0} more good moment than last month',other:'{0} more good moments than last month'}],
  mvTeenK:['صوت {0}','La voix de {0}','{0}’s voice'],
  mvTeen:['أيام شارك فيها {0} مزاجه: {1}',{one:'{0} a partagé son humeur {1} jour',other:'{0} a partagé son humeur {1} jours'},{one:'{0} shared a mood on {1} day',other:'{0} shared a mood on {1} days'}]
});
const NEEDS={'أن نتكلم':['أن نتكلم','Qu’on parle','To talk'],'وقتًا وحدي':['وقتًا وحدي','Du temps seul','Time alone'],'أن نخرج معًا':['أن نخرج معًا','Sortir ensemble','To go out together'],'مساعدة في الدراسة':['مساعدة في الدراسة','De l’aide pour l’école','Help with school'],'عناق':['عناق','Un câlin','A hug'],'لا شيء الآن':['لا شيء الآن','Rien pour l’instant','Nothing right now']};
const TALK=[
 [{ar:'ما أطرف شيء رأيته هذا الأسبوع؟',fr:'Quelle est la chose la plus drôle que tu as vue cette semaine ?',en:'What’s the funniest thing you saw this week?'},
  {ar:'لو استطعت أن تأكل طبقًا واحدًا كل يوم، ماذا تختار؟',fr:'Si tu pouvais manger un seul plat chaque jour, lequel ?',en:'If you could eat one dish every day, which would it be?'},
  {ar:'ما الأغنية أو المقطع الذي تسمعه كثيرًا هذه الأيام؟',fr:'Quelle chanson écoutes-tu en boucle en ce moment ?',en:'What song are you playing on repeat these days?'},
  {ar:'لو كان عندك يوم كامل بلا التزامات، كيف تقضيه؟',fr:'Une journée entière sans obligations, tu ferais quoi ?',en:'A whole day with no obligations — what would you do?'},
  {ar:'أي مكان في المغرب تحب أن نزوره معًا؟',fr:'Quel endroit au Maroc aimerais-tu qu’on visite ensemble ?',en:'Which place in Morocco would you like us to visit together?'},
  {ar:'ما المهارة التي تتمنى أن تتعلمها بسرعة؟',fr:'Quelle compétence aimerais-tu apprendre vite ?',en:'What skill do you wish you could learn fast?'}],
 [{ar:'متى شعرت بالفخر بنفسك مؤخرًا؟',fr:'Quand as-tu été fier de toi récemment ?',en:'When did you last feel proud of yourself?'},
  {ar:'ما الشيء الذي يقلقك أحيانًا ولا تتكلم عنه كثيرًا؟',fr:'Qu’est-ce qui t’inquiète parfois sans que tu en parles ?',en:'What worries you sometimes that you don’t talk about much?'},
  {ar:'من الصديق الذي تشعر معه بأنك على طبيعتك؟ لماذا؟',fr:'Avec quel ami te sens-tu toi-même ? Pourquoi ?',en:'Which friend lets you be yourself? Why?'},
  {ar:'ما الشيء الذي يفهمه الكبار خطأً عن جيلك؟',fr:'Qu’est-ce que les adultes comprennent mal à ta génération ?',en:'What do adults get wrong about your generation?'},
  {ar:'لو استطعت تغيير شيء واحد في مدرستك، ماذا يكون؟',fr:'Si tu pouvais changer une chose à l’école, laquelle ?',en:'If you could change one thing at school, what would it be?'},
  {ar:'ما الذي يساعدك على الهدوء عندما تغضب؟',fr:'Qu’est-ce qui t’aide à te calmer quand tu es en colère ?',en:'What helps you calm down when you’re angry?'}],
 [{ar:'ما أجمل ذكرى لنا معًا؟',fr:'Quel est notre plus beau souvenir ensemble ?',en:'What’s our best memory together?'},
  {ar:'ما الشيء الذي أفعله ويزعجك، وتريدني أن أغيّره؟',fr:'Qu’est-ce que je fais qui t’agace et que tu aimerais que je change ?',en:'What do I do that bothers you and you’d like me to change?'},
  {ar:'متى تشعر أنني أسمعك حقًا؟',fr:'Quand sens-tu que je t’écoute vraiment ?',en:'When do you feel I really listen to you?'},
  {ar:'ما القاعدة في البيت التي تراها غير عادلة؟ لنناقشها بهدوء.',fr:'Quelle règle de la maison trouves-tu injuste ? Parlons-en calmement.',en:'Which house rule feels unfair to you? Let’s discuss it calmly.'},
  {ar:'كيف تحب أن أشجّعك عندما تمرّ بيوم صعب؟',fr:'Comment aimes-tu que je t’encourage les jours difficiles ?',en:'How do you like me to encourage you on hard days?'},
  {ar:'ما الشيء الذي تتمنى أن نفعله معًا أكثر؟',fr:'Qu’aimerais-tu qu’on fasse plus souvent ensemble ?',en:'What do you wish we did together more often?'}],
 [{ar:'ما المادة التي يمرّ فيها الوقت بسرعة؟',fr:'Quelle matière fait passer le temps vite ?',en:'Which subject makes time fly?'},
  {ar:'من الأستاذ الذي تحب طريقته في الشرح؟ لماذا؟',fr:'Quel prof explique d’une façon que tu aimes ? Pourquoi ?',en:'Which teacher explains in a way you like? Why?'},
  {ar:'ما أصعب لحظة في يوم دراسي عادي؟',fr:'Quel est le moment le plus dur d’une journée de cours ordinaire ?',en:'What’s the hardest moment of a normal school day?'},
  {ar:'قبل امتحان صعب، ما الذي يساعدك أكثر مني؟',fr:'Avant un examen difficile, qu’est-ce qui t’aide le plus de ma part ?',en:'Before a hard exam, what helps you most from me?'},
  {ar:'ما الشيء الذي تعلّمته هذا الأسبوع وأعجبك؟',fr:'Qu’as-tu appris cette semaine qui t’a plu ?',en:'What did you learn this week that you liked?'},
  {ar:'هل في القسم شخص يبدو وحيدًا؟ ما الذي قد يساعده؟',fr:'Y a-t-il quelqu’un dans ta classe qui semble seul ? Qu’est-ce qui pourrait l’aider ?',en:'Is there someone in your class who seems alone? What could help them?'}],
 [{ar:'كيف تتخيّل نفسك بعد عشر سنوات؟',fr:'Comment t’imagines-tu dans dix ans ?',en:'How do you picture yourself in ten years?'},
  {ar:'ما العمل الذي يبدو لك ممتعًا، حتى لو كان غريبًا؟',fr:'Quel métier te semble passionnant, même s’il est étrange ?',en:'Which job seems exciting to you, even if it’s unusual?'},
  {ar:'ما الشيء الذي تريد أن تتقنه قبل أن تكبر؟',fr:'Qu’aimerais-tu savoir bien faire avant d’être adulte ?',en:'What would you like to be good at before you grow up?'},
  {ar:'لو عشت سنة في بلد آخر، أين تذهب؟',fr:'Si tu vivais un an dans un autre pays, où irais-tu ?',en:'If you lived for a year in another country, where would you go?'},
  {ar:'بأي صفة تحب أن يعرفك الناس؟',fr:'Pour quelle qualité aimerais-tu qu’on te connaisse ?',en:'What quality would you like people to know you for?'},
  {ar:'ما الذي يخيفك قليلًا في المستقبل، وما الذي يفرحك؟',fr:'Qu’est-ce qui te fait un peu peur dans l’avenir, et qu’est-ce qui te réjouit ?',en:'What scares you a little about the future, and what makes you glad?'}],
 [{ar:'لو استطعت أن تتكلم مع حيوان واحد، أيّه تختار؟',fr:'Si tu pouvais parler à un seul animal, lequel choisirais-tu ?',en:'If you could talk to one animal, which would you pick?'},
  {ar:'لو كانت لك قوة خارقة ليوم واحد، ماذا تفعل بها؟',fr:'Si tu avais un super-pouvoir pour un jour, tu en ferais quoi ?',en:'If you had a superpower for one day, what would you do with it?'},
  {ar:'لو تبادلنا الأدوار يومًا كاملًا، ما أول قرار تأخذه؟',fr:'Si on échangeait nos rôles pour une journée, quelle serait ta première décision ?',en:'If we swapped roles for a whole day, what would your first decision be?'},
  {ar:'لو صمّمت تطبيقًا يحتاجه كل المراهقين، ماذا يفعل؟',fr:'Si tu créais une appli dont tous les ados ont besoin, que ferait-elle ?',en:'If you designed an app every teen needs, what would it do?'},
  {ar:'لو كتبنا كتابًا عن عائلتنا، ما عنوانه؟',fr:'Si on écrivait un livre sur notre famille, quel serait son titre ?',en:'If we wrote a book about our family, what would its title be?'},
  {ar:'لو استطعت أن تعيش في أي زمن، أيّ زمن تختار؟',fr:'Si tu pouvais vivre à n’importe quelle époque, laquelle choisirais-tu ?',en:'If you could live in any time, which would you choose?'}]
];
GAMES.push({id:'talk',cat:'talk',c:'g2',ic:'chat',who:'together',mins:10,wide:true,t:{ar:'بطاقات الحوار',fr:'Cartes de dialogue',en:'Conversation cards'},d:{ar:'أسئلة تفتح حديثًا حقيقيًا على مائدة العشاء.',fr:'Des questions pour de vraies conversations à table.',en:'Questions that open real talk at dinner.'}});
Object.assign(T,{ spSpace:['مساحة المختص','Espace du spécialiste','Specialist space'] });
Object.assign(T,{
  newShort:['تدوين','Noter','Log'], quick:['دقيقة لك','Une minute pour vous','A minute for you'], lastDays:['الأيام الأخيرة','Derniers jours','Recent days'],
  olderDays:['عرض أيام أقدم','Voir les jours précédents','Show older days'], logDay:['سجّل يومك','Noter ma journée','Log your day'], viewDay:['اقرأ يومك','Relire ma journée','Read your day'],
  heroDone:['سجّلت يومك. أحسنت.','Journée notée. Bravo.','Your day is logged. Well done.'],
  noSpecialSub:['اضغط على القلب في أي يوم لتضيفه هنا.','Touchez le cœur d’une journée pour l’ajouter ici.','Tap the heart on any day to add it here.']
});

/* ---------------- game path, mood insights, avatars ---------------- */
const TAGS = {'المدرسة':['المدرسة','École','School'],'الهاتف':['الهاتف','Téléphone','Phone'],'النوم':['النوم','Sommeil','Sleep'],'الأصدقاء':['الأصدقاء','Amis','Friends'],'الرياضة':['الرياضة','Sport','Sport'],'وقت معًا':['وقت معًا','Temps ensemble','Time together'],'العائلة':['العائلة','Famille','Family'],'الصحة':['الصحة','Santé','Health'],'المصروف':['المصروف','Argent','Money']};
Object.assign(T,{
  shelfT:['رفّ اللحظات الجيدة','L’étagère des bons moments','Shelf of good moments'],
  pathT:['الطريق','Parcours','Path'], pathN:['المراحل المنجزة: {0} من {1}','Étapes faites : {0} sur {1}','Stages done: {0} of {1}'], pathStart:['ابدأ من هنا','Commencez ici','Start here'],
  pathEnd:['نهاية الطريق','Fin du parcours','End of the path'], pathDone:['أكملتما الطريق كله. أحسنتما.','Parcours terminé. Bravo à vous deux.','You finished the whole path. Well done.'],
  pathHint:['كل المراحل مفتوحة. يمكنكم البدء من أي واحدة.','Toutes les étapes sont ouvertes.','Every stage is open. Start anywhere.'],
  stageDone:['أكملتما المرحلة!','Étape terminée !','Stage complete!'], nextStage:['المرحلة التالية','Étape suivante','Next stage'],
  tagsQ:['بماذا يتعلق؟','De quoi s’agit-il ?','What was it about?'],
  insT:['ما الذي يتكرر مع مزاجك؟','Qu’est-ce qui revient avec votre humeur ?','What goes along with your mood?'], insS:['قارن بين الأيام الجيدة والأيام الصعبة','Comparez les bons jours et les jours difficiles','Compare good days and hard days'],
  insAll:['كل الأيام','Tous les jours','All days'], insD:['{0} يومًا','{0} jours','{0} days'],
  insGood:['الأيام الجيدة','Bons jours','Good days'], insHard:['الأيام الصعبة','Jours difficiles','Hard days'],
  insWithGood:['يتكرر مع الأيام الجيدة','Revient les bons jours','Shows up on good days'], insWithHard:['يتكرر مع الأيام الصعبة','Revient les jours difficiles','Shows up on hard days'],
  insGoodN:['أيام جيدة: {0} من {1}',{one:'{0} jour sur {1} était bon',other:'{0} jours sur {1} étaient bons'},{one:'{0} of {1} days was good',other:'{0} of {1} days were good'}], insHardN:['أيام صعبة: {0} من {1}',{one:'{0} jour sur {1} était difficile',other:'{0} jours sur {1} étaient difficiles'},{one:'{0} of {1} days was hard',other:'{0} of {1} days were hard'}],
  insNone:['لا يوجد فرق واضح بعد.','Pas encore de différence nette.','No clear difference yet.'],
  insFew:['سجّل المزاج في 7 أيام على الأقل لتظهر المقارنة. لديك الآن {0}.','Notez votre humeur au moins 7 jours pour comparer. Vous en avez {0}.','Log your mood on at least 7 days to compare. You have {0}.'],
  insNote:['الأيام الجيدة: هادئ ومتفائل. الأيام الصعبة: متعب وقلق وغاضب وحزين. يظهر الشيء إذا تكرر 3 مرات. هذا يعني أنهما جاءا معًا، لا أنه السبب. ناقشه مع المختص.','Bons jours : calme, optimiste. Jours difficiles : fatigué, anxieux, en colère, triste. Un élément apparaît à partir de 3 fois. Cela montre ce qui arrive ensemble, pas une cause. Parlez-en au spécialiste.','Good days: calm, hopeful. Hard days: tired, anxious, angry, sad. An item appears after 3 times. This shows what happens together, not what causes it. Discuss it with the specialist.'],
  insMe:['تصرّفك','Votre réaction','Your reaction'], insTeen:['رد فعل الابن','Réaction de l’ado','Teen’s reaction'], insTag:['الموضوع','Sujet','Topic'], insGoodM:['لحظة جيدة مسجّلة','Un bon moment noté','A good moment logged'],
  avT:['اختر الشخصية','Choisir un personnage','Choose a character'], avN:['شخصية {0}','Personnage {0}','Character {0}'], avUp:['استعمل صورة من الجهاز','Utiliser une photo','Use a photo'], avDef:['الرسم الأصلي','Dessin d’origine','Original drawing'], avTap:['اضغط لاختيار الشخصيات','Touchez pour choisir les personnages','Tap to choose your characters']
});

/* ---------------- new games: ideas and sources in docs/GAMES.md ---------------- */
GAMES.push(
 {id:'under',cat:'think',c:'g1',ic:'sparkle',who:'together',mins:4,t:{ar:'ما وراء الكلام',fr:'Derrière les mots',en:'Behind the words'},d:{ar:'صِلوا كل جملة قاسية بالحاجة التي قد تكون وراءها.',fr:'Relier une phrase dure au besoin qui se cache peut-être derrière.',en:'Join a hard sentence to the need that may be behind it.'}},
 {id:'wave',cat:'talk',c:'g0',ic:'pulse',who:'together',mins:8,t:{ar:'على الموجة نفسها',fr:'Sur la même longueur d’onde',en:'Same wavelength'},d:{ar:'ضع المؤشر سرًا، ودع الآخر يخمّن أين أنت.',fr:'Placez l’aiguille en secret, l’autre devine où vous êtes.',en:'Place the needle in secret and let the other guess where you are.'}}
);
Object.assign(T,{
  unHow:['اسحب خطًا بين الجملة وما قد يكون وراءها','Tracez une ligne entre la phrase et ce qu’elle cache peut-être','Draw a line from the words to what may be behind them'],
  unSaid:['ما يُقال','Ce qu’on dit','What is said'], unNeed:['ما قد يكون وراءه','Derrière, peut-être','Maybe behind it'],
  unSky:['السماء {0} من {1}','Ciel {0} sur {1}','Sky {0} of {1}'], unNot:['ليست هذه. بماذا قد يشعر من يقول هذه الجملة؟','Pas celle-ci. Que ressent peut-être la personne qui dit cela ?','Not this one. What might the person saying this be feeling?'],
  unYes:['نعم، ربما. اسأله لتتأكد.','Oui, peut-être. Posez la question pour être sûr.','Yes, maybe. Ask them to be sure.'], unFull:['اكتملت السماء. أي جملة تسمعونها في بيتكم؟','Le ciel est complet. Laquelle entendez-vous chez vous ?','The sky is complete. Which one do you hear at home?'],
  unPick:['اختر جملة تقولها اليوم بدل الكلام القاسي','Choisissez une phrase à dire aujourd’hui','Choose one sentence to say today'],
  unPicked:['قلها اليوم بصوتك، وبهدوء.','Dites-la aujourd’hui, calmement.','Say it out loud today, calmly.'],
  wvTurn:['الدور {0} من {1}','Tour {0} sur {1}','Round {0} of {1}'], wvSet:['{0}، أين أنت؟ ضع المؤشر ولا تُرِه لأحد.','{0}, où êtes-vous ? Placez l’aiguille en secret.','{0}, where are you? Place the needle in secret.'],
  wvHide:['أخفِ جوابي','Cacher ma réponse','Hide my answer'], wvPass:['أعطِ الهاتف لـ{0}','Passez le téléphone : {0}','Give the phone to {0}'], wvPassS:['الجواب مخفي الآن.','La réponse est cachée.','The answer is hidden now.'],
  wvHave:['الهاتف معي','J’ai le téléphone','I have the phone'], wvGuess:['{1}، أين مؤشر {0}؟','{1}, où est l’aiguille de {0} ?','{1}, where is {0}’s needle?'], wvLock:['هذا تخميني','C’est ma réponse','That is my guess'],
  wvR0:['على الموجة نفسها تمامًا!','Exactement la même onde !','Exactly the same wavelength!'], wvR1:['قريب جدًا','Tout près','Very close'], wvR2:['ليس بعيدًا','Pas loin','Not far'], wvR3:['مفاجأة! اكتشفت شيئًا جديدًا','Surprise ! Une chose nouvelle à découvrir','Surprise! You found out something new'],
  wvAsk:['اسأل {0}: ما الذي جعلك تختار هذا المكان؟','Demandez à {0} : pourquoi cet endroit ?','Ask {0}: what made you choose this spot?'], wvMe:['جواب {0}','Réponse de {0}','{0}’s answer'], wvIt:['تخمين {0}','Estimation de {0}','{0}’s guess'],
  wvTalk:['تكلّموا عن هذه أكثر','Parlez davantage de celle-ci','Talk more about this one'], wvDial:['المؤشر','Aiguille','Needle']
});
/** s: what is said, n: the need that may be behind it. Teens and parents both appear. */
const UNDER = [
 {s:{ar:'لا أحد يفهمني!',fr:'Personne ne me comprend !',en:'Nobody understands me!'},n:{ar:'اسمعني قبل أن تنصحني',fr:'Écoute-moi avant de me conseiller',en:'Listen to me before you advise me'}},
 {s:{ar:'المدرسة كلها بلا فائدة',fr:'L’école ne sert à rien',en:'School is useless'},n:{ar:'أنا متأخر في الدروس وأخاف أن أفشل',fr:'J’ai du retard et j’ai peur d’échouer',en:'I am behind and afraid of failing'}},
 {s:{ar:'اتركوني وحدي!',fr:'Laissez-moi tranquille !',en:'Leave me alone!'},n:{ar:'أحتاج وقتًا لأهدأ، ثم نتكلم',fr:'J’ai besoin de me calmer, puis on parle',en:'I need time to calm down, then we talk'}},
 {s:{ar:'كل أصدقائي مسموح لهم إلا أنا',fr:'Tous mes amis ont le droit, sauf moi',en:'All my friends are allowed except me'},n:{ar:'ثقوا بي أكثر، ولو بخطوة صغيرة',fr:'Faites-moi un peu plus confiance',en:'Trust me a little more'}},
 {s:{ar:'لماذا تقارنونني بغيري؟',fr:'Pourquoi me comparer aux autres ?',en:'Why do you compare me to others?'},n:{ar:'أريد أن تروا ما أنجح فيه',fr:'Je veux que vous voyiez mes réussites',en:'I want you to see what I do well'}},
 {s:{ar:'لا تدخلوا غرفتي!',fr:'N’entrez pas dans ma chambre !',en:'Stay out of my room!'},n:{ar:'أحتاج خصوصية واحترامًا',fr:'J’ai besoin d’intimité et de respect',en:'I need privacy and respect'}},
 {s:{ar:'الكل ضحك عليّ، لن أذهب غدًا',fr:'Tout le monde a ri, je n’irai pas demain',en:'Everyone laughed, I’m not going tomorrow'},n:{ar:'شعرت بالإحراج وأريد من يقف معي',fr:'J’ai eu honte et je veux du soutien',en:'I felt embarrassed and want someone on my side'}},
 {s:{ar:'أين كنت كل هذا الوقت؟!',fr:'Où étais-tu tout ce temps ?!',en:'Where have you been all this time?!'},n:{ar:'خفت عليك',fr:'J’ai eu peur pour toi',en:'I was scared for you'}},
 {s:{ar:'أنت دائمًا على الهاتف!',fr:'Tu es toujours sur ton téléphone !',en:'You are always on your phone!'},n:{ar:'اشتقت إلى وقتنا معًا',fr:'Nos moments ensemble me manquent',en:'I miss our time together'}},
 {s:{ar:'أنا من يفعل كل شيء في هذا البيت!',fr:'C’est moi qui fais tout ici !',en:'I do everything in this house!'},n:{ar:'أنا متعب وأحتاج مساعدة',fr:'Je suis à bout et j’ai besoin d’aide',en:'I am worn out and need help'}},
 {s:{ar:'لا ترفع صوتك عليّ!',fr:'Ne me parle pas sur ce ton !',en:'Don’t raise your voice at me!'},n:{ar:'جرحتني طريقة الكلام',fr:'Le ton m’a fait mal',en:'The way you spoke hurt me'}},
 {s:{ar:'مع من كنت تتكلم؟ أرني!',fr:'Tu parlais à qui ? Montre !',en:'Who were you talking to? Show me!'},n:{ar:'أخاف أن يؤذيك أحد على الإنترنت',fr:'J’ai peur qu’on te fasse du mal en ligne',en:'I worry someone online could hurt you'}}
];
/** Two ends of a line: each player says where they are. */
const WAVE = [
 {q:{ar:'عندما أغضب',fr:'Quand je suis en colère',en:'When I am angry'},a:{ar:'أريد أن أبقى وحدي',fr:'Je veux être seul·e',en:'I want to be alone'},b:{ar:'أريد من يسمعني',fr:'Je veux qu’on m’écoute',en:'I want someone to listen'}},
 {q:{ar:'يوم عطلة مثالي',fr:'Un jour de repos idéal',en:'A perfect day off'},a:{ar:'في البيت',fr:'À la maison',en:'At home'},b:{ar:'في الخارج',fr:'Dehors',en:'Outside'}},
 {q:{ar:'المفاجآت',fr:'Les surprises',en:'Surprises'},a:{ar:'تزعجني',fr:'Elles me dérangent',en:'They bother me'},b:{ar:'أحبها كثيرًا',fr:'Je les adore',en:'I love them'}},
 {q:{ar:'عندما أخطئ',fr:'Quand je me trompe',en:'When I make a mistake'},a:{ar:'أعترف فورًا',fr:'Je le dis tout de suite',en:'I say so right away'},b:{ar:'أحتاج وقتًا',fr:'Il me faut du temps',en:'I need time'}},
 {q:{ar:'في الصباح الباكر',fr:'Tôt le matin',en:'Early in the morning'},a:{ar:'لا تكلموني',fr:'Ne me parlez pas',en:'Don’t talk to me'},b:{ar:'نشيط وكثير الكلام',fr:'En forme et bavard·e',en:'Awake and chatty'}},
 {q:{ar:'المزاح عني أمام الآخرين',fr:'Les blagues sur moi devant les autres',en:'Jokes about me in front of others'},a:{ar:'يضايقني',fr:'Ça me gêne',en:'It bothers me'},b:{ar:'يضحكني',fr:'Ça me fait rire',en:'It makes me laugh'}},
 {q:{ar:'عندما أحزن',fr:'Quand je suis triste',en:'When I am sad'},a:{ar:'أخفي ذلك',fr:'Je le cache',en:'I hide it'},b:{ar:'أقول ذلك',fr:'Je le dis',en:'I say it'}},
 {q:{ar:'القرارات',fr:'Les décisions',en:'Decisions'},a:{ar:'أقرر بسرعة',fr:'Je décide vite',en:'I decide fast'},b:{ar:'أفكر طويلًا',fr:'Je réfléchis longtemps',en:'I think for a long time'}},
 {q:{ar:'عندما أنجح في شيء',fr:'Quand je réussis quelque chose',en:'When I do something well'},a:{ar:'كلمة بيننا تكفيني',fr:'Un mot entre nous me suffit',en:'A quiet word is enough'},b:{ar:'احتفلوا بي أمام الجميع',fr:'Fêtez-moi devant tout le monde',en:'Celebrate me in front of everyone'}},
 {q:{ar:'الضغط هذا الأسبوع',fr:'La pression cette semaine',en:'Pressure this week'},a:{ar:'خفيف',fr:'Légère',en:'Light'},b:{ar:'ثقيل جدًا',fr:'Très lourde',en:'Very heavy'}},
 {q:{ar:'الكلام عن مشاعري',fr:'Parler de mes émotions',en:'Talking about my feelings'},a:{ar:'صعب',fr:'Difficile',en:'Hard'},b:{ar:'سهل',fr:'Facile',en:'Easy'}},
 {q:{ar:'أفضل طريقة لحديث جدي',fr:'Pour une discussion sérieuse',en:'Best way to have a serious talk'},a:{ar:'ونحن نمشي',fr:'En marchant',en:'While walking'},b:{ar:'جالسين وجهًا لوجه',fr:'Assis face à face',en:'Sitting face to face'}},
 {q:{ar:'النصائح',fr:'Les conseils',en:'Advice'},a:{ar:'فقط إذا طلبتها',fr:'Seulement si je demande',en:'Only if I ask'},b:{ar:'مرحبًا بها دائمًا',fr:'Toujours bienvenus',en:'Always welcome'}},
 {q:{ar:'تغيير الخطة في آخر لحظة',fr:'Changer de plan à la dernière minute',en:'A last-minute change of plan'},a:{ar:'يوترني',fr:'Ça me stresse',en:'It stresses me'},b:{ar:'لا مشكلة',fr:'Aucun problème',en:'No problem'}}
];
GAMES.push(
 {id:'mandala',cat:'calm',c:'g4',ic:'sparkle',who:'together',mins:3,t:{ar:'رسمة واحدة بيدين',fr:'Un dessin à deux mains',en:'One drawing, two hands'},d:{ar:'ارسما معًا على إيقاع النفس. كل خط يصير زهرة.',fr:'Dessinez ensemble au rythme du souffle. Chaque trait devient une fleur.',en:'Draw together at the pace of your breath. Every line becomes a flower.'}},
 {id:'lights',cat:'act',c:'g5',ic:'home',who:'together',mins:5,t:{ar:'أضيئوا البيت',fr:'Éclairez la maison',en:'Light the house'},d:{ar:'كل ضغطة تغيّر النوافذ التي حولها. خططا معًا.',fr:'Chaque geste change les fenêtres voisines. Prévoyez ensemble.',en:'Every press changes the windows around it. Plan together.'}},
 {id:'echo',cat:'feel',c:'g3',ic:'refresh',who:'together',mins:4,t:{ar:'الصدى',fr:'L’écho',en:'The echo'},d:{ar:'أعد مشاعر الآخر بالترتيب، ثم أضف شعورك.',fr:'Répétez les émotions de l’autre, puis ajoutez la vôtre.',en:'Repeat the other’s feelings in order, then add your own.'}}
);
Object.assign(T,{
  mdHow:['اختر من يرسم، أو ارسما بإصبعين معًا','Choisissez qui dessine, ou dessinez à deux doigts','Choose who draws, or draw with two fingers at once'],
  mdUndo:['تراجع','Annuler','Undo'], mdClear:['امسح','Effacer','Clear'], mdDone:['انتهت الرسمة','Dessin terminé','The drawing is done'], mdArea:['مساحة الرسم','Zone de dessin','Drawing area'],
  mdSave:['احفظ الصورة','Enregistrer l’image','Save the picture'], mdEnd:['رسمتماها معًا. أي اسم تعطيانها؟','Vous l’avez faite ensemble. Quel nom lui donner ?','You made it together. What would you call it?'],
  ltLevel:['البيت {0} من {1}','Maison {0} sur {1}','House {0} of {1}'], ltTurn:['دور {0}. أضيئوا كل النوافذ.','Au tour de {0}. Allumez toutes les fenêtres.','{0}’s turn. Light every window.'],
  ltHint:['تلميح','Indice','Hint'], ltNew:['من البداية','Recommencer','Start over'], ltWin:['البيت كله مضيء!','Toute la maison est éclairée !','The whole house is lit!'], ltCell:['نافذة {0}','Fenêtre {0}','Window {0}'],
  ltS0:['ضغطة واحدة غيّرت ما حولها. الكلمة في البيت كذلك.','Un seul geste change ce qui l’entoure. Un mot aussi.','One press changed what was around it. So does a word at home.'],
  ltS1:['أحيانًا تنطفئ نافذة قبل أن يضيء البيت. الصبر جزء من الحل.','Parfois une fenêtre s’éteint avant que tout s’éclaire. La patience aide.','Sometimes a window goes dark before the house lights up. Patience is part of it.'],
  ltS2:['نجحتما لأن كل واحد فكّر في خطوة الآخر.','Vous avez réussi en pensant chacun au geste de l’autre.','You did it because each of you thought about the other’s move.'],
  ecAdd:['{0}، أضف شعورًا مرّ بك هذا الأسبوع، وقل متى','{0}, ajoutez une émotion de votre semaine et dites quand','{0}, add a feeling from your week and say when'],
  ecRep:['{0}، أعد المشاعر بالترتيب','{0}, répétez les émotions dans l’ordre','{0}, repeat the feelings in order'], ecWatch:['شاهدا السلسلة معًا','Regardez la suite ensemble','Watch the chain together'],
  ecNo:['ليس هذا. شاهدا السلسلة من جديد','Pas celle-ci. Regardez encore la suite','Not that one. Watch the chain again'], ecAgain:['أعد العرض','Revoir la suite','Show it again'],
  ecEnd:['ستة مشاعر سمعها كل واحد من الآخر. اسأله عن واحد منها.','Six émotions entendues l’un de l’autre. Posez une question sur l’une d’elles.','Six feelings you heard from each other. Ask about one of them.'], ecN:['{0} من {1} مشاعر',{one:'{0} émotion sur {1}',other:'{0} émotions sur {1}'},'{0} of {1} feelings']
});
/* ---------------- chapters: one story along the path, one sky for each finished chapter ---------------- */
/** sky: the key of its two colours in MOODFX (js/living.js). Every game stays open from the start. */
const CHAPTERS = [
 {sky:'sea',games:['box','mandala'],t:{ar:'نَفَس',fr:'Un souffle',en:'One breath'},s:{ar:'انطفأ ضوء البيت بعد خلاف. قبل البحث عن المصباح، خذا نفسًا.',fr:'La lumière s’est éteinte après une dispute. Avant de chercher la lampe, respirez.',en:'The lights went out after an argument. Before looking for the lamp, take a breath.'},n:{ar:'سماء البحر',fr:'Ciel de mer',en:'Sea sky'}},
 {sky:'dawn',games:['emo','therm','echo'],t:{ar:'أسماء المشاعر',fr:'Le nom des émotions',en:'Names for feelings'},s:{ar:'وجدتما المصباح. لا يضيء إلا إذا سمّى كل واحد ما يشعر به.',fr:'La lampe est là. Elle ne s’allume que si chacun nomme ce qu’il ressent.',en:'You found the lamp. It only lights when each of you names a feeling.'},n:{ar:'سماء الفجر',fr:'Ciel d’aube',en:'Dawn sky'}},
 {sky:'night',games:['tri','dist','reframe','under'],t:{ar:'ظلال على الجدار',fr:'Des ombres au mur',en:'Shadows on the wall'},s:{ar:'على الجدار ظلال كبيرة. اقتربا بالمصباح وانظرا ما هي حقًا.',fr:'Au mur, de grandes ombres. Approchez la lampe pour voir ce qu’elles sont.',en:'There are big shadows on the wall. Bring the lamp closer and see what they are.'},n:{ar:'سماء الليل',fr:'Ciel de nuit',en:'Night sky'}},
 {sky:'garden',games:['wave','talk'],t:{ar:'ضوءان في غرفة واحدة',fr:'Deux lumières, une pièce',en:'Two lights, one room'},s:{ar:'صار في يد كل واحد ضوء. اجلسا قريبًا وتكلّما.',fr:'Chacun a maintenant sa lumière. Asseyez-vous et parlez.',en:'Now each of you holds a light. Sit close and talk.'},n:{ar:'سماء الحديقة',fr:'Ciel de jardin',en:'Garden sky'}},
 {sky:'feast',games:['lights','ps','chart'],t:{ar:'بيت مضيء',fr:'Une maison éclairée',en:'A house full of light'},s:{ar:'بقي أن يصل الضوء إلى كل غرفة، وأن تحافظا عليه كل يوم.',fr:'Il reste à éclairer chaque pièce, et à garder la lumière chaque jour.',en:'All that is left is to light every room, and keep it lit each day.'},n:{ar:'سماء العيد',fr:'Ciel de fête',en:'Feast sky'}},
 {sky:'aurora',games:['sides'],t:{ar:'الجانب الآخر',fr:'L’autre côté',en:'The other side'},s:{ar:'صار البيت مضيئًا. وفي المرآة يظهر ما لا نراه من مكاننا: الجانب الآخر من كل قصة.',fr:'La maison est éclairée. Dans le miroir apparaît ce qu’on ne voit pas de sa place : l’autre côté de chaque histoire.',en:'The house is lit. In the mirror you see what you cannot see from where you stand: the other side of every story.'},n:{ar:'سماء الشفق القطبي',fr:'Ciel des aurores',en:'Aurora sky'}},
 {sky:'prism',games:['wheel'],t:{ar:'ألوان البيت',fr:'Les couleurs de la maison',en:'The colours of home'},s:{ar:'في الضوء تظهر الألوان. لكل شعور لون، ولكل لون أسماء كثيرة.',fr:'Dans la lumière, les couleurs apparaissent. Chaque émotion a sa couleur, et chaque couleur a plusieurs noms.',en:'In the light, colours appear. Each feeling has a colour, and each colour has many names.'},n:{ar:'سماء قوس قزح',fr:'Ciel arc-en-ciel',en:'Rainbow sky'}},
 {sky:'cosmos',games:['senses','stars'],t:{ar:'سماؤنا',fr:'Notre ciel',en:'Our sky'},s:{ar:'في آخر الليل يهدأ البيت وتظهر فوقه النجوم. ارسما منها ذكرى جميلة عشتماها معًا.',fr:'Tard le soir, la maison se calme et les étoiles apparaissent. Dessinez avec elles un beau souvenir partagé.',en:'Late at night the house grows quiet and the stars come out. Use them to draw a good memory you share.'},n:{ar:'سماء النجوم',fr:'Ciel étoilé',en:'Starry sky'}}
];
/** Order of the stages on the game path. */
const PATH = CHAPTERS.flatMap(c => c.games);
Object.assign(T,{
  chShow:['اعرض مسار الفصل','Voir le chemin du chapitre','Show the chapter path'], chFold:['اطوِ المسار','Replier le chemin','Fold the path'],
  chN:['الفصل {0}','Chapitre {0}','Chapter {0}'], chDone:['أكملتما الفصل {0}','Chapitre {0} terminé','Chapter {0} finished'], chWon:['هديتكما: {0}','Votre cadeau : {0}','Your gift: {0}'],
  chLock:['{0} · بقي {1}','{0} · encore {1}','{0} · {1} to go'], chUse:['لوّنوا السماء بها','Utiliser ce ciel','Use this sky'], chOn:['هذه سماؤكم الآن','C’est votre ciel','This is your sky now'],
  chWhere:['تظهر في صفحة الألعاب، وفي باقي الصفحات قبل تسجيل المزاج.','Visible dans les jeux, et ailleurs avant de noter l’humeur.','You see it in the games, and on other pages until you log a mood.']
});
/* ---------------- more questions for the first games ---------------- */
TRI.push(
 {ar:'«إن قلت رأيي سيغضب مني.»',fr:'« Si je donne mon avis, il va se fâcher. »',en:'“If I say what I think, they’ll get angry.”',a:0},
 {ar:'«أستطيع أن أتعلم هذا الدرس إذا طلبت المساعدة.»',fr:'« Je peux comprendre ce cours si je demande de l’aide. »',en:'“I can learn this lesson if I ask for help.”',a:0},
 {ar:'خوف خفيف قبل الكلام أمام القسم.',fr:'Une petite peur avant de parler devant la classe.',en:'A little fear before speaking in front of the class.',a:1},
 {ar:'فخر عندما رأيت العلامة.',fr:'De la fierté en voyant la note.',en:'Pride when I saw the mark.',a:1},
 {ar:'كتبت له رسالة قصيرة أعتذر فيها.',fr:'Je lui ai écrit un petit mot pour m’excuser.',en:'I wrote a short note to say sorry.',a:2},
 {ar:'أغلقت الهاتف ونزلت إلى العشاء.',fr:'J’ai posé le téléphone et je suis venu dîner.',en:'I put the phone away and came down to dinner.',a:2}
);
DISTQ.push(
 {ar:'«نظر إليّ الأستاذ، أكيد يظن أنني لم أدرس.»',fr:'« Le prof m’a regardé, il pense sûrement que je n’ai pas révisé. »',en:'“The teacher looked at me, he must think I didn’t study.”',a:1},
 {ar:'«تأخرت ربع ساعة، لا بد أن حادثًا وقع.»',fr:'« Un quart d’heure de retard : il y a eu un accident, c’est sûr. »',en:'“Fifteen minutes late: there must have been an accident.”',a:2},
 {ar:'«إذا لم أكن الأول فلا قيمة لما فعلته.»',fr:'« Si je ne suis pas premier, ça ne vaut rien. »',en:'“If I’m not first, what I did is worthless.”',a:3},
 {ar:'«أنا غبي.»',fr:'« Je suis nul. »',en:'“I’m stupid.”',a:4},
 {ar:'«أبي لا يوافق على أي شيء أطلبه أبدًا.»',fr:'« Mon père ne dit jamais oui. »',en:'“My dad never says yes to anything.”',a:0},
 {ar:'«إمّا أن تثقوا بي تمامًا أو لا تثقوا بي.»',fr:'« Soit vous me faites totalement confiance, soit pas du tout. »',en:'“Either you trust me completely or not at all.”',a:3}
);
REFRAME.push(
 {q:{ar:'«(للابن) رسبت في الفرض، انتهى كل شيء.»',fr:'« (Ado) J’ai raté le contrôle, tout est fini. »',en:'“(Teen) I failed the test, it’s all over.”'},
  o:[{ar:'«فرض واحد صعب. أعرف الآن ما يجب أن أراجعه.»',fr:'« Un contrôle difficile. Je sais maintenant quoi revoir. »',en:'“One hard test. Now I know what to go over.”'},
     {ar:'«سأخفي الورقة.»',fr:'« Je vais cacher la copie. »',en:'“I’ll hide the paper.”'},
     {ar:'«الأستاذ يكرهني.»',fr:'« Le prof me déteste. »',en:'“The teacher hates me.”'}],a:0},
 {q:{ar:'«يخفي عني كل شيء.»',fr:'« Il me cache tout. »',en:'“He hides everything from me.”'},
  o:[{ar:'«سأفتش هاتفه الليلة.»',fr:'« Je vais fouiller son téléphone ce soir. »',en:'“I’ll search his phone tonight.”'},
     {ar:'«يحتفظ ببعض الأمور لنفسه. سأترك الباب مفتوحًا للكلام.»',fr:'« Il garde certaines choses pour lui. Je laisse la porte ouverte. »',en:'“He keeps some things to himself. I’ll keep the door open.”'},
     {ar:'«أكيد يفعل شيئًا سيئًا.»',fr:'« Il fait sûrement une bêtise. »',en:'“He must be doing something bad.”'}],a:1},
 {q:{ar:'«(للابن) كل الناس ينظرون إليّ.»',fr:'« (Ado) Tout le monde me regarde. »',en:'“(Teen) Everyone is staring at me.”'},
  o:[{ar:'«لن أخرج بعد اليوم.»',fr:'« Je ne sortirai plus. »',en:'“I’m never going out again.”'},
     {ar:'«شكلي هو المشكلة.»',fr:'« C’est mon apparence le problème. »',en:'“My looks are the problem.”'},
     {ar:'«أغلبهم مشغولون بأنفسهم، كما أنشغل أنا بنفسي.»',fr:'« La plupart pensent à eux-mêmes, comme moi. »',en:'“Most of them are busy with themselves, just like me.”'}],a:2}
);
EMO.push(
 {q:{ar:'وصلته دعوة من أصدقاء جدد إلى مباراة.',fr:'De nouveaux amis l’ont invité à un match.',en:'New friends invited him to a match.'},o:[{ar:'حماس',fr:'Enthousiaste',en:'Excited'},{ar:'ذنب',fr:'Coupable',en:'Guilty'},{ar:'ملل',fr:'Ennuyé',en:'Bored'}],a:0},
 {q:{ar:'كسر كأس أمه المفضلة ولم يخبرها بعد.',fr:'Il a cassé la tasse préférée de sa mère et ne l’a pas encore dit.',en:'He broke his mum’s favourite cup and hasn’t told her yet.'},o:[{ar:'فخر',fr:'Fier',en:'Proud'},{ar:'ذنب',fr:'Coupable',en:'Guilty'},{ar:'حماس',fr:'Enthousiaste',en:'Excited'}],a:1},
 {q:{ar:'حصل صديقه على الهاتف الذي كان يتمناه.',fr:'Son ami a eu le téléphone dont il rêvait.',en:'His friend got the phone he had been wishing for.'},o:[{ar:'ارتياح',fr:'Soulagé',en:'Relieved'},{ar:'خوف',fr:'Effrayé',en:'Scared'},{ar:'غيرة',fr:'Jaloux',en:'Jealous'}],a:2},
 {q:{ar:'بقيت أخته بجانبه طوال الليل وهو مريض.',fr:'Sa sœur est restée près de lui toute la nuit quand il était malade.',en:'His sister stayed beside him all night when he was ill.'},o:[{ar:'امتنان',fr:'Reconnaissant',en:'Grateful'},{ar:'إحراج',fr:'Gêné',en:'Embarrassed'},{ar:'غضب',fr:'En colère',en:'Angry'}],a:0},
 {q:{ar:'انتقل أعز أصدقائه إلى مدينة أخرى.',fr:'Son meilleur ami a déménagé dans une autre ville.',en:'His best friend moved to another city.'},o:[{ar:'فخر',fr:'Fier',en:'Proud'},{ar:'حزن',fr:'Triste',en:'Sad'},{ar:'انزعاج',fr:'Agacé',en:'Annoyed'}],a:1},
 {q:{ar:'أعاد الواجب ثلاث مرات ولم ينجح.',fr:'Il a refait l’exercice trois fois sans y arriver.',en:'He redid the exercise three times and still couldn’t do it.'},o:[{ar:'غيرة',fr:'Jaloux',en:'Jealous'},{ar:'حماس',fr:'Enthousiaste',en:'Excited'},{ar:'إحباط',fr:'Frustré',en:'Frustrated'}],a:2}
);
Object.assign(T,{
  rvT:['لنراجع هذه معًا','À revoir ensemble','Look at these again together'], rvAll:['أصبتما في كل الأسئلة. أيها يشبه موقفًا عشتموه؟','Tout est juste. Laquelle ressemble à une situation vécue ?','All correct. Which one is like something you have lived?'],
  bx2:['دورتان','2 tours','2 rounds'], bx3:['3 دورات','3 tours','3 rounds'], bx4:['4 دورات','4 tours','4 rounds'], thHist:['آخر المرات','Les dernières fois','The last few times'], thBA:['قبل التهدئة وبعدها','Avant et après s’être apaisé','Before and after calming down'], psYours:['خطتكم','Votre plan','Your plan']
});
Object.assign(T,{ fxT:['الحركة والمؤثرات','Mouvement et effets','Motion and effects'], fxOn:['كاملة','Complets','Full'], fxOff:['هادئة','Calmes','Calm'], fxS:['التلقائي يخفف المؤثرات إذا كان الهاتف بطيئًا.','Auto allège les effets si le téléphone est lent.','Auto makes the effects lighter if the phone is slow.'] });
Object.assign(T,{ aPrev:['السابق','Précédent','Previous'], aNext:['التالي','Suivant','Next'], aDate:['تاريخ اليوم','Date du jour','Date of the day'], aNav:['أقسام التطبيق','Sections de l’application','App sections'] });
Object.assign(T,{
  ysLabel:['سماء سنة {0}، الأيام المسجّلة: {1}','Ciel de {0}, jours notés : {1}','Sky of {0}, days logged: {1}'],
  ysHint:['كل نجمة يوم بلون مزاجه. النجمة الأكبر فيها لحظات جيدة أكثر. اضغط على نجمة.','Chaque étoile est un jour, de la couleur de son humeur. Plus elle est grande, plus il y a de bons moments. Touchez une étoile.','Each star is a day in the colour of its mood. Bigger stars hold more good moments. Tap a star.'],
  ysNone:['سجّل أول يوم لتضيء أول نجمة.','Notez un premier jour pour allumer la première étoile.','Log a first day to light the first star.']
});
/* ---------------- more situations, phrases and challenges ---------------- */
{ const more = {
  anger:{ar:'أريد أن أفهمك، ولا أستطيع ذلك ونحن نصرخ. نأخذ خمس دقائق ثم نكمل؟',fr:'Je veux te comprendre, et je n’y arrive pas quand on crie. Cinq minutes de pause ?',en:'I want to understand you, and I can’t while we shout. Five minutes, then we go on?'},
  refuse:{ar:'ما الجزء الذي تستطيع فعله الآن، ولو كان صغيرًا؟',fr:'Quelle petite partie pourrais-tu faire maintenant ?',en:'Which part could you do now, even a small one?'},
  screens:{ar:'أرني ما يعجبك في هذه اللعبة. أريد أن أفهمها.',fr:'Montre-moi ce qui te plaît dans ce jeu. J’aimerais comprendre.',en:'Show me what you like in this game. I want to understand it.'},
  study:{ar:'لنختر درسًا واحدًا الليلة، لا كل شيء.',fr:'Choisissons une seule leçon ce soir, pas tout.',en:'Let’s pick one lesson tonight, not everything.'},
  silence:{ar:'إن كان الكلام صعبًا، اكتب لي رسالة. سأقرؤها ولن أغضب.',fr:'Si c’est difficile de parler, écris-moi. Je lirai sans me fâcher.',en:'If talking is hard, write to me. I’ll read it and I won’t get angry.'},
  repair:{ar:'في المرة القادمة سأخرج من الغرفة وأهدأ قبل أن أتكلم.',fr:'La prochaine fois, je sortirai me calmer avant de parler.',en:'Next time I’ll step out and calm down before I speak.'}
  }; SITS.forEach(x => { if (more[x.id]) x.say.push(more[x.id]); }); }
SITS.push(
 {id:'friends',c:'g3',l:{ar:'الأصدقاء والضغط',fr:'Amis et pression',en:'Friends and pressure'},
  say:[{ar:'أخبرني عن أصدقائك. ما الذي تحبه فيهم؟',fr:'Parle-moi de tes amis. Qu’est-ce que tu aimes chez eux ?',en:'Tell me about your friends. What do you like about them?'},
       {ar:'إذا طلب منك أحد شيئًا لا يريحك، يمكنك أن تتصل بي في أي وقت وآتي لأخذك.',fr:'Si on te pousse à faire quelque chose qui te gêne, appelle-moi à toute heure, je viens te chercher.',en:'If someone pushes you into something that feels wrong, call me any time and I’ll come and get you.'},
       {ar:'إذا كان أحد يؤذيك أو يسخر منك، فالخطأ ليس منك. سنبحث عن الحل معًا.',fr:'Si quelqu’un te fait du mal ou se moque de toi, ce n’est pas ta faute. On cherchera une solution ensemble.',en:'If someone hurts you or mocks you, it isn’t your fault. We’ll find a way together.'}],
  avoid:{ar:'«أصدقاؤك كلهم سيئون.»',fr:'« Tes amis sont tous nuls. »',en:'“All your friends are bad.”'}},
 {id:'sleep',c:'g1',l:{ar:'السهر والنوم',fr:'Coucher tardif',en:'Late nights'},
  say:[{ar:'متى تشعر بالنعاس عادة؟ لنختر ساعة تناسبك وتناسب المدرسة.',fr:'Vers quelle heure as-tu sommeil ? Choisissons une heure qui aille aussi pour l’école.',en:'When do you usually get sleepy? Let’s choose a time that also works for school.'},
       {ar:'الليلة نضع كل الهواتف في الصالون، وهاتفي معها.',fr:'Ce soir, tous les téléphones dorment au salon, le mien aussi.',en:'Tonight all the phones sleep in the living room, mine too.'},
       {ar:'هل هناك شيء تفكر فيه يمنعك من النوم؟',fr:'Est-ce qu’une pensée t’empêche de dormir ?',en:'Is there something on your mind that keeps you awake?'}],
  avoid:{ar:'إطفاء الإنترنت فجأة دون كلام.',fr:'Couper internet d’un coup, sans un mot.',en:'Cutting the internet suddenly without a word.'}},
 {id:'money',c:'g5',l:{ar:'المصروف والطلبات',fr:'Argent et demandes',en:'Money and requests'},
  say:[{ar:'لا أستطيع شراءه هذا الشهر. لنرَ معًا كيف ندّخر له.',fr:'Je ne peux pas l’acheter ce mois-ci. Voyons comment économiser ensemble.',en:'I can’t buy it this month. Let’s see how we can save for it.'},
       {ar:'ما الذي يعجبك فيه؟ ساعدني لأفهم لماذا هو مهم لك.',fr:'Qu’est-ce qui te plaît dedans ? Aide-moi à comprendre pourquoi c’est important.',en:'What do you like about it? Help me see why it matters to you.'},
       {ar:'هذا مصروف الأسبوع. أنت تقرر كيف توزعه.',fr:'Voici l’argent de la semaine. C’est toi qui décides comment le répartir.',en:'This is your money for the week. You decide how to split it.'}],
  avoid:{ar:'«هل تظن أن المال ينزل من السماء؟»',fr:'« Tu crois que l’argent tombe du ciel ? »',en:'“Do you think money grows on trees?”'}},
 {id:'trust',c:'g0',l:{ar:'كذب أو إخفاء',fr:'Mensonge ou secret',en:'Lying or hiding'},
  say:[{ar:'أعرف أن الحقيقة غير ما قلته لي. أريد أن أفهم ما الذي جعل قولها صعبًا.',fr:'Je sais que ce n’est pas la vérité. J’aimerais comprendre ce qui la rendait difficile à dire.',en:'I know that isn’t the truth. I want to understand what made it hard to say.'},
       {ar:'شكرًا لأنك قلت الحقيقة. أعرف أن ذلك لم يكن سهلًا.',fr:'Merci d’avoir dit la vérité. Je sais que ce n’était pas facile.',en:'Thank you for telling the truth. I know it wasn’t easy.'},
       {ar:'الثقة تعود خطوة خطوة. ما أول خطوة نتفق عليها؟',fr:'La confiance revient pas à pas. Quel premier pas choisit-on ?',en:'Trust comes back step by step. Which first step do we agree on?'}],
  avoid:{ar:'«أنت كذاب، لن أصدقك بعد اليوم.»',fr:'« Tu es un menteur, je ne te croirai plus. »',en:'“You’re a liar, I’ll never believe you again.”'}}
);
CHALLENGES.push(
 {ar:'اطرق باب غرفته وانتظر جوابه قبل أن تدخل.',fr:'Frappez à sa porte et attendez sa réponse avant d’entrer.',en:'Knock on their door and wait for an answer before going in.'},
 {ar:'اطلب منه أن يعلّمك شيئًا يتقنه.',fr:'Demandez-lui de vous apprendre quelque chose qu’il maîtrise.',en:'Ask them to teach you something they are good at.'},
 {ar:'حضّرا وجبة أو كأس شاي معًا.',fr:'Préparez ensemble un repas ou un thé.',en:'Make a meal or a pot of tea together.'},
 {ar:'حين يحكي لك مشكلة، اسأله: هل تريد حلًا أم تريد من يسمعك؟',fr:'Quand il raconte un problème, demandez : « Tu veux une solution ou une écoute ? »',en:'When they share a problem, ask: “Do you want a solution, or someone to listen?”'},
 {ar:'استمع معه إلى أغنية يحبها، دون تعليق عليها.',fr:'Écoutez avec lui une chanson qu’il aime, sans la commenter.',en:'Listen to a song they like with them, without commenting on it.'},
 {ar:'أعد بكلماتك ما قاله لك، واسأله: هل فهمتك جيدًا؟',fr:'Redites avec vos mots ce qu’il a dit : « Est-ce que j’ai bien compris ? »',en:'Say back what they told you in your own words, then ask: “Did I get that right?”'},
 {ar:'احكِ له عن خطأ ارتكبته في عمره وما تعلمته منه.',fr:'Racontez une erreur faite à son âge et ce qu’elle vous a appris.',en:'Tell them about a mistake you made at their age and what it taught you.'},
 {ar:'اشكره على شيء صغير فعله اليوم في البيت.',fr:'Remerciez-le pour une petite chose faite aujourd’hui à la maison.',en:'Thank them for one small thing they did at home today.'},
 {ar:'اخرجا معًا ربع ساعة، ودعه يختار الطريق.',fr:'Sortez un quart d’heure ensemble et laissez-le choisir le chemin.',en:'Go out together for fifteen minutes and let them choose the way.'},
 {ar:'ضع هاتفك بعيدًا أثناء العشاء الليلة.',fr:'Ce soir, éloignez votre téléphone pendant le dîner.',en:'Keep your phone away during dinner tonight.'},
 {ar:'اكتب له رسالة قصيرة تقول فيها إنك فخور به، واذكر السبب.',fr:'Écrivez-lui un petit mot : vous êtes fier·ère de lui, et pourquoi.',en:'Write them a short note saying you are proud of them, and why.'},
 {ar:'حوّل أمرًا واحدًا إلى سؤال: «متى تريد أن ترتب غرفتك؟»',fr:'Transformez un ordre en question : « Quand veux-tu ranger ta chambre ? »',en:'Turn one order into a question: “When would you like to tidy your room?”'},
 {ar:'اسأله عن صديق يحبه، واسمع دون أن تحكم عليه.',fr:'Demandez des nouvelles d’un ami, et écoutez sans juger.',en:'Ask about a friend they like, and listen without judging.'},
 {ar:'خططا معًا لشيء ممتع وبسيط في نهاية الأسبوع.',fr:'Prévoyez ensemble une chose simple et agréable pour le week-end.',en:'Plan one simple, pleasant thing together for the weekend.'}
);

/* ideas for the teen's small wins */
const TEEN_WINS = [
 {ar:'طلبت المساعدة',fr:'J’ai demandé de l’aide',en:'I asked for help'},
 {ar:'أنهيت شيئًا أجّلته',fr:'J’ai fini un truc que je repoussais',en:'I finished something I put off'},
 {ar:'كنت لطيفًا مع أحد',fr:'J’ai été gentil·le avec quelqu’un',en:'I was kind to someone'},
 {ar:'جرّبت شيئًا جديدًا',fr:'J’ai essayé quelque chose de nouveau',en:'I tried something new'},
 {ar:'أخذت استراحة حين احتجتها',fr:'J’ai fait une pause quand il fallait',en:'I took a break when I needed it'},
 {ar:'قلت ما أشعر به',fr:'J’ai dit ce que je ressens',en:'I said how I feel'}
];

/* ---------------- two sides of the story (I3): a scene seen by the parent, then the teen's side. Invented scenes, no right or wrong. ---------------- */
const SIDES = [
 {p:{ar:'دخل ابني إلى البيت وذهب مباشرة إلى غرفته دون أن يسلّم.',fr:'Mon fils est rentré et il est allé droit dans sa chambre sans dire bonjour.',en:'My son came home and went straight to his room without saying hello.'},
  o:[{ar:'لا يهتمّ بنا.',fr:'Il se moque de nous.',en:'He doesn’t care about us.'},{ar:'كان يومه صعبًا واحتاج لحظة وحده.',fr:'Sa journée a été dure, il avait besoin d’un moment seul.',en:'He had a hard day and needed a moment alone.'},{ar:'يخفي شيئًا.',fr:'Il cache quelque chose.',en:'He’s hiding something.'}],a:1,
  t:{ar:'«الحافلة كانت مزدحمة، وصديق تجاهلني. احتجت عشر دقائق من الهدوء قبل أن أتكلم.»',fr:'« Le bus était bondé et un ami m’a ignoré. J’avais besoin de dix minutes de calme avant de parler. »',en:'“The bus was packed and a friend ignored me. I needed ten quiet minutes before talking.”'},
  n:{ar:'الصمت كثيرًا ما يكون استراحة، لا رفضًا.',fr:'Le silence est souvent une pause, pas un rejet.',en:'Silence is often a pause, not a rejection.'}},
 {p:{ar:'سألت ابنتي عن الامتحان فقالت «عادي» وغيّرت الموضوع.',fr:'J’ai demandé à ma fille comment s’était passé l’examen, elle a dit « ça va » et a changé de sujet.',en:'I asked my daughter about the test; she said “fine” and changed the subject.'},
  o:[{ar:'لا تريد أن تكلّمني أبدًا.',fr:'Elle ne veut jamais me parler.',en:'She never wants to talk to me.'},{ar:'لم تذهب إلى الامتحان.',fr:'Elle n’est pas allée à l’examen.',en:'She skipped the test.'},{ar:'تظن أنه لم يكن جيدًا وتخاف أن أحزن.',fr:'Elle pense que ça s’est mal passé et a peur de me décevoir.',en:'She thinks it went badly and is afraid I’ll be let down.'}],a:2,
  t:{ar:'«أظن أنني أخطأت كثيرًا. خفت أن أرى الحزن في وجهك.»',fr:'« Je crois que j’ai fait beaucoup d’erreurs. J’avais peur de voir la déception sur ton visage. »',en:'“I think I made a lot of mistakes. I was scared to see disappointment on your face.”'},
  n:{ar:'السؤال الهادئ يترك مكانًا للأخبار الصعبة.',fr:'Une question calme laisse de la place aux mauvaises nouvelles.',en:'A calm question leaves room for bad news.'}},
 {p:{ar:'ابني على هاتفه مرة أخرى أثناء العشاء.',fr:'Mon fils est encore sur son téléphone pendant le dîner.',en:'My son is on his phone at dinner again.'},
  o:[{ar:'صديق كان يمرّ بشيء صعب وكان يردّ عليه.',fr:'Un ami traversait un moment difficile et il lui répondait.',en:'A friend was going through something and he was answering.'},{ar:'يجدنا مملّين.',fr:'Il nous trouve ennuyeux.',en:'He finds us boring.'},{ar:'يريد أن يستفزّني.',fr:'Il veut me provoquer.',en:'He wants to provoke me.'}],a:0,
  t:{ar:'«صديقي كان حزينًا ولم أرد أن أتركه وحده. كان عليّ أن أقول لكم.»',fr:'« Mon ami était triste et je ne voulais pas le laisser seul. J’aurais dû vous le dire. »',en:'“My friend was sad and I didn’t want to leave him alone. I should have told you.”'},
  n:{ar:'اسأل ماذا يحدث قبل أن تطلب التوقف.',fr:'Demandez ce qui se passe avant de demander d’arrêter.',en:'Ask what is going on before asking them to stop.'}},
 {p:{ar:'غضبت ابنتي لأنني دخلت غرفتها دون أن أطرق الباب.',fr:'Ma fille s’est fâchée parce que je suis entré·e dans sa chambre sans frapper.',en:'My daughter got angry because I walked into her room without knocking.'},
  o:[{ar:'عندها ما تخفيه.',fr:'Elle a quelque chose à cacher.',en:'She has something to hide.'},{ar:'تحتاج مكانًا خاصًا بها، مثل الكبار.',fr:'Elle a besoin d’un espace à elle, comme les adultes.',en:'She needs a space of her own, like adults do.'},{ar:'لا تقدّر ما نفعله لها.',fr:'Elle n’apprécie pas ce qu’on fait pour elle.',en:'She doesn’t value what we do for her.'}],a:1,
  t:{ar:'«غرفتي هي المكان الوحيد الذي هو لي. حين تطرق الباب أشعر أنك تثق بي.»',fr:'« Ma chambre est le seul endroit à moi. Quand tu frappes, je sens que tu me fais confiance. »',en:'“My room is the only place that’s mine. When you knock, I feel you trust me.”'},
  n:{ar:'الخصوصية حاجة في هذا العمر، لا علامة مشكلة.',fr:'L’intimité est un besoin à cet âge, pas un signe de problème.',en:'Privacy is a need at this age, not a sign of trouble.'}},
 {p:{ar:'قال ابني «أنت لا تفهمني أبدًا» وأغلق الباب بقوة.',fr:'Mon fils a dit « tu ne me comprends jamais » et a claqué la porte.',en:'My son said “you never understand me” and slammed the door.'},
  o:[{ar:'يريد أن يجرحني.',fr:'Il veut me blesser.',en:'He wants to hurt me.'},{ar:'يظن حقًا أنني لا أفهمه في أي شيء.',fr:'Il pense vraiment que je ne le comprends jamais.',en:'He truly thinks I never understand him.'},{ar:'لم يشعر بأنه مسموع، فخرجت الكلمات أكبر مما يقصد.',fr:'Il ne s’est pas senti écouté et les mots sont sortis plus forts que prévu.',en:'He didn’t feel heard and the words came out bigger than he meant.'}],a:2,
  t:{ar:'«كنت متضايقًا، وخرجت الكلمات أكبر مما أردت. أريد فقط أن تسمعني حتى النهاية.»',fr:'« J’étais blessé et les mots sont sortis plus forts que je voulais. Je veux juste que tu m’écoutes jusqu’au bout. »',en:'“I was hurt and the words came out bigger than I wanted. I just want you to hear me to the end.”'},
  n:{ar:'الكلمات الكبيرة تحمل غالبًا طلبًا صغيرًا وحقيقيًا.',fr:'Les grands mots cachent souvent une petite demande bien réelle.',en:'Big words often carry a small, real request.'}},
 {p:{ar:'قالت ابنتي إنها لا تريد الذهاب إلى الزيارة العائلية.',fr:'Ma fille a dit qu’elle ne voulait pas venir à la visite de famille.',en:'My daughter said she doesn’t want to come to the family visit.'},
  o:[{ar:'شيء هناك يضايقها ولا تعرف كيف تقوله.',fr:'Quelque chose là-bas la gêne et elle ne sait pas comment le dire.',en:'Something there bothers her and she doesn’t know how to say it.'},{ar:'لا تحب العائلة.',fr:'Elle n’aime pas la famille.',en:'She doesn’t love the family.'},{ar:'كسولة.',fr:'Elle est paresseuse.',en:'She is lazy.'}],a:0,
  t:{ar:'«أبناء عمّي يسخرون من نقطي كل مرة. لا أعرف كيف أقول هذا.»',fr:'« Mes cousins se moquent de mes notes à chaque fois. Je ne sais pas comment le dire. »',en:'“My cousins make fun of my grades every time. I don’t know how to say it.”'},
  n:{ar:'وراء «لا» قد يكون سبب يستحق سؤالًا لطيفًا.',fr:'Derrière un « non », il peut y avoir une raison qui mérite une question douce.',en:'Behind a “no” there may be a reason worth a gentle question.'}}
];
GAMES.push(
 {id:'sides',cat:'think',c:'g4',ic:'refresh',who:'together',mins:4,t:{ar:'وجها القصة',fr:'Les deux côtés',en:'Two sides of the story'},d:{ar:'مشهد رآه الوالد، ثم اقلب البطاقة لترى الجانب الآخر.',fr:'Une scène vue par le parent, puis retournez la carte pour voir l’autre côté.',en:'A scene the parent saw, then flip the card to see the other side.'}}
);
Object.assign(T,{
  sdSaw:['ما رأيتُه','Ce que j’ai vu','What I saw'], sdOther:['الجانب الآخر','L’autre côté','The other side'],
  sdQ:['ما الذي كان يحدث في الجانب الآخر، في رأيك؟','À votre avis, que se passait-il de l’autre côté ?','What do you think was happening on the other side?'],
  sdClose:['قريب جدًا من الجانب الآخر.','Très proche de l’autre côté.','Very close to the other side.'],
  sdMaybe:['فكرة نفكر فيها كثيرًا. وهذا ما كان في الجانب الآخر:','Une idée qui vient souvent. Voici l’autre côté :','A thought that often comes first. Here is the other side:'],
  sdN:['مشهد {0} من {1}','Scène {0} sur {1}','Scene {0} of {1}'],
  sdTip:['اقرآها بصوت عالٍ. هل يبدو الجانب الآخر صحيحًا؟ يستطيع الابن أن يقول.','Lisez à voix haute. L’autre côté sonne-t-il vrai ? L’ado peut le dire.','Read it aloud. Does the other side sound true? The teen can say.'],
  sdEnd:['لكل قصة وجهان. أي مشهد يشبه ما يحدث عندكم؟','Chaque histoire a deux côtés. Quelle scène ressemble à chez vous ?','Every story has two sides. Which scene looks like your home?']
});

/* ---------------- the feelings wheel (I6): turn the wheel to a mood, then name it more precisely. Idea from feelings-wheel projects (MIT), own code. ---------------- */
/** Three finer words for each mood of MOODS. */
const FINER = {
 'هادئ':[{ar:'مرتاح',fr:'Apaisé·e',en:'At ease'},{ar:'مطمئن',fr:'En sécurité',en:'Safe'},{ar:'راضٍ',fr:'Content·e',en:'Content'}],
 'متفائل':[{ar:'متحمس',fr:'Enthousiaste',en:'Excited'},{ar:'فخور',fr:'Fier·ère',en:'Proud'},{ar:'ممتن',fr:'Reconnaissant·e',en:'Grateful'}],
 'متعب':[{ar:'مستنزف',fr:'À plat',en:'Drained'},{ar:'ملول',fr:'Lassé·e',en:'Bored'},{ar:'مثقل',fr:'Débordé·e',en:'Overloaded'}],
 'قلق':[{ar:'متوتر',fr:'Nerveux·se',en:'Nervous'},{ar:'متردد',fr:'Hésitant·e',en:'Unsure'},{ar:'خائف',fr:'Effrayé·e',en:'Scared'}],
 'غاضب':[{ar:'محبط',fr:'Frustré·e',en:'Frustrated'},{ar:'منزعج',fr:'Agacé·e',en:'Annoyed'},{ar:'مظلوم',fr:'Traité·e injustement',en:'Treated unfairly'}],
 'حزين':[{ar:'وحيد',fr:'Seul·e',en:'Lonely'},{ar:'خائب الأمل',fr:'Déçu·e',en:'Disappointed'},{ar:'مشتاق لأحد',fr:'En manque de quelqu’un',en:'Longing'}]
};
GAMES.push(
 {id:'wheel',cat:'feel',c:'g5',ic:'sparkle',who:'together',mins:5,t:{ar:'عجلة المشاعر',fr:'La roue des émotions',en:'The feelings wheel'},d:{ar:'أدر العجلة إلى شعورك، ثم اختر له اسمًا أدق.',fr:'Tournez la roue vers votre émotion, puis donnez-lui un nom plus précis.',en:'Turn the wheel to your feeling, then give it a more precise name.'}}
);
Object.assign(T,{
  wlTurn:['{0}، أدر العجلة إلى أقرب شعور لك اليوم','{0}, tournez la roue vers l’émotion la plus proche aujourd’hui','{0}, turn the wheel to the feeling closest to you today'],
  wlFine:['أي اسم أدق؟','Quel nom plus précis ?','Which name fits better?'], wlWheel:['عجلة المشاعر','Roue des émotions','Feelings wheel'],
  wlPrev:['الشعور السابق','Émotion précédente','Previous feeling'], wlNext:['الشعور التالي','Émotion suivante','Next feeling'],
  wlSay:['{0}، أكمل الجملة بصوت عالٍ:','{0}, finissez la phrase à voix haute :','{0}, finish the sentence out loud:'],
  wlLine:['«أشعر أنني {0} عندما…»','« Je me sens {0} quand… »','“I feel {0} when…”'],
  wlEcho:['ثم يعيد {0} ما سمعه بكلماته، دون نصيحة ولا حكم.','Puis {0} reformule ce qui vient d’être dit, sans conseil ni jugement.','Then {0} says back what they heard in their own words, with no advice and no judgement.'],
  wlHeard:['{0}: سمعتك','{0} : je t’ai entendu·e','{0}: I heard you'], wlN:['دور {0} من {1}','Tour {0} sur {1}','Turn {0} of {1}'],
  wlEnd:['أي كلمة جديدة ستستعملونها هذا الأسبوع؟','Quel nouveau mot allez-vous utiliser cette semaine ?','Which new word will you use this week?'],
  wlTip:['كلما كانت الكلمة أدق، صار الفهم أسهل.','Plus le mot est précis, plus on se comprend.','The more precise the word, the easier it is to understand each other.']
});
/* ---------------- our constellation (I8): join stars in turn into a shared memory, then name it. Idea from stellar-dots, own code. ---------------- */
const CONS_IDEAS = [{ar:'رحلة',fr:'Un voyage',en:'A trip'},{ar:'وجبة',fr:'Un repas',en:'A meal'},{ar:'ضحكة كبيرة',fr:'Un fou rire',en:'A big laugh'},{ar:'يوم في البيت',fr:'Un jour à la maison',en:'A day at home'},{ar:'نزهة',fr:'Une balade',en:'A walk'},{ar:'فرحة',fr:'Une fête',en:'A celebration'}];
const CONS_NAMES = [{ar:'نزهة البحر',fr:'La balade à la mer',en:'The sea walk'},{ar:'ضحكة العشاء',fr:'Le rire du dîner',en:'The dinner laugh'},{ar:'يوم المطر',fr:'Le jour de pluie',en:'The rainy day'},{ar:'الطريق الطويل',fr:'La longue route',en:'The long road'}];
GAMES.push(
 {id:'stars',cat:'calm',c:'g2',ic:'sparkle',who:'together',mins:5,t:{ar:'كوكبتنا',fr:'Notre constellation',en:'Our constellation'},d:{ar:'صِلا النجوم بالتناوب لترسما ذكرى جميلة، ثم سمّياها.',fr:'Reliez les étoiles chacun votre tour pour dessiner un beau souvenir, puis nommez-le.',en:'Take turns joining stars into a good memory you share, then name it.'}}
);
Object.assign(T,{
  cnT:['كوكبتنا','Notre constellation','Our constellation'],
  cnThink:['فكّرا معًا في لحظة جميلة عشتماها. ستكون شكل كوكبتكما.','Pensez ensemble à un beau moment vécu tous les deux. Ce sera la forme de votre constellation.','Think together of a good moment you lived. It will be the shape of your constellation.'],
  cnHow:['يصل كل واحد بدوره حتى {0} خطوط بين النجوم: المس نجمة ثم أخرى، أو اسحب بإصبعك.','Chacun à son tour relie jusqu’à {0} traits entre les étoiles : touchez une étoile puis une autre, ou glissez le doigt.','Each of you in turn joins up to {0} lines between stars: tap one star then another, or slide your finger.'],
  cnHave:['وجدنا ذكرى','On a un souvenir','We have one'], cnSky:['سماء النجوم','Le ciel étoilé','The starry sky'], cnStar:['نجمة {0}','Étoile {0}','Star {0}'],
  cnTurn:['{0}، صِل النجوم. بقي {1}','{0}, reliez les étoiles. Encore {1}','{0}, join the stars. {1} left'],
  cnNext:['والآن المس النجمة التالية','Touchez maintenant l’étoile suivante','Now tap the next star'],
  cnFull:['خطوطك جاهزة. أعطِ الهاتف لـ{0}','Vos traits sont prêts. Passez le téléphone à {0}','Your lines are ready. Pass the phone to {0}'],
  cnPass:['دور {0}','Au tour de {0}','{0}’s turn'], cnToName:['سمّيا الكوكبة','Nommer la constellation','Name the constellation'],
  cnNameQ:['ما اسم كوكبتكما؟','Quel nom pour votre constellation ?','What will you call your constellation?'], cnPh:['اسم الذكرى','Le nom du souvenir','The name of the memory'],
  cnLight:['أضيئا الكوكبة','Allumer la constellation','Light it up'],
  cnEnd:['هذه ذكرى في سمائكما الآن.','Ce souvenir est maintenant dans votre ciel.','This memory is in your sky now.'],
  cnTip:['احكيا القصة لبعضكما: أي تفصيل يتذكره كل واحد؟','Racontez-vous l’histoire : de quel détail chacun se souvient-il ?','Tell each other the story: which detail does each of you remember?'],
  cnPast:['كوكبات سابقة','Vos constellations d’avant','Your earlier constellations']
});
/* ---------------- five senses (I9): a short game to come back to the moment, said out loud in turn. Idea from calm-toolkit, own code. ---------------- */
const SENSES = [
 {t:{ar:'خمسة أشياء تريانها',fr:'Cinq choses que vous voyez',en:'Five things you can see'},h:{ar:'لون، ضوء، شكل صغير…',fr:'Une couleur, une lumière, une petite forme…',en:'A colour, a light, a small shape…'}},
 {t:{ar:'أربعة أشياء تلمسانها',fr:'Quatre choses que vous touchez',en:'Four things you can touch'},h:{ar:'الكرسي، ملابسك، الهواء على يدك…',fr:'La chaise, vos vêtements, l’air sur la main…',en:'The chair, your clothes, the air on your hand…'}},
 {t:{ar:'ثلاثة أصوات تسمعانها',fr:'Trois sons que vous entendez',en:'Three sounds you can hear'},h:{ar:'صوت بعيد، صوت قريب، صوت نَفَسك',fr:'Un son lointain, un son proche, votre souffle',en:'A far sound, a near sound, your own breath'}},
 {t:{ar:'رائحتان تشمّانهما',fr:'Deux odeurs que vous sentez',en:'Two things you can smell'},h:{ar:'إن لم تجدا شيئًا، فتذكّرا رائحة تحبانها',fr:'Si rien ne vient, pensez à une odeur que vous aimez',en:'If nothing comes, think of a smell you like'}},
 {t:{ar:'طعم واحد',fr:'Un goût',en:'One thing you can taste'},h:{ar:'أو طعمًا تحبانه',fr:'Ou un goût que vous aimez',en:'Or a taste you like'}}
];
GAMES.push(
 {id:'senses',cat:'calm',c:'g1',ic:'sparkle',who:'together',mins:3,t:{ar:'خمس حواس',fr:'Cinq sens',en:'Five senses'},d:{ar:'لعبة قصيرة تعيدكما إلى اللحظة: ما تريانه وتلمسانه وتسمعانه.',fr:'Un jeu court pour revenir à l’instant : ce que vous voyez, touchez, entendez.',en:'A short game to come back to the moment: what you see, touch and hear.'}}
);
Object.assign(T,{
  snN:['حاسة {0} من {1}','Sens {0} sur {1}','Sense {0} of {1}'],
  snTap:['{0}، قل واحدًا بصوت عالٍ، ثم المس الدائرة','{0}, dites-en une à voix haute, puis touchez le cercle','{0}, say one out loud, then tap the circle'],
  snOrb:['قلتُ واحدًا','J’en ai dit une','I said one'],
  snGood:['أحسنتما. خذا نفَسًا بطيئًا معًا.','Bien. Prenez une respiration lente ensemble.','Nice. Take one slow breath together.'],
  snEnd:['ها أنتما هنا، معًا، في هذه اللحظة.','Vous voilà ici, ensemble, dans cet instant.','Here you are, together, in this moment.'],
  snTip:['تصلح هذه اللعبة في أي مكان: قبل امتحان، أو بعد خلاف، أو قبل النوم.','Ce jeu marche partout : avant un examen, après une dispute, avant de dormir.','This works anywhere: before a test, after an argument, before sleep.']
});
/* ---------------- let a worry go (I7), in the teen space: nothing is saved ---------------- */
Object.assign(T,{
  twTab:['أطلِق','Lâcher','Let go'], twT:['دع همًّا يرحل','Laisser partir un souci','Let a worry go'],
  twS:['اكتب ما يقلقك، ثم دعه يطير. لا يُحفظ في أي مكان.','Écris ce qui te tracasse, puis laisse-le s’envoler. Rien n’est gardé.','Write what worries you, then let it fly away. It is not saved anywhere.'],
  twPh:['ما الذي يشغل بالك؟','Qu’est-ce qui te tracasse ?','What is on your mind?'], twGo:['دعه يرحل','Laisser partir','Let it go'],
  twGone:['رحل. خذ نفسًا هادئًا. وإن بقي ثقيلًا، كلّم شخصًا تثق به.','Parti. Prends une respiration calme. Si c’est encore lourd, parles-en à quelqu’un de confiance.','Gone. Take a slow breath. If it still feels heavy, talk to someone you trust.']
});
/* ---------------- a note for later (I10): one kind note from the parent, found in the teen space ---------------- */
const LETTER_IDEAS = [
 {ar:'شكرًا لأنك ساعدتني اليوم.',fr:'Merci pour ton aide aujourd’hui.',en:'Thank you for helping me today.'},
 {ar:'أنا هنا إذا احتجت أن تتكلم.',fr:'Je suis là si tu as besoin de parler.',en:'I am here if you need to talk.'},
 {ar:'لاحظتُ مجهودك، وأنا فخور بك.',fr:'J’ai vu tes efforts. Bravo à toi.',en:'I saw your effort, and I am proud of you.'}
];
Object.assign(T,{
  lnT:['كلمة لوقت لاحق','Un mot pour plus tard','A note for later'],
  lnS:['اكتب كلمة طيبة يجدها {0} عندما يفتح مساحته. تبقى على هذا الهاتف.','Écrivez un mot gentil que {0} trouvera en ouvrant son espace. Il reste sur ce téléphone.','Write a kind note that {0} will find when opening their space. It stays on this phone.'],
  lnPh:['مثلًا: سعدت بحديثنا اليوم','Par exemple : j’ai aimé notre discussion','For example: I enjoyed our talk today'],
  lnLeave:['اترك الكلمة','Laisser le mot','Leave the note'], lnNew:['اكتب كلمة','Écrire un mot','Write a note'], lnBack:['استرجع الكلمة','Reprendre le mot','Take the note back'],
  lnWait:['كلمتك تنتظر {0}.','Votre mot attend {0}.','Your note is waiting for {0}.'],
  lnFound:['وجد {0} كلمتك. يمكنك أن تكتب أخرى متى شئت.','{0} a trouvé votre mot. Vous pouvez en écrire un autre quand vous voulez.','{0} found your note. You can write another one any time.'],
  lnFor:['كلمة لك من {0}','Un mot pour toi de {0}','A note for you from {0}'], lnOpen:['افتحها','L’ouvrir','Open it'],
  lnKeep:['احتفظ بها','La garder','Keep it'], lnLet:['دعها تمضي','La laisser partir','Let it go'],
  lnPriv:['{0} يعرف فقط أنك وجدتها، لا ما اخترت.','{0} saura seulement que tu l’as trouvé, pas ton choix.','{0} will only know you found it, not what you chose.'],
  lnKept:['كلمات احتفظتَ بها','Mots gardés','Notes you kept'], lnFrom:['من {0}','De {0}','From {0}']
});
/* ---------------- shake for a memory (I11): one good moment at random, from the shelf ---------------- */
Object.assign(T,{
  shkB:['ذكرى','Un souvenir','A memory'], shkHint:['أو هُزّا الهاتف لتسقط لحظة جميلة.','Ou secouez le téléphone pour en faire tomber un.','Or shake the phone and one falls out.'],
  shkT:['تذكّرا هذه اللحظة','Souvenez-vous de ce moment','Remember this moment'], shkAsk:['ماذا يتذكر كل واحد منكما عنها؟','De quoi chacun se souvient-il ?','What does each of you remember about it?'],
  shkMore:['لحظة أخرى','Un autre','Another one'], shkOpen:['افتح اليوم','Ouvrir le jour','Open the day']
});
/* ---------------- the thank-you jar (I12): each drops a short thanks for the other. Idea from gratitude-jar, own code. ---------------- */
const THANKS_IDEAS = [
 {ar:'شكرًا لأنك استمعت إليّ.',fr:'Merci de m’avoir écouté·e.',en:'Thanks for listening to me.'},
 {ar:'شكرًا على الضحكة اليوم.',fr:'Merci pour le fou rire aujourd’hui.',en:'Thanks for the laugh today.'},
 {ar:'شكرًا لأنك ساعدتني في البيت.',fr:'Merci pour ton aide à la maison.',en:'Thanks for helping at home.'},
 {ar:'شكرًا لأنك صبرت عليّ.',fr:'Merci pour ta patience avec moi.',en:'Thanks for being patient with me.'},
 {ar:'شكرًا لأنك سألت عن يومي.',fr:'Merci d’avoir demandé comment allait ma journée.',en:'Thanks for asking about my day.'},
 {ar:'شكرًا على الوقت الذي قضيناه معًا.',fr:'Merci pour ce moment passé ensemble.',en:'Thanks for the time we spent together.'}
];
GAMES.push(
 {id:'jar',cat:'talk',c:'g4',ic:'heart',who:'together',mins:3,t:{ar:'جرّة الشكر',fr:'Le bocal des mercis',en:'The thank-you jar'},d:{ar:'يكتب كل واحد شكرًا صغيرًا للآخر ويُسقطه في الجرّة.',fr:'Chacun écrit un petit merci pour l’autre et le glisse dans le bocal.',en:'Each of you writes a small thanks for the other and drops it in the jar.'}}
);
CHAPTERS.push(
 {sky:'honey',games:['jar','words'],t:{ar:'كلمة شكر',fr:'Un merci',en:'A word of thanks'},s:{ar:'قبل النوم، يترك كل واحد كلمة شكر للآخر. تمتلئ الجرّة شيئًا فشيئًا.',fr:'Avant de dormir, chacun laisse un merci à l’autre. Le bocal se remplit peu à peu.',en:'Before sleep, each of you leaves a thank-you for the other. The jar fills up little by little.'},n:{ar:'سماء العسل',fr:'Ciel de miel',en:'Honey sky'}}
);
PATH.push('jar','words');
Object.assign(T,{
  tjT:['جرّة الشكر','Le bocal des mercis','The thank-you jar'], tjJar:['الجرّة','Le bocal','The jar'],
  tjS:['شكر صغير يكفي: كلمة، ضحكة، مساعدة.','Un petit merci suffit : un mot, un rire, un coup de main.','A small thanks is enough: a word, a laugh, a helping hand.'],
  tjHow:['يكتب كل واحد بدوره شكرًا للآخر ويُسقطه في الجرّة.','Chacun à son tour écrit un merci pour l’autre et le glisse dans le bocal.','Each of you in turn writes a thanks for the other and drops it in the jar.'],
  tjTap:['المس ورقة لتقرأها.','Touchez un papier pour le lire.','Tap a paper to read it.'],
  tjGo:['اكتبا شكرًا','Écrire un merci','Write a thanks'], tjShake:['هزّ الجرّة','Secouer','Shake'],
  tjAsk:['{0}، اشكر {1} على شيء صغير','{0}, remerciez {1} pour une petite chose','{0}, thank {1} for something small'],
  tjPh:['شكرًا يا {0} لأن…','Merci {0}, parce que…','Thank you, {0}, for…'], tjDrop:['أسقِطه في الجرّة','Le glisser dans le bocal','Drop it in the jar'],
  tjIn:['في الجرّة الآن. سيقرؤه {0}.','C’est dans le bocal. {0} pourra le lire.','It is in the jar. {0} can read it.'],
  tjFrom:['من {0} إلى {1}','De {0} pour {1}','From {0} to {1}'], tjN:['{0} في الجرّة','{0} dans le bocal','{0} in the jar'],
  tjNote:['شكر من {0}','Un merci de {0}','A thanks from {0}'], tjMore:['جولة أخرى','Encore un tour','One more round'],
  tjEnd:['أوراق شكر جديدة في الجرّة اليوم: {0}','Nouveaux mercis dans le bocal aujourd’hui : {0}','New thank-you notes in the jar today: {0}'],
  tjTip:['في يوم صعب، افتحا الجرّة واقرآ ورقة معًا.','Un jour difficile, ouvrez le bocal et lisez un papier ensemble.','On a hard day, open the jar and read one together.']
});
/* ---------------- box breathing, a second rhythm (I15) ---------------- */
Object.assign(T,{ bxSq:['مربّع 4·4·4·4','Carré 4·4·4·4','Square 4·4·4·4'], bxSoft:['هادئ 4·6','Doux 4·6','Soft 4·6'], bxSoftL:['شهيق 4 ثوانٍ، زفير 6','Inspire 4 s, expire 6 s','In for 4, out for 6'] });
/* ---------------- kindness for the week (I13): one small kind act each, for the other. Idea from wheel-of-kindness, own code. No score, no streak. ---------------- */
const KIND_ACTS = {
 parent:[
  {ar:'حضّر له وجبته الخفيفة المفضلة',fr:'Préparer son goûter préféré',en:'Make their favourite snack'},
  {ar:'اسأله عن شيء يحبه واستمع فقط',fr:'Lui demander ce qu’il aime, et juste écouter',en:'Ask about something they love, and just listen'},
  {ar:'قم بمهمة من مهامه في البيت ليوم واحد',fr:'Faire une de ses tâches à la maison pour un jour',en:'Take over one of their chores for a day'},
  {ar:'اترك له كلمة طيبة',fr:'Lui laisser un mot gentil',en:'Leave them a kind note'},
  {ar:'نزهة قصيرة معًا، هو يختار المكان',fr:'Une petite balade ensemble, il choisit où',en:'A short walk together, they choose where'},
  {ar:'قل له شيئًا محددًا تقدّره فيه',fr:'Lui dire une chose précise que vous appréciez chez lui',en:'Tell them one specific thing you appreciate about them'}
 ],
 teen:[
  {ar:'حضّر له شايًا أو قهوة',fr:'Lui préparer un thé ou un café',en:'Make them a tea or a coffee'},
  {ar:'ساعد في مهمة في البيت دون أن يُطلب منك',fr:'Aider à une tâche à la maison sans qu’on te le demande',en:'Help with a task at home without being asked'},
  {ar:'احكِ له شيئًا جميلًا من يومك',fr:'Lui raconter une bonne chose de ta journée',en:'Tell them one good thing from your day'},
  {ar:'اجلسا معًا عشر دقائق بلا هاتف',fr:'Rester ensemble dix minutes sans téléphone',en:'Sit together for ten minutes, no phones'},
  {ar:'اشكره على شيء فعله لك',fr:'Le remercier pour une chose qu’il a faite pour toi',en:'Thank them for something they did for you'},
  {ar:'شاركه أغنية أو فيديو تحبه',fr:'Partager avec lui une chanson ou une vidéo que tu aimes',en:'Share a song or a video you like with them'}
 ]
};
Object.assign(T,{
  kdT:['لطف هذا الأسبوع','La gentillesse de la semaine','Kindness this week'],
  kdS:['يختار كل واحد لفتة صغيرة للآخر.','Chacun choisit un petit geste pour l’autre.','Each of you picks one small kind act for the other.'],
  kdBoth:['قام كل واحد بلفتته. شكرًا لكما.','Chacun a fait son geste. Merci à vous deux.','You both did your kind act. Thank you both.'],
  kdPick:['اختر لفتة لـ{0}','Choisir un geste pour {0}','Pick a kind act for {0}'],
  kdPickS:['{0}، ماذا ستفعل لـ{1} هذا الأسبوع؟ شيء صغير يكفي.','{0}, que ferez-vous pour {1} cette semaine ? Un petit geste suffit.','{0}, what will you do for {1} this week? Something small is enough.'],
  kdFor:['{0} لـ{1}','{0} pour {1}','{0} for {1}'], kdDone:['تمّ','Fait','Done'], kdChg:['غيّر','Changer','Change'], kdChange:['اختر لفتة أخرى','Choisir un autre geste','Pick another one'],
  kdNote:['بلا عجلة. مع كل أسبوع جديد تبدأ بطاقات جديدة.','Sans pression. Chaque nouvelle semaine apporte de nouvelles cartes.','No rush. Each new week brings new cards.']
});
/* ---------------- kind words (I14): a deck of encouraging lines the family adds to. Idea from stress-relief (MIT), own code and own lines. ---------------- */
const KIND_WORDS = [
 {ar:'لا تحتاج أن تكون كاملًا لكي تُحَب.',fr:'Pas besoin d’être parfait pour être aimé.',en:'You do not have to be perfect to be loved.'},
 {ar:'يوم صعب لا يعني حياة سيئة.',fr:'Une journée difficile n’est pas une mauvaise vie.',en:'A hard day is not a bad life.'},
 {ar:'الخطوات الصغيرة تُحسب أيضًا.',fr:'Les petits pas comptent aussi.',en:'Small steps still count.'},
 {ar:'أنا سعيد لأنك في حياتي.',fr:'Je suis content que tu sois dans ma vie.',en:'I am glad you are in my life.'},
 {ar:'طلب المساعدة قوة.',fr:'Demander de l’aide, c’est une force.',en:'Asking for help is a strength.'},
 {ar:'الأخطاء تعلّمنا.',fr:'Les erreurs nous apprennent.',en:'Mistakes help us learn.'},
 {ar:'تنفّس. هذه اللحظة ستمرّ.',fr:'Respire. Ce moment va passer.',en:'Breathe. This moment will pass.'},
 {ar:'أنت أكبر من علامة واحدة.',fr:'Tu vaux plus qu’une note.',en:'You are more than one grade.'},
 {ar:'مشاعرك مفهومة.',fr:'Ce que tu ressens a du sens.',en:'Your feelings make sense.'},
 {ar:'نحن فريق واحد.',fr:'On est une équipe.',en:'We are a team.'},
 {ar:'غدًا صفحة جديدة.',fr:'Demain est une nouvelle page.',en:'Tomorrow is a new page.'},
 {ar:'أنا أثق بك.',fr:'J’ai confiance en toi.',en:'I believe in you.'}
];
GAMES.push(
 {id:'words',cat:'feel',c:'g5',ic:'heart',who:'together',mins:1,t:{ar:'كلمات طيبة',fr:'Mots doux',en:'Kind words'},d:{ar:'اسحب كلمة تشجيع، أو أضف كلماتك للعائلة.',fr:'Tirez un mot d’encouragement, ou ajoutez les vôtres.',en:'Draw a word of encouragement, or add your own for the family.'}}
);
Object.assign(T,{
  kwT:['كلمات طيبة','Mots doux','Kind words'], kwS:['المس البطاقة لتسحب كلمة. اقرآها بصوت عالٍ.','Touchez la carte pour tirer un mot. Lisez-le à voix haute.','Tap the card to draw a word. Read it out loud.'],
  kwDraw:['اسحب كلمة','Tirer un mot','Draw a word'], kwMore:['كلمة أخرى','Un autre mot','Another word'],
  kwOurs:['من مساحة أمان','De Masahat Aman','From Masahat Aman'], kwBy:['كتبها {0}','Écrit par {0}','Written by {0}'],
  kwMine:['كلماتكم ({0})','Vos mots ({0})','Your words ({0})'], kwNone:['لم تضيفوا كلمات بعد. أضيفوا أول كلمة.','Pas encore de mots à vous. Ajoutez le premier.','No words of your own yet. Add the first one.'],
  kwAdd:['أضف كلمة','Ajouter un mot','Add a word'], kwAddS:['جملة قصيرة تشجّع، تقولها لمن تحب.','Une phrase courte qui encourage, comme à quelqu’un qu’on aime.','A short line that encourages, as you would say to someone you love.'],
  kwPh:['مثلًا: أنت أشجع مما تظن','Par exemple : tu es plus courageux que tu ne le crois','For example: you are braver than you think'],
  kwWho:['من يكتب؟','Qui écrit ?','Who is writing?'], kwSave:['أضفها إلى البطاقات','Ajouter au paquet','Add to the deck'],
  kwSeen:['كل من يستعمل هذا الهاتف يمكنه قراءة هذه الكلمات.','Tous ceux qui utilisent ce téléphone peuvent lire ces mots.','Anyone who uses this phone can read these words.']
});
/* ---------------- did you hear me? (I16): one tells for a minute, the other listens and says it back. Idea from Active_Listening_Game, own code. ---------------- */
const LISTEN_TOPICS = [
 {ar:'أجمل لحظة في يومك',fr:'Le meilleur moment de ta journée',en:'The best moment of your day'},
 {ar:'شيء أضحكك هذا الأسبوع',fr:'Une chose qui t’a fait rire cette semaine',en:'Something that made you laugh this week'},
 {ar:'مكان تحب أن تزوره يومًا',fr:'Un endroit que tu aimerais visiter',en:'A place you would love to visit one day'},
 {ar:'شيء تعلمته مؤخرًا',fr:'Une chose apprise récemment',en:'Something you learned recently'},
 {ar:'هَمّ صغير كان عندك',fr:'Un petit souci que tu as eu',en:'A small worry you had'},
 {ar:'أغنية أو فيلم تحبه، ولماذا',fr:'Une chanson ou un film que tu aimes, et pourquoi',en:'A song or film you like, and why'},
 {ar:'شخص ساعدك، وكيف',fr:'Quelqu’un qui t’a aidé, et comment',en:'Someone who helped you, and how'},
 {ar:'شيء تنتظره بفرح',fr:'Une chose que tu attends avec joie',en:'Something you are looking forward to'}
];
const LISTEN_BACK = [
 {ar:'ماذا حدث؟',fr:'Que s’est-il passé ?',en:'What happened?'},
 {ar:'بماذا شعر {0}؟',fr:'Qu’a ressenti {0} ?',en:'How did {0} feel?'},
 {ar:'ما الأهم بالنسبة لـ{0}؟',fr:'Qu’est-ce qui comptait le plus pour {0} ?',en:'What mattered most to {0}?'}
];
GAMES.push(
 {id:'listen',cat:'talk',c:'g0',ic:'chat',who:'together',mins:5,t:{ar:'هل سمعتني؟',fr:'Tu m’as entendu ?',en:'Did you hear me?'},d:{ar:'يحكي واحد دقيقة، ويستمع الآخر فقط، ثم يعيد ما سمعه.',fr:'L’un raconte une minute, l’autre écoute seulement, puis redit ce qu’il a entendu.',en:'One talks for a minute, the other only listens, then says back what they heard.'}}
);
CHAPTERS.push(
 {sky:'lagoon',games:['listen'],t:{ar:'أذن تسمع',fr:'Une oreille qui écoute',en:'Ears that listen'},s:{ar:'في البيت المضيء، أجمل هدية أن يشعر كل واحد بأن الآخر سمعه حقًا.',fr:'Dans la maison éclairée, le plus beau cadeau est de se sentir vraiment entendu.',en:'In the bright house, the best gift is to feel truly heard.'},n:{ar:'سماء البحيرة',fr:'Ciel de lagon',en:'Lagoon sky'}}
);
PATH.push('listen');
Object.assign(T,{
  lsPick:['{0}، اختر ما ستحكيه','{0}, choisissez de quoi parler','{0}, pick what to talk about'],
  lsRule:['{0} يستمع فقط: لا أسئلة، لا نصائح، حتى ينتهي الوقت.','{0} écoute seulement : ni questions ni conseils jusqu’à la fin.','{0} only listens: no questions, no advice, until the time is up.'],
  lsStart:['ابدأ الدقيقة','Lancer la minute','Start the minute'], lsDone:['انتهيت','J’ai fini','I am done'],
  lsTell:['{0} يحكي','{0} raconte','{0} is talking'], lsEar:['{0}، استمع وانظر إليه. ستعيد ما سمعت.','{0}, écoutez et regardez-le. Vous redirez ce que vous avez entendu.','{0}, listen and look at them. You will say back what you heard.'],
  lsSay:['{0}، قل بكلماتك:','{0}, dites avec vos mots :','{0}, say in your own words:'],
  lsJudge:['{0}، هل شعرت أنه سمعك؟','{0}, vous êtes-vous senti entendu ?','{0}, did you feel heard?'],
  lsYes:['سمعتني','Tu m’as entendu','You heard me'], lsAlmost:['ليس تمامًا','Pas tout à fait','Not quite'], lsOn:['لننتقل','On continue','Move on'],
  lsTry:['{0}، قلها مرة أخرى في جملة واحدة، ثم يحاول {1} من جديد.','{0}, redites-le en une phrase, puis {1} réessaie.','{0}, say it again in one sentence, then {1} tries again.'],
  lsSwap:['الآن دور {0} ليحكي','Au tour de {0} de raconter','Now it is {0}’s turn to talk'], lsSwapS:['بدّلا الأدوار: من استمع سيحكي.','Changez de rôle : celui qui écoutait raconte.','Swap roles: the one who listened now talks.'],
  lsEnd:['الاستماع ليس موافقة. هو أن تقول للآخر: أنت مهم.','Écouter, ce n’est pas être d’accord. C’est dire à l’autre : tu comptes.','Listening is not agreeing. It tells the other person: you matter.'],
  lsTip:['جرّبا هذا في العشاء: دقيقة لكل واحد.','Essayez au dîner : une minute chacun.','Try it at dinner: one minute each.']
});
/* ---------------- a seventh pack of talk cards (I20): "Would you rather?", light choices that start a talk. Own questions. ---------------- */
TALK.push([
 {ar:'هل تفضّل أن تطير أم أن تصبح غير مرئي؟ ولماذا؟',fr:'Tu préfères voler ou être invisible ? Pourquoi ?',en:'Would you rather fly or be invisible? Why?'},
 {ar:'هل تفضّل يومًا في البحر أم يومًا في الجبل؟',fr:'Tu préfères une journée à la mer ou à la montagne ?',en:'Would you rather spend a day at the sea or in the mountains?'},
 {ar:'هل تفضّل أن تعيش في الماضي أم في المستقبل؟',fr:'Tu préfères vivre dans le passé ou dans le futur ?',en:'Would you rather live in the past or in the future?'},
 {ar:'هل تفضّل أن تتكلم كل اللغات أم أن تعزف كل الآلات؟',fr:'Tu préfères parler toutes les langues ou jouer de tous les instruments ?',en:'Would you rather speak every language or play every instrument?'},
 {ar:'هل تفضّل عشاءً مع شخص مشهور أم مع جدّك أو جدّتك وهما في عمرك؟',fr:'Tu préfères dîner avec une star ou avec ton grand-parent quand il avait ton âge ?',en:'Would you rather have dinner with a famous person or with your grandparent at your age?'},
 {ar:'هل تفضّل أن تقرأ أفكار الناس أم أن ترى المستقبل لدقيقة؟',fr:'Tu préfères lire dans les pensées ou voir le futur une minute ?',en:'Would you rather read minds or see one minute of the future?'},
 {ar:'هل تفضّل رحلة طويلة بالقطار أم رحلة قصيرة بالطائرة؟',fr:'Tu préfères un long voyage en train ou un court trajet en avion ?',en:'Would you rather take a long train trip or a short flight?'},
 {ar:'هل تفضّل أن تطبخ للعائلة أم أن تنظّف بعد الأكل؟',fr:'Tu préfères cuisiner pour la famille ou ranger après le repas ?',en:'Would you rather cook for the family or clean up after dinner?'},
 {ar:'هل تفضّل حيوانًا يتكلم أم روبوتًا يساعدك في الواجبات؟',fr:'Tu préfères un animal qui parle ou un robot qui aide aux devoirs ?',en:'Would you rather have a talking pet or a robot that helps with homework?'},
 {ar:'هل تفضّل أن تكون أصغر بعشر سنوات أم أكبر بعشر سنوات ليوم واحد؟',fr:'Tu préfères avoir dix ans de moins ou dix ans de plus pendant un jour ?',en:'Would you rather be ten years younger or ten years older for one day?'},
 {ar:'هل تفضّل أن تضحك كثيرًا أم أن تنام جيدًا كل ليلة؟',fr:'Tu préfères rire beaucoup ou bien dormir chaque nuit ?',en:'Would you rather laugh a lot or sleep well every night?'},
 {ar:'هل تفضّل أن نختار معًا فيلم الليلة أم وجبة الغد؟',fr:'Tu préfères qu’on choisisse ensemble le film de ce soir ou le repas de demain ?',en:'Would you rather we choose tonight’s film or tomorrow’s meal together?'}
]);
Object.assign(T,{ lv7:['هل تفضّل؟','Tu préfères ?','Would you rather?'] });
/* ---------------- a ten-minute family meeting (I17): three steps once a week. Idea from atehsena/family (MIT), own code. ---------------- */
const MEET_FUN = [
 {ar:'نزهة يوم الأحد',fr:'Une balade dimanche',en:'A walk on Sunday'},
 {ar:'ليلة فيلم في البيت',fr:'Une soirée film à la maison',en:'A film night at home'},
 {ar:'نطبخ وصفة جديدة معًا',fr:'Cuisiner une nouvelle recette ensemble',en:'Cook a new recipe together'},
 {ar:'لعبة على الطاولة بعد العشاء',fr:'Un jeu de société après le dîner',en:'A board game after dinner'}
];
Object.assign(T,{
  mtT:['اجتماع العائلة','La réunion de famille','Family meeting'],
  mtS:['عشر دقائق مرة في الأسبوع: شيء جميل، شيء نصلحه، وخطة للمتعة.','Dix minutes par semaine : un bon moment, une chose à régler, un projet pour s’amuser.','Ten minutes once a week: a good thing, one thing to fix, and a plan for fun.'],
  mtDoneS:['خطتكم لهذا الأسبوع:','Votre plan pour cette semaine :','Your plan for this week:'],
  mtGo:['ابدأوا الاجتماع','Commencer la réunion','Start the meeting'], mtAgain:['عدّلوا الخطة','Modifier le plan','Change the plan'],
  mtRule:['يتكلم واحد في كل مرة، ولا لوم.','Un seul parle à la fois, et pas de reproches.','One person speaks at a time, and no blame.'],
  mtQ1:['شيء جميل هذا الأسبوع','Un bon moment cette semaine','A good thing this week'], mtQ1s:['يقول كل واحد شيئًا واحدًا.','Chacun en dit un.','Each of you says one.'],
  mtQ2:['شيء نصلحه معًا','Une chose à régler ensemble','One thing to fix together'], mtQ2s:['اختاروا شيئًا صغيرًا واحدًا، لا مشكلة كبيرة.','Choisissez une petite chose, pas un grand problème.','Pick one small thing, not a big problem.'],
  mtQ3:['خطة للمتعة','Un projet pour s’amuser','A plan for fun'], mtQ3s:['شيء بسيط تفعلونه معًا هذا الأسبوع.','Une chose simple à faire ensemble cette semaine.','Something simple to do together this week.'],
  mtGoodPh:['مثلًا: العشاء يوم الأربعاء','Par exemple : le dîner de mercredi','For example: Wednesday’s dinner'], mtGoodL:['الشيء الجميل عند {0}','Le bon moment de {0}','{0}’s good thing'],
  mtFixPh:['مثلًا: الصباح قبل المدرسة متعب','Par exemple : les matins avant l’école','For example: the mornings before school'], mtFixL:['نصلح','À régler','To fix'],
  mtHowQ:['كيف؟ خطوة صغيرة واحدة','Comment ? Un petit pas','How? One small step'], mtHowPh:['مثلًا: نحضّر الحقيبة في الليل','Par exemple : préparer le sac le soir','For example: pack the bag the night before'],
  mtFunPh:['ماذا ستفعلون؟','Qu’allez-vous faire ?','What will you do?'], mtFunL:['للمتعة','Pour s’amuser','For fun'],
  mtSave:['احفظوا الخطة','Enregistrer le plan','Save the plan'], mtBack:['رجوع','Retour','Back']
});
/* ---------------- the teen's mood garden (I18): one flower for each check-in this month. Idea from Mood-Garden, own code. ---------------- */
Object.assign(T,{
  tgT:['حديقتك هذا الشهر','Ton jardin ce mois-ci','Your garden this month'], tgN:[{one:'زهرة واحدة',two:'زهرتان',few:'{0} زهرات',many:'{0} زهرة'},{one:'{0} fleur',other:'{0} fleurs'},{one:'{0} flower',other:'{0} flowers'}],
  tgS:['كل مرة تشارك فيها مزاجك تنبت زهرة بلونه. لا بأس بالأيام الفارغة.','Chaque fois que tu partages ton humeur, une fleur pousse de sa couleur. Les jours vides, ce n’est pas grave.','Each time you share your mood, a flower grows in its colour. Empty days are fine.']
});
/* ---------------- take the compliment (I19): give a specific compliment, answer only "thank you". Idea from compliment-game, own code. ---------------- */
const COMPL_CATS = [
 {c:'#FFB65C',t:{ar:'المجهود',fr:'L’effort',en:'Effort'},ex:{ar:'أعجبني كيف واصلت يا {0} حتى عندما كان الأمر صعبًا.',fr:'J’ai aimé comment tu as continué, {0}, même quand c’était dur.',en:'I liked how you kept going, {0}, even when it was hard.'}},
 {c:'#4FF0B0',t:{ar:'اللطف',fr:'La gentillesse',en:'Kindness'},ex:{ar:'لاحظتُ يا {0} كيف ساعدت دون أن يطلب منك أحد.',fr:'J’ai remarqué, {0}, que tu as aidé sans qu’on te le demande.',en:'I noticed, {0}, that you helped without being asked.'}},
 {c:'#FF8FD8',t:{ar:'روح المرح',fr:'L’humour',en:'Humour'},ex:{ar:'ضحكتك يا {0} تجعل البيت أخف.',fr:'Ton rire, {0}, rend la maison plus légère.',en:'Your laugh, {0}, makes the house feel lighter.'}},
 {c:'#55C8FF',t:{ar:'الأفكار',fr:'Les idées',en:'Ideas'},ex:{ar:'فكرتك يا {0} كانت ذكية حقًا.',fr:'Ton idée, {0}, était vraiment futée.',en:'Your idea, {0}, was really clever.'}},
 {c:'#B0A2FF',t:{ar:'الصبر',fr:'La patience',en:'Patience'},ex:{ar:'شكرًا يا {0} لأنك صبرت عليّ اليوم.',fr:'Merci, {0}, d’avoir été patient avec moi aujourd’hui.',en:'Thank you, {0}, for being patient with me today.'}}
];
const COMPL_FEEL = [{ar:'دافئ',fr:'Chaud au cœur',en:'Warm'},{ar:'خجول قليلًا',fr:'Un peu gêné',en:'A bit shy'},{ar:'فرحان',fr:'Content',en:'Happy'},{ar:'غريب',fr:'Bizarre',en:'Strange'},{ar:'فخور',fr:'Fier',en:'Proud'}];
GAMES.push(
 {id:'compl',cat:'feel',c:'g4',ic:'smile',who:'together',mins:4,t:{ar:'تقبّل المديح',fr:'Recevoir un compliment',en:'Take the compliment'},d:{ar:'يمدح واحد الآخر بشيء محدد، والآخر يقول فقط: شكرًا.',fr:'L’un fait un compliment précis, l’autre dit seulement : merci.',en:'One gives a specific compliment, the other only says: thank you.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('compl'); PATH.push('compl');
Object.assign(T,{
  cpGive:['{0}، امدح {1} بشيء محدد','{0}, faites un compliment précis à {1}','{0}, give {1} a specific compliment'],
  cpLike:['مثلًا، قل بكلماتك:','Par exemple, avec vos mots :','For example, in your own words:'],
  cpReal:['اختر نوعًا، ثم قل شيئًا حقيقيًا رأيته.','Choisissez un thème, puis dites une chose vraie que vous avez vue.','Pick a kind, then say something true that you saw.'],
  cpSaid:['قلتُ المديح','J’ai fait le compliment','I said it'], cpThanks:['شكرًا','Merci','Thank you'],
  cpOnly:['{0}، قل فقط: شكرًا. بلا «لا، ليس صحيحًا».','{0}, dites seulement : merci. Sans « non, pas vraiment ».','{0}, only say: thank you. No “no, not really”.'],
  cpHow:['كيف شعرت؟','Qu’avez-vous ressenti ?','How did it feel?'],
  cpEnd:['أن تقبل كلمة طيبة مهارة أيضًا.','Accepter un mot gentil, c’est aussi une compétence.','Taking a kind word is a skill too.'],
  cpTip:['جرّبا مديحًا محددًا واحدًا كل يوم هذا الأسبوع.','Essayez un compliment précis par jour cette semaine.','Try one specific compliment a day this week.']
});
/* ---------------- show me a feeling (I21): emotion charades, one shows a feeling without words, the other guesses. Idea from EmotionCharades (MIT), own code. ---------------- */
GAMES.push(
 {id:'mime',cat:'feel',c:'g3',ic:'smile',who:'together',mins:5,t:{ar:'أرني شعورك',fr:'Montre-moi ton émotion',en:'Show me a feeling'},d:{ar:'يمثّل واحد شعورًا بوجهه وجسمه بلا كلام، والآخر يخمّن.',fr:'L’un mime une émotion sans mots, l’autre devine.',en:'One acts out a feeling without words, the other guesses.'}}
);
CHAPTERS.push(
 {sky:'ember',games:['mime'],t:{ar:'وجوه تتكلم',fr:'Des visages qui parlent',en:'Faces that speak'},s:{ar:'في البيت المضيء، نقرأ الوجوه قبل الكلمات، ونسأل قبل أن نحكم.',fr:'Dans la maison éclairée, on lit les visages avant les mots, et on demande avant de juger.',en:'In the bright house, we read faces before words, and ask before we judge.'},n:{ar:'سماء الجمر',fr:'Ciel de braise',en:'Ember sky'}}
);
PATH.push('mime');
Object.assign(T,{
  miHide:['{0} يمثّل. {1}، أغمض عينيك أو التفت قليلًا.','{0} mime. {1}, fermez les yeux ou tournez-vous.','{0} acts. {1}, close your eyes or look away.'],
  miShow:['أرني الشعور','Voir l’émotion','Show my feeling'],
  miSecret:['شعورك السري','Ton émotion secrète','Your secret feeling'],
  miHow:['أظهره بوجهك وجسمك. بلا كلام وبلا أصوات.','Montrez-la avec le visage et le corps. Sans mots, sans bruits.','Show it with your face and body. No words, no sounds.'],
  miReady:['جاهز، أخفِ الشعور','Prêt, cacher l’émotion','Ready, hide it'],
  miAct:['{0} يمثّل الآن','{0} mime maintenant','{0} is acting now'],
  miWatch:['{0}، انظر جيدًا: الوجه، اليدان، الكتفان.','{0}, regardez bien : le visage, les mains, les épaules.','{0}, watch closely: face, hands, shoulders.'],
  miGuessB:['أعرف، سأخمّن','Je sais, je devine','I know, let me guess'],
  miPick:['{0}، ما الشعور؟','{0}, quelle émotion ?','{0}, which feeling?'],
  miYes:['قرأتَ وجهه!','Bien lu !','You read it!'],
  miClose:['ليس هذه المرة. كان: {0}','Pas cette fois. C’était : {0}','Not this time. It was: {0}'],
  miAsk:['{0}، متى شعرت بهذا آخر مرة؟ احكِ في جملة واحدة.','{0}, quand avez-vous ressenti cela la dernière fois ? En une phrase.','{0}, when did you last feel this? Say it in one sentence.'],
  miRead:['قرأتما {0} من {1}','Lus : {0} sur {1}','Read: {0} of {1}'],
  miEnd:['الوجه يتكلم قبل الكلمات. وإذا لم تفهمه، اسأل بلطف.','Le visage parle avant les mots. Si vous ne comprenez pas, demandez doucement.','Faces speak before words. If you are not sure, ask gently.'],
  miTip:['هذا الأسبوع، قل ما تراه: «تبدو متعبًا، هل أنا محق؟»','Cette semaine, dites ce que vous voyez : « Tu as l’air fatigué, c’est ça ? »','This week, say what you see: “You look tired, am I right?”']
});/* ---------------- two truths and a wish (I25): say three things about your week, two true and one wish; the other finds the wish. Own idea. ---------------- */
GAMES.push(
 {id:'wish',cat:'talk',c:'g1',ic:'star',who:'together',mins:5,t:{ar:'حقيقتان وأمنية',fr:'Deux vérités et un vœu',en:'Two truths and a wish'},d:{ar:'قل ثلاثة أشياء عن أسبوعك: اثنان حقيقيان وواحد أمنية. هل يعرف الآخر الأمنية؟',fr:'Dites trois choses sur votre semaine : deux vraies et un vœu. L’autre trouve-t-il le vœu ?',en:'Say three things about your week: two true, one a wish. Can the other find the wish?'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('wish'); PATH.push('wish');
Object.assign(T,{
  wsSecret:['{0}، اختر سرًا: أي رقم سيكون أمنيتك؟','{0}, choisissez en secret : quel numéro sera votre vœu ?','{0}, choose in secret: which number will be your wish?'],
  wsLook:['{0}، لا تنظر الآن.','{0}, ne regardez pas.','{0}, don’t look now.'],
  wsIdea:['مثلًا: «نمت جيدًا»، «ساعدت صديقًا»، «سافرت إلى البحر» (أمنية).','Par exemple : « J’ai bien dormi », « J’ai aidé un ami », « Je suis allé·e à la mer » (vœu).','For example: “I slept well”, “I helped a friend”, “I went to the sea” (wish).'],
  wsSay:['{0}، قل الأشياء الثلاثة بصوت عالٍ، بالترتيب.','{0}, dites les trois choses à voix haute, dans l’ordre.','{0}, say the three things out loud, in order.'],
  wsSaid:['قلتها كلها','J’ai tout dit','I said all three'],
  wsPick:['{0}، أيها الأمنية؟','{0}, lequel est le vœu ?','{0}, which one is the wish?'],
  wsN:['الشيء {0}','Chose {0}','Thing {0}'],
  wsYes:['وجدت الأمنية!','Vous avez trouvé le vœu !','You found the wish!'],
  wsNo:['لا، الأمنية كانت الرقم {0}.','Non, le vœu était le numéro {0}.','No, the wish was number {0}.'],
  wsTalk:['تكلما: كيف نقرّب هذه الأمنية قليلًا هذا الشهر؟','Parlez-en : comment rapprocher un peu ce vœu ce mois-ci ?','Talk: how could we bring this wish a little closer this month?'],
  wsSwap:['الآن دور {0}','Au tour de {0}','Now it is {0}’s turn'],
  wsFound:['أمنيات وجدتموها: {0} من {1}','Vœux trouvés : {0} sur {1}','Wishes found: {0} of {1}'],
  wsEnd:['الأمنيات تقول لنا ماذا يهم الآخر. اسمعها جيدًا.','Les vœux nous disent ce qui compte pour l’autre. Écoutez-les bien.','Wishes tell us what matters to the other. Listen to them well.'],
  wsTip:['اكتبا أمنية واحدة على ورقة وعلّقاها في المطبخ.','Écrivez un vœu sur un papier et accrochez-le dans la cuisine.','Write one wish on paper and put it up in the kitchen.']
});/* ---------------- a letter in time (I22): two letters sealed until a chosen day, then opened together. Idea from time-capsule-letter projects, own code. ---------------- */
Object.assign(T,{
  tcT:['رسالة عبر الزمن','Une lettre dans le temps','A letter in time'],
  tcS:['يكتب كل واحد رسالة قصيرة للآخر. تبقى مغلقة حتى اليوم الذي تختارانه، ثم تفتحانها معًا.','Chacun écrit une courte lettre à l’autre. Elle reste fermée jusqu’au jour choisi, puis vous l’ouvrez ensemble.','Each of you writes a short letter to the other. It stays sealed until the day you choose, then you open it together.'],
  tcNew:['اكتبا الرسالتين','Écrire les lettres','Write the letters'],
  tcWhen:['متى تفتحانها؟','Quand l’ouvrir ?','When will you open it?'],
  tcM1:['بعد شهر','Dans 1 mois','In 1 month'], tcM3:['بعد 3 أشهر','Dans 3 mois','In 3 months'], tcM6:['بعد 6 أشهر','Dans 6 mois','In 6 months'],
  tcNote:['تبقى الرسالتان على هذا الهاتف فقط، ولا يعرضهما التطبيق قبل اليوم المختار.','Les lettres restent sur ce téléphone, et l’app ne les montre pas avant le jour choisi.','The letters stay on this phone, and the app does not show them before the chosen day.'],
  tcWrite:['رسالة {0}','La lettre de {0}','{0}’s letter'],
  tcLook:['{0}، لا تنظر الآن.','{0}, ne regardez pas.','{0}, don’t look now.'],
  tcPh:['ماذا تتمنى للآخر؟ ماذا تحب فيه اليوم؟','Que souhaitez-vous à l’autre ? Qu’aimez-vous chez lui aujourd’hui ?','What do you wish for the other? What do you love about them today?'],
  tcIdeas:['أفكار: شيء تفخر به، شيء تتمناه لكما، ذكرى جميلة من هذه الأيام.','Idées : une fierté, un vœu pour vous deux, un beau souvenir de ces jours.','Ideas: something you are proud of, a wish for you both, a good memory from these days.'],
  tcPass:['أعطِ الهاتف إلى {0}','Passer le téléphone à {0}','Pass the phone to {0}'],
  tcSeal:['أغلقا الرسالتين','Sceller les lettres','Seal the letters'],
  tcDone:['أُغلقت الرسالتان.','Lettres scellées.','Letters sealed.'],
  tcSealed:['مغلقة حتى {0}.','Scellée jusqu’au {0}.','Sealed until {0}.'],
  tcDays:[{one:'يوم باقٍ',two:'يومان باقيان',few:'أيام باقية',many:'يومًا باقيًا',other:'يوم باقٍ'},{one:'jour restant',other:'jours restants'},{one:'day to go',other:'days to go'}],
  tcCancel:['إلغاء الرسالتين','Annuler les lettres','Cancel the letters'], tcSure:['متأكد؟ ستُحذفان','Sûr ? Elles seront effacées','Sure? They will be deleted'],
  tcReady:['حان اليوم! اجلسا معًا وافتحاها.','C’est le jour ! Asseyez-vous ensemble et ouvrez-la.','The day has come! Sit together and open it.'],
  tcOpen:['افتحاها معًا','L’ouvrir ensemble','Open it together'],
  tcFrom:['كُتبت يوم {0}','Écrite le {0}','Written on {0}'],
  tcNext:['رسالة {0}','La lettre de {0}','{0}’s letter'],
  tcKeep:['احفظاها','La garder','Keep it'],
  tcTalk:['ما الذي تغيّر منذ ذلك اليوم؟','Qu’est-ce qui a changé depuis ?','What has changed since that day?'],
  tcOld:['رسائل فُتحت ({0})','Lettres ouvertes ({0})','Opened letters ({0})']
});/* ---------------- strengths I saw (I23): each notes a strength seen in the other, with one real example. Idea from engagement-strengths-spotting (MIT), own code. ---------------- */
const STRENGTHS = [
 {c:'#FF8A5C',t:{ar:'الشجاعة',fr:'Le courage',en:'Courage'}},
 {c:'#4FF0B0',t:{ar:'اللطف',fr:'La gentillesse',en:'Kindness'}},
 {c:'#B0A2FF',t:{ar:'الصبر',fr:'La patience',en:'Patience'}},
 {c:'#FF8FD8',t:{ar:'المرح',fr:'L’humour',en:'Humour'}},
 {c:'#55C8FF',t:{ar:'الفضول',fr:'La curiosité',en:'Curiosity'}},
 {c:'#FFD36B',t:{ar:'المثابرة',fr:'La persévérance',en:'Perseverance'}},
 {c:'#7CF5D6',t:{ar:'الصدق',fr:'L’honnêteté',en:'Honesty'}},
 {c:'#FFB65C',t:{ar:'الإبداع',fr:'La créativité',en:'Creativity'}}
];
Object.assign(T,{
  stT:['نقاط قوة رأيتها','Les forces que j’ai vues','Strengths I saw'],
  stS:['كل نجمة قوة رآها واحد منكما في الآخر. تكبر كلما رأيتماها أكثر.','Chaque étoile est une force que l’un a vue chez l’autre. Elle grandit à chaque fois.','Each star is a strength one of you saw in the other. It grows each time you see it.'],
  stAdd:['أضف قوة رأيتها','Ajouter une force','Add a strength'],
  stWho:['من رأى؟','Qui l’a vue ?','Who saw it?'],
  stPick:['أي قوة رأيت عند {0}؟','Quelle force avez-vous vue chez {0} ?','Which strength did you see in {0}?'],
  stEx:['متى رأيتها؟ مثال حقيقي في جملة واحدة.','Quand l’avez-vous vue ? Un exemple vrai, en une phrase.','When did you see it? One real example, in one sentence.'],
  stPh:['مثلًا: حين أكمل الواجب رغم التعب','Par exemple : finir ses devoirs malgré la fatigue','For example: when they finished homework even when tired'],
  stSave:['احفظ النجمة','Garder l’étoile','Keep the star'],
  stSaw:['{0} رأى هذا عند {1}:','{0} l’a vu chez {1} :','{0} saw this in {1}:'],
  stTap:['المس نجمة لترى مثالها.','Touchez une étoile pour voir son exemple.','Tap a star to see its example.'],
  stNone:['لا نجوم بعد. ابدآ بقوة صغيرة رأيتماها اليوم.','Pas encore d’étoiles. Commencez par une petite force vue aujourd’hui.','No stars yet. Start with a small strength you saw today.'],
  stDel:['احذف هذا المثال','Effacer cet exemple','Delete this example'],
  stDelQ:['متأكد؟ المس مرة أخرى','Sûr ? Touchez encore','Sure? Tap again']
});
/* ---------------- our year, a timeline (I24): milestones from what is already saved. Idea from family-timeline projects (no licence: idea only), own code. ---------------- */
Object.assign(T,{
  tlT:['سنتنا خطوة بخطوة','Notre année, pas à pas','Our year, step by step'],
  tlS:[{one:'محطة واحدة في طريقكما منذ {1}.',two:'محطتان في طريقكما منذ {1}.',few:'{0} محطات في طريقكما منذ {1}.',many:'{0} محطة في طريقكما منذ {1}.'},{one:'{0} étape sur votre chemin depuis {1}.',other:'{0} étapes sur votre chemin depuis {1}.'},{one:'{0} moment on your way since {1}.',other:'{0} moments on your way since {1}.'}],
  tlOpenB:['افتح الخط الزمني','Ouvrir la frise','Open the timeline'],
  tlHow:['كل محطة مأخوذة مما حفظتماه. المس يومًا لتفتحه.','Chaque étape vient de ce que vous avez gardé. Touchez un jour pour l’ouvrir.','Each moment comes from what you saved. Tap a day to open it.'],
  tlNote:['دفتر الابن الخاص لا يظهر هنا أبدًا.','Le carnet privé de l’ado n’apparaît jamais ici.','The teen’s private notebook never shows here.'],
  tlFirst:['أول يوم في دفترنا','Notre premier jour dans le journal','Our first day in the journal'],
  tlDays:['اليوم رقم {0} في دفترنا','Le {0}e jour dans notre journal','Day {0} in our journal'],
  tlCh:['أنهينا الفصل {0}: {1}','Chapitre {0} terminé : {1}','Chapter {0} finished: {1}'],
  tlCons:['سمّينا كوكبة: {0}','Nous avons nommé une constellation : {0}','We named a constellation: {0}'],
  tlMeet:['جلسة عائلية','Réunion de famille','Family meeting'],
  tlFun:['خطة للمتعة: {0}','Un plan pour s’amuser : {0}','A plan for fun: {0}'],
  tlThanks:['كلمات شكر في الجرة ذلك الشهر: {0}','Mercis dans le bocal ce mois-là : {0}','Thank-you notes in the jar that month: {0}'],
  tlSeal:['ختمنا رسالتين عبر الزمن','Nous avons scellé deux lettres','We sealed two letters in time'],
  tlOpen:['فتحنا رسالتينا معًا','Nous avons ouvert nos lettres ensemble','We opened our letters together'],
  tlUntil:['تُفتح يوم {0}','À ouvrir le {0}','To open on {0}'],
  tlSt:['أول مرة رأينا {0}','La première fois que nous avons vu : {0}','The first time we saw: {0}'],
  tlDay:['افتح اليوم','Ouvrir le jour','Open the day']
});
/* ---------------- what matters to us (I26): a values card sort for two, in secret, then side by side. Idea from values-card-sort projects (no licence: idea only), own code. ---------------- */
const VALUES = [
 {c:'#55C8FF',t:{ar:'الاحترام',fr:'Le respect',en:'Respect'},d:{ar:'أن نتكلم ونسمع بلطف، حتى حين نختلف.',fr:'Parler et écouter avec égard, même en désaccord.',en:'Speaking and listening kindly, even when we disagree.'}},
 {c:'#FF8FD8',t:{ar:'المرح',fr:'S’amuser',en:'Fun'},d:{ar:'أن نضحك ونلعب معًا.',fr:'Rire et jouer ensemble.',en:'Laughing and playing together.'}},
 {c:'#7CF5D6',t:{ar:'الصدق',fr:'L’honnêteté',en:'Honesty'},d:{ar:'أن نقول الحقيقة، ولو كانت صعبة.',fr:'Dire la vérité, même quand c’est dur.',en:'Telling the truth, even when it is hard.'}},
 {c:'#FFD36B',t:{ar:'التعلّم',fr:'Apprendre',en:'Learning'},d:{ar:'أن نكتشف أشياء جديدة كل يوم.',fr:'Découvrir de nouvelles choses chaque jour.',en:'Finding out new things every day.'}},
 {c:'#FF8A5C',t:{ar:'وقت معًا',fr:'Du temps ensemble',en:'Time together'},d:{ar:'أن نجلس معًا بلا شاشات.',fr:'Être ensemble, sans écrans.',en:'Being together, with no screens.'}},
 {c:'#B0A2FF',t:{ar:'الحرية',fr:'La liberté',en:'Freedom'},d:{ar:'أن أختار بنفسي وأتعلم من اختياراتي.',fr:'Choisir moi-même et apprendre de mes choix.',en:'Choosing for myself and learning from my choices.'}},
 {c:'#4FF0B0',t:{ar:'الإيمان والمعنى',fr:'La foi et le sens',en:'Faith and meaning'},d:{ar:'ما يعطي حياتنا معنى.',fr:'Ce qui donne du sens à notre vie.',en:'What gives our life meaning.'}},
 {c:'#FFB65C',t:{ar:'مساعدة الآخرين',fr:'Aider les autres',en:'Helping others'},d:{ar:'أن نمدّ يدنا لمن يحتاج.',fr:'Tendre la main à qui en a besoin.',en:'Giving a hand to those who need it.'}}
];
GAMES.push(
 {id:'values',cat:'talk',c:'g2',ic:'star',who:'together',mins:7,t:{ar:'ما يهمّنا',fr:'Ce qui compte pour nous',en:'What matters to us'},d:{ar:'يرتّب كل واحد ثماني قيم سرًّا، ثم تقارنان وتتكلمان.',fr:'Chacun trie huit valeurs en secret, puis vous comparez et parlez.',en:'Each sorts eight values in secret, then you compare and talk.'}}
);
CHAPTERS.push(
 {sky:'dusk',games:['values'],t:{ar:'بوصلة البيت',fr:'La boussole de la maison',en:'The compass of home'},s:{ar:'لكل بيت بوصلة: أشياء تهمّه أكثر من غيرها. لنعرف بوصلتنا معًا.',fr:'Chaque maison a sa boussole : ce qui compte le plus. Trouvons la nôtre ensemble.',en:'Every home has a compass: what matters most. Let us find ours together.'},n:{ar:'سماء الغروب',fr:'Ciel du soir',en:'Dusk sky'}}
);
PATH.push('values');
Object.assign(T,{
  vlHow:['سيرتّب كل واحد منكما ثماني قيم وحده، دون أن يرى الآخر. ثم تريان النتيجة معًا. لا جواب صحيح ولا خاطئ.','Chacun va trier huit valeurs seul, sans que l’autre voie. Puis vous regardez ensemble. Pas de bonne ou de mauvaise réponse.','Each of you will sort eight values alone, without the other seeing. Then you look together. There is no right or wrong answer.'],
  vlLook:['{0} يرتّب الآن. {1}، لا تنظر إلى الشاشة.','{0} trie maintenant. {1}, ne regardez pas l’écran.','{0} sorts now. {1}, do not look at the screen.'],
  vlGo:['أنا جاهز','Je suis prêt·e','I am ready'],
  vlQ:['{0}، كم يهمّك هذا؟','{0}, à quel point est-ce important pour vous ?','{0}, how much does this matter to you?'],
  vl3:['مهم جدًا','Très important','Very important'],
  vl2:['مهم','Important','Important'],
  vl1:['أقل أهمية لي','Moins pour moi','Less for me'],
  vlFull:['ثلاث قيم فقط في «مهم جدًا». اختر غيرها.','Trois valeurs au plus dans « Très important ». Choisissez autre chose.','Only three values in “Very important”. Choose another.'],
  vlAgain:['من جديد','Recommencer','Start again'],
  vlPass:['أعطِ الهاتف لـ{0}','Passez le téléphone à {0}','Pass the phone to {0}'],
  vlShow:['اعرضا النتيجة','Voir le résultat','Show the result'],
  vlCmp:['ما يهمّنا','Ce qui compte pour nous','What matters to us'],
  vlBoth:['مهم جدًا لكما معًا','Très important pour vous deux','Very important to both of you'],
  vlDiff:['تكلّما عن هذه','Parlez de celle-ci','Talk about this one'],
  vlAsk:['{0}، اسأل {1}: لماذا يهمّك «{2}» إلى هذا الحد؟ واسمع للنهاية.','{0}, demandez à {1} : pourquoi « {2} » compte autant pour toi ? Écoutez jusqu’au bout.','{0}, ask {1}: why does “{2}” matter so much to you? Listen to the end.'],
  vlSame:['تريان الأشياء بالطريقة نفسها تقريبًا. احكيا قصة عن قيمة تحبانها.','Vous voyez les choses presque pareil. Racontez une histoire sur une valeur que vous aimez.','You see things almost the same way. Tell a story about a value you both love.'],
  vlNone:['لا قيمة «مهمة جدًا» لكما معًا بعد، وهذا عادي. ليشرح كل واحد اختياره الأول.','Aucune valeur « très importante » pour vous deux, et c’est normal. Chacun explique son premier choix.','No value is very important to both of you yet, and that is fine. Each explains their first choice.'],
  vlEnd:['يمكن لقيم مختلفة أن تعيش في بيت واحد. الطريق هو أن نسمع.','Des valeurs différentes peuvent vivre sous un même toit. Le chemin, c’est l’écoute.','Different values can live in one house. The way is to listen.'],
  vlTip:['اكتبا قيمكما المشتركة على ورقة وضعاها على الثلاجة.','Écrivez vos valeurs communes sur un papier, sur le frigo.','Write your shared values on a paper and put it on the fridge.'],
  tlVals:['وجدنا ما يهمّنا: {0}','Nous avons trouvé ce qui compte : {0}','We found what matters to us: {0}']
});
/* ---------------- story dice (I27): roll three dice with line pictures, then tell one story together, one sentence each. Idea from Emoji-Cubes (MIT), own code and pictures. ---------------- */
const STORY_DICE = [
 {ic:'home',t:{ar:'بيت',fr:'une maison',en:'a house'}},
 {ic:'star',t:{ar:'نجمة',fr:'une étoile',en:'a star'}},
 {ic:'book',t:{ar:'كتاب قديم',fr:'un vieux livre',en:'an old book'}},
 {ic:'camera',t:{ar:'صورة',fr:'une photo',en:'a photo'}},
 {ic:'bell',t:{ar:'جرس',fr:'une cloche',en:'a bell'}},
 {ic:'globe',t:{ar:'سفر',fr:'un voyage',en:'a journey'}},
 {ic:'puzzle',t:{ar:'لغز',fr:'une énigme',en:'a puzzle'}},
 {ic:'flame',t:{ar:'نار مخيم',fr:'un feu de camp',en:'a campfire'}},
 {ic:'wind',t:{ar:'ريح قوية',fr:'un grand vent',en:'a strong wind'}},
 {ic:'trophy',t:{ar:'جائزة',fr:'un prix',en:'a prize'}},
 {ic:'lock',t:{ar:'سرّ',fr:'un secret',en:'a secret'}},
 {ic:'search',t:{ar:'دليل',fr:'un indice',en:'a clue'}},
 {ic:'sparkle',t:{ar:'سحر',fr:'de la magie',en:'magic'}},
 {ic:'refresh',t:{ar:'رجوع في الزمن',fr:'un retour dans le temps',en:'going back in time'}},
 {ic:'send',t:{ar:'طائرة ورقية',fr:'un avion en papier',en:'a paper plane'}},
 {ic:'heart',t:{ar:'قلب كبير',fr:'un grand cœur',en:'a big heart'}},
 {ic:'game',t:{ar:'لعبة',fr:'un jeu',en:'a game'}},
 {ic:'smile',t:{ar:'ضحكة',fr:'un fou rire',en:'a burst of laughter'}}
];
GAMES.push(
 {id:'dice',cat:'talk',c:'g4',ic:'sparkle',who:'together',mins:5,t:{ar:'نرد الحكايات',fr:'Les dés à histoires',en:'Story dice'},d:{ar:'ارميا ثلاثة نرد، واحكيا قصة واحدة معًا، جملة لكل واحد.',fr:'Lancez trois dés et racontez une histoire ensemble, une phrase chacun.',en:'Roll three dice and tell one story together, one sentence each.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('dice'); PATH.push('dice');
Object.assign(T,{
  sdHow:['ارميا النرد. ثم احكيا قصة واحدة معًا، جملة لكل واحد بالتناوب، واستعملا كل الصور.','Lancez les dés. Puis racontez une histoire ensemble, une phrase chacun à tour de rôle, avec toutes les images.','Roll the dice. Then tell one story together, one sentence each in turn, using every picture.'],
  dsN:['قصة {0} من {1}','Histoire {0} sur {1}','Story {0} of {1}'],
  sdRoll:['ارمِ النرد','Lancer les dés','Roll the dice'],
  sdDie:['حجر النرد {0}، لم يُرمَ بعد','Dé {0}, pas encore lancé','Die {0}, not rolled yet'],
  sdAgain:['ارمِ من جديد','Relancer','Roll again'],
  sdStart:['{0} يبدأ القصة. ثم بالتناوب، جملة لكل واحد.','{0} commence l’histoire. Puis chacun son tour, une phrase chacun.','{0} starts the story. Then take turns, one sentence each.'],
  sdTap:['المسا الصورة حين تدخل القصة.','Touchez une image quand elle entre dans l’histoire.','Tap a picture when it comes into the story.'],
  sdOne:['«كان يا ما كان…»','« Il était une fois… »','“Once upon a time…”'],
  sdDone:['انتهت قصتنا','Notre histoire est finie','Our story is told'],
  dsEnd:[{one:'لكل عائلة حكاياتها. صنعتما الآن حكاية جديدة.',two:'لكل عائلة حكاياتها. صنعتما الآن حكايتين جديدتين.',few:'لكل عائلة حكاياتها. صنعتما الآن {0} حكايات جديدة.',many:'لكل عائلة حكاياتها. صنعتما الآن {0} حكاية جديدة.'},'Chaque famille a ses histoires. Vous venez d’en inventer {0}.',{one:'Every family has its stories. You just made {0} new one.',other:'Every family has its stories. You just made {0} new ones.'}],
  dsTip:['احكيا أجمل واحدة الليلة لشخص آخر في البيت.','Ce soir, racontez la meilleure à quelqu’un d’autre à la maison.','Tonight, tell the best one to someone else at home.']
});
/* ---------------- our list for this year (I28): small things to do together; done ones go on the timeline. Idea from family-bucket-list projects (no licence: idea only), own code. ---------------- */
const BL_IDEAS = [
 {ar:'نزهة عند الغروب',fr:'Une balade au coucher du soleil',en:'A walk at sunset'},
 {ar:'نطبخ طبقًا جديدًا معًا',fr:'Cuisiner un nouveau plat ensemble',en:'Cook a new dish together'},
 {ar:'نزهة وأكل في الهواء الطلق',fr:'Un pique-nique',en:'A picnic'},
 {ar:'زيارة متحف أو مكان جديد',fr:'Visiter un musée ou un lieu nouveau',en:'Visit a museum or a new place'},
 {ar:'نتعلم لعبة ورق جديدة',fr:'Apprendre un nouveau jeu de cartes',en:'Learn a new card game'},
 {ar:'يوم بلا هواتف',fr:'Une journée sans téléphones',en:'A day without phones'},
 {ar:'ننظر إلى النجوم ليلًا',fr:'Regarder les étoiles la nuit',en:'Look at the stars at night'},
 {ar:'نزرع نبتة ونعتني بها',fr:'Planter quelque chose et s’en occuper',en:'Plant something and look after it'}
];
Object.assign(T,{
  blT:['قائمتنا لهذه السنة','Notre liste de l’année','Our list for this year'],
  blS:['أشياء صغيرة نفعلها معًا. بلا عجلة وبلا نقاط.','De petites choses à faire ensemble. Sans se presser, sans score.','Small things to do together. No rush, no score.'],
  blEmpty:['القائمة فارغة. أضيفا شيئًا صغيرًا تحبان فعله معًا.','La liste est vide. Ajoutez une petite chose que vous aimeriez faire ensemble.','The list is empty. Add one small thing you would like to do together.'],
  blAdd:['أضف إلى قائمتنا','Ajouter à notre liste','Add to our list'],
  blWho:['من يضيف؟','Qui l’ajoute ?','Who adds it?'],
  blWhat:['ماذا تريدان أن تفعلا معًا؟','Que voulez-vous faire ensemble ?','What would you like to do together?'],
  blPh:['مثلًا: نطبخ طبقًا جديدًا معًا','Par exemple : cuisiner un nouveau plat ensemble','For example: cook a new dish together'],
  blIdeas:['أفكار','Des idées','Ideas'],
  blSave:['أضف','Ajouter','Add it'],
  blBy:['اقترحه {0}','Idée de {0}','{0}’s idea'],
  blMark:['فعلناه: {0}','Fait : {0}','Done: {0}'],
  blDone:['فعلناها معًا ({0})','Fait ensemble ({0})','Done together ({0})'],
  blDel:['احذف','Retirer','Remove'],
  blDelQ:['متأكد؟','Sûr ?','Sure?'],
  tlList:['فعلناها: {0}','Nous l’avons fait : {0}','We did it: {0}']
});
/* ---------------- how well do you know me? (I29): one answers in secret, the other guesses; a wrong guess is something new to learn. Own idea. ---------------- */
const KNOW_Q = [
 {q:{ar:'أي أكل يحبه {0} أكثر؟',fr:'Quelle cuisine {0} préfère-t-il·elle ?',en:'Which food does {0} like most?'},o:[{ar:'الحلو',fr:'Le sucré',en:'Sweet'},{ar:'المالح',fr:'Le salé',en:'Salty'},{ar:'الحار',fr:'L’épicé',en:'Spicy'},{ar:'أكل البيت',fr:'La cuisine de la maison',en:'Home cooking'}]},
 {q:{ar:'في يوم صعب، ما الذي يساعد {0} أكثر؟',fr:'Un jour difficile, qu’est-ce qui aide le plus {0} ?',en:'On a hard day, what helps {0} most?'},o:[{ar:'وقت وحده قليلًا',fr:'Un peu de temps seul·e',en:'A little time alone'},{ar:'أن يتكلم',fr:'Parler',en:'Talking'},{ar:'الموسيقى',fr:'La musique',en:'Music'},{ar:'المشي',fr:'Marcher',en:'A walk'}]},
 {q:{ar:'أجمل شيء في عطلة نهاية الأسبوع عند {0}؟',fr:'Le meilleur du week-end pour {0} ?',en:'The best part of the weekend for {0}?'},o:[{ar:'النوم متأخرًا',fr:'Dormir tard',en:'Sleeping late'},{ar:'الخروج',fr:'Sortir',en:'Going out'},{ar:'الأصدقاء',fr:'Les amis',en:'Friends'},{ar:'وقت العائلة',fr:'Le temps en famille',en:'Family time'}]},
 {q:{ar:'لو كان عند {0} مساء حر، ماذا يفعل؟',fr:'Avec un après-midi libre, que fait {0} ?',en:'With a free afternoon, what does {0} do?'},o:[{ar:'يلعب',fr:'Jouer',en:'Play a game'},{ar:'يقرأ',fr:'Lire',en:'Read'},{ar:'رياضة',fr:'Du sport',en:'Sport'},{ar:'يرى الأصدقاء',fr:'Voir des amis',en:'See friends'}]},
 {q:{ar:'ما الذي يُضحك {0} أكثر؟',fr:'Qu’est-ce qui fait le plus rire {0} ?',en:'What makes {0} laugh most?'},o:[{ar:'مقاطع مضحكة',fr:'Des vidéos drôles',en:'Funny videos'},{ar:'نكت البيت',fr:'Les blagues à la maison',en:'Jokes at home'},{ar:'الأصدقاء',fr:'Les amis',en:'Friends'},{ar:'الأخطاء الطريفة',fr:'Les petites gaffes',en:'Silly mistakes'}]},
 {q:{ar:'أي مكان يحلم {0} بزيارته؟',fr:'Quel lieu {0} rêve-t-il·elle de visiter ?',en:'Which place does {0} dream of visiting?'},o:[{ar:'البحر',fr:'La mer',en:'The sea'},{ar:'الجبال',fr:'La montagne',en:'The mountains'},{ar:'مدينة كبيرة',fr:'Une grande ville',en:'A big city'},{ar:'الصحراء',fr:'Le désert',en:'The desert'}]},
 {q:{ar:'أي قوة خارقة يختار {0}؟',fr:'Quel super-pouvoir {0} choisirait ?',en:'Which superpower would {0} choose?'},o:[{ar:'الطيران',fr:'Voler',en:'Flying'},{ar:'الاختفاء',fr:'Être invisible',en:'Being invisible'},{ar:'قراءة الأفكار',fr:'Lire les pensées',en:'Reading minds'},{ar:'إيقاف الوقت',fr:'Arrêter le temps',en:'Stopping time'}]},
 {q:{ar:'متى يكون {0} في أحسن حال؟',fr:'Quand {0} est-il·elle au mieux ?',en:'When is {0} at their best?'},o:[{ar:'الصباح الباكر',fr:'Tôt le matin',en:'Early morning'},{ar:'بعد الظهر',fr:'L’après-midi',en:'Afternoon'},{ar:'المساء',fr:'Le soir',en:'Evening'},{ar:'آخر الليل',fr:'Tard le soir',en:'Late at night'}]},
 {q:{ar:'حين يغضب {0}، ماذا يحتاج أولًا؟',fr:'Quand {0} est en colère, de quoi a-t-il·elle besoin d’abord ?',en:'When {0} is angry, what do they need first?'},o:[{ar:'مساحة',fr:'De l’espace',en:'Space'},{ar:'حضن',fr:'Un câlin',en:'A hug'},{ar:'من يسمعه',fr:'Quelqu’un qui écoute',en:'Someone to listen'},{ar:'وقت ليهدأ',fr:'Du temps pour se calmer',en:'Time to calm down'}]},
 {q:{ar:'أجمل هدية عند {0}؟',fr:'Le plus beau cadeau pour {0} ?',en:'The best gift for {0}?'},o:[{ar:'شيء مصنوع باليد',fr:'Un objet fait main',en:'Something handmade'},{ar:'وقت معًا',fr:'Du temps ensemble',en:'Time together'},{ar:'مفاجأة',fr:'Une surprise',en:'A surprise'},{ar:'شيء مفيد',fr:'Quelque chose d’utile',en:'Something useful'}]}
];
GAMES.push(
 {id:'know',cat:'talk',c:'g5',ic:'smile',who:'together',mins:6,t:{ar:'هل تعرفني؟',fr:'Est-ce que tu me connais ?',en:'How well do you know me?'},d:{ar:'يجيب واحد سرًّا عن أسئلة خفيفة عن نفسه، والآخر يخمّن. ثم تتبادلان.',fr:'L’un répond en secret à des questions légères sur lui-même, l’autre devine. Puis on échange.',en:'One answers light questions about themselves in secret, the other guesses. Then swap.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('know'); PATH.push('know');
Object.assign(T,{
  knLook:['{0} يجيب سرًّا الآن. {1}، لا تنظر.','{0} répond en secret. {1}, ne regardez pas.','{0} answers in secret now. {1}, do not look.'],
  knHow:['أربعة أسئلة خفيفة. أجب عن نفسك بصدق، ثم أعطِ الهاتف.','Quatre questions légères. Répondez sincèrement pour vous, puis passez le téléphone.','Four light questions. Answer truly about yourself, then pass the phone.'],
  knReady:['أنا جاهز','Je suis prêt·e','I am ready'],
  knSelf:['جوابك أنت','Votre réponse à vous','Your own answer'],
  knPass:['أعطِ الهاتف لـ{0} ليخمّن','Passez le téléphone à {0} pour deviner','Pass the phone to {0} to guess'],
  knGuess:['{0}، خمّن جواب {1}','{0}, devinez la réponse de {1}','{0}, guess {1}’s answer'],
  knYes:['تعرف {0} جيدًا!','Vous connaissez bien {0} !','You know {0} well!'],
  knNo:['شيء جديد تعرفه: جواب {0} كان «{1}». اسأله لماذا.','Quelque chose de nouveau : {0} avait répondu « {1} ». Demandez pourquoi.','Something new to learn: {0} said “{1}”. Ask why.'],
  knQ:['سؤال {0} من {1}','Question {0} sur {1}','Question {0} of {1}'],
  knEnd:['خمّنتما {0} من {1}. أشياء جديدة تعلّمتماها عن بعضكما: {2}.','Vous avez deviné {0} sur {1}. Choses nouvelles apprises l’un sur l’autre : {2}.','You guessed {0} of {1}. New things you learned about each other: {2}.'],
  knAll:['خمّنتما كل شيء! اسأل كل واحد الآخر سؤالًا من عنده.','Tout deviné ! Chacun pose maintenant une question de son choix.','You guessed everything! Now each asks one question of their own.'],
  knTip:['الناس يتغيرون. أعيدا اللعبة بعد شهر.','On change. Rejouez dans un mois.','People change. Play again in a month.']
});/* ---------------- a goodnight word (I30): one word each for today, one small hope for tomorrow; nothing is saved ---------------- */
const GN_WORDS = [
 {ar:'هادئ',fr:'Calme',en:'Calm'},{ar:'مزدحم',fr:'Chargé',en:'Busy'},{ar:'ممتع',fr:'Drôle',en:'Fun'},{ar:'صعب',fr:'Difficile',en:'Hard'},
 {ar:'طويل',fr:'Long',en:'Long'},{ar:'جميل',fr:'Beau',en:'Good'},{ar:'متعب',fr:'Fatigant',en:'Tiring'},{ar:'مفاجئ',fr:'Surprenant',en:'Surprising'},
 {ar:'عادي',fr:'Normal',en:'Ordinary'},{ar:'مليء',fr:'Plein',en:'Full'}
];
const GN_HOPES = [
 {ar:'نوم هادئ',fr:'Bien dormir',en:'A good sleep'},{ar:'صباح هادئ',fr:'Un matin calme',en:'A calm morning'},{ar:'ضحكة معًا',fr:'Rire ensemble',en:'A laugh together'},
 {ar:'يوم جيد في المدرسة',fr:'Une bonne journée d’école',en:'A good school day'},{ar:'وقت معًا',fr:'Du temps ensemble',en:'Time together'},{ar:'شيء من الصبر',fr:'Un peu de patience',en:'A little patience'},
 {ar:'أكلة لذيذة',fr:'Un bon repas',en:'A nice meal'},{ar:'خبر سار',fr:'Une bonne nouvelle',en:'Some good news'}
];
GAMES.push(
 {id:'goodnight',cat:'talk',c:'g3',ic:'sparkle',who:'together',mins:1,t:{ar:'كلمة قبل النوم',fr:'Un mot pour la nuit',en:'A goodnight word'},d:{ar:'دقيقة في آخر اليوم: كلمة لكل واحد عن اليوم، وأمنية صغيرة للغد. لا يُحفظ شيء.',fr:'Une minute en fin de journée : un mot chacun pour aujourd’hui, un petit souhait pour demain. Rien n’est gardé.',en:'One minute at the end of the day: one word each for today, one small hope for tomorrow. Nothing is saved.'}}
);
CHAPTERS.push(
 {sky:'moon',games:['goodnight'],t:{ar:'قبل النوم',fr:'Avant de dormir',en:'Before sleep'},s:{ar:'انتهى اليوم وخفّ ضوء المصباح. قبل النوم، كلمة من كل واحد، وأمنية صغيرة للغد.',fr:'La journée finit, la lampe devient douce. Avant de dormir, un mot de chacun, et un petit souhait pour demain.',en:'The day is over and the lamp grows soft. Before sleep, one word from each of you, and a small hope for tomorrow.'},n:{ar:'سماء القمر',fr:'Ciel de lune',en:'Moonlit sky'}}
);
PATH.push('goodnight');
Object.assign(T,{
  gnHow:['دقيقة واحدة. كلمة لكل واحد عن اليوم، ثم أمنية صغيرة للغد. لا يُحفظ شيء، تبقى بينكما فقط.','Une minute. Un mot chacun pour aujourd’hui, puis un petit souhait pour demain. Rien n’est gardé : ça reste entre vous.','One minute. One word each for today, then a small hope for tomorrow. Nothing is saved: it stays between you.'],
  gnGo:['لنبدأ','On commence','Let’s start'],
  gnToday:['اليوم في كلمة','Aujourd’hui en un mot','Today in one word'],
  gnHope:['أمنية صغيرة للغد','Un petit souhait pour demain','A small hope for tomorrow'],
  gnStep:['{0} من 2','{0} sur 2','{0} of 2'],
  gnPhW:['كلمة واحدة…','Un mot…','One word…'],
  gnPhH:['أمنية صغيرة…','Un petit souhait…','A small hope…'],
  gnAskW:['كلمة {0} عن اليوم','Le mot de {0} pour aujourd’hui','{0}’s word for today'],
  gnAskH:['أمنية {0} للغد','Le souhait de {0} pour demain','{0}’s hope for tomorrow'],
  gnIdeas:['أفكار: تُكتب في الخانة المضيئة','Idées : elles vont dans la case allumée','Ideas: they go in the glowing box'],
  gnSay:['قولا الكلمتين بصوت عالٍ قبل المتابعة.','Dites les deux mots à voix haute avant de continuer.','Say both words out loud before you go on.'],
  gnSleep:['تصبحان على خير','Bonne nuit','Goodnight'],
  gnEnd:['تصبحان على خير، {0} و{1}. نلتقي غدًا.','Bonne nuit, {0} et {1}. À demain.','Goodnight, {0} and {1}. See you tomorrow.'],
  gnTip:['لم يُحفظ شيء. غدًا صفحة جديدة.','Rien n’a été gardé. Demain est une nouvelle page.','Nothing was saved. Tomorrow is a new page.']
});
/* ---------------- hold and let go (I31): tighten one part of the body while holding the orb, then let go together ---------------- */
const HOLD_PARTS = [
 {c:'#45E6D0',t:{ar:'اليدان',fr:'Les mains',en:'Hands'},d:{ar:'اقبضا اليدين بقوة.',fr:'Serrez fort les poings.',en:'Make two tight fists.'}},
 {c:'#FFCB57',t:{ar:'الكتفان',fr:'Les épaules',en:'Shoulders'},d:{ar:'ارفعا الكتفين نحو الأذنين.',fr:'Montez les épaules vers les oreilles.',en:'Lift your shoulders up to your ears.'}},
 {c:'#FF8FD8',t:{ar:'الوجه',fr:'Le visage',en:'Face'},d:{ar:'اعصرا الوجه كأنكما أكلتما ليمونة.',fr:'Plissez le visage comme si vous mangiez un citron.',en:'Scrunch your face as if you ate a lemon.'}},
 {c:'#8FA8FF',t:{ar:'البطن',fr:'Le ventre',en:'Tummy'},d:{ar:'شدّا عضلات البطن.',fr:'Serrez le ventre.',en:'Make your tummy tight.'}},
 {c:'#FF9A8B',t:{ar:'القدمان',fr:'Les pieds',en:'Feet'},d:{ar:'اثنيا أصابع القدمين بقوة.',fr:'Recroquevillez fort les orteils.',en:'Curl your toes tight.'}}
];
GAMES.push(
 {id:'hold',cat:'calm',c:'g1',ic:'pulse',who:'together',mins:3,t:{ar:'شُدّ ثم أرخِ',fr:'Serrer, puis relâcher',en:'Hold and let go'},d:{ar:'تشدّان جزءًا من الجسم معًا ثم ترخيانه، خمس مرات، ويتبعكما ضوء الكرة.',fr:'Vous serrez une partie du corps ensemble, puis vous relâchez, cinq fois, avec la boule de lumière.',en:'Tighten one part of the body together, then let go, five times, with the orb of light.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.unshift('hold'); PATH.splice(PATH.indexOf('goodnight'), 0, 'hold');
Object.assign(T,{
  hdHow:['اجلسا جنبًا إلى جنب. في كل مرة: شدّا الجزء المذكور وواحد منكما يضغط على الكرة خمس ثوانٍ. ثم أرخيا معًا ولاحظا الفرق.','Asseyez-vous côte à côte. À chaque fois : serrez la partie du corps indiquée, et l’un de vous garde le doigt sur la boule cinq secondes. Puis relâchez ensemble et sentez la différence.','Sit side by side. Each time: tighten the part named, and one of you keeps a finger on the orb for five seconds. Then let go together and notice the difference.'],
  hdGo:['لنبدأ','On commence','Let’s start'],
  hdN:['{0} من {1}','{0} sur {1}','{0} of {1}'],
  hdPress:['اضغط على الكرة وأبقِ إصبعك','Appuyez sur la boule et gardez le doigt','Press the orb and keep your finger on it'],
  hdHold:['شُدّا… {0}','Serrez… {0}','Hold it… {0}'],
  hdLet:['والآن أرخيا! ارفع إصبعك.','Et maintenant, relâchez ! Levez le doigt.','Now let go! Lift your finger.'],
  hdSoon:['أبقِ قليلًا بعد','Encore un peu','A little longer'],
  hdFeel:['لاحظا كيف صار هذا الجزء الآن. قولاها بكلمة.','Sentez cette partie du corps maintenant. Dites-le en un mot.','Notice how it feels now. Say it in one word.'],
  hdOrb:['كرة الضوء: اضغط وأبقِ إصبعك','Boule de lumière : appuyez et gardez le doigt','Orb of light: press and keep holding'],
  hdKey:['أو اضغط مسافة وأبقها','ou gardez la barre d’espace appuyée','or keep the space bar pressed'],
  hdEnd:['خمس مرات شدّ وإرخاء. أيّ جزء صار أخفّ؟','Cinq fois serrer et relâcher. Quelle partie est la plus légère ?','Five times hold and let go. Which part feels lightest?'],
  hdTip:['يمكن أن تعودا إليها في أي وقت، وكلّ واحد وحده أيضًا.','Vous pouvez y revenir quand vous voulez, même seul·e.','You can come back to it any time, even on your own.']
});
/* ---------------- inner weather (I32): each says how they are inside as a weather, and gives a forecast for tomorrow; nothing saved ---------------- */
const WEATHER = [
 {id:'sun',c:'#FFC94D',t:{ar:'شمس',fr:'Soleil',en:'Sun'},d:{ar:'خفيف ودافئ',fr:'Léger et chaud',en:'Light and warm'}},
 {id:'cloud',c:'#A9B8D6',t:{ar:'غيوم',fr:'Nuages',en:'Clouds'},d:{ar:'رمادي قليلًا',fr:'Un peu gris',en:'A bit grey'}},
 {id:'rain',c:'#6FA8FF',t:{ar:'مطر',fr:'Pluie',en:'Rain'},d:{ar:'حزين أو ثقيل',fr:'Triste ou lourd',en:'Sad or heavy'}},
 {id:'storm',c:'#B08BFF',t:{ar:'عاصفة',fr:'Orage',en:'Storm'},d:{ar:'غاضب أو مضطرب',fr:'En colère ou agité',en:'Angry or stirred up'}},
 {id:'fog',c:'#9FD9D0',t:{ar:'ضباب',fr:'Brouillard',en:'Fog'},d:{ar:'غير واضح، مختلط',fr:'Pas clair, mélangé',en:'Unclear, mixed'}},
 {id:'bow',c:'#FF8FB8',t:{ar:'قوس قزح',fr:'Arc-en-ciel',en:'Rainbow'},d:{ar:'يتحسن بعد وقت صعب',fr:'Ça va mieux après un moment dur',en:'Getting better after a hard time'}}
];
GAMES.push(
 {id:'weather',cat:'feel',c:'g2',ic:'wind',who:'together',mins:3,t:{ar:'الطقس في داخلي',fr:'La météo du dedans',en:'Inner weather'},d:{ar:'يقول كل واحد كيف هو من الداخل كأنه طقس، ويتوقع طقس الغد.',fr:'Chacun dit comment il va à l’intérieur, comme une météo, et donne la prévision de demain.',en:'Each says how they are inside as a weather, and gives a forecast for tomorrow.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.splice(1, 0, 'weather'); PATH.splice(PATH.indexOf('goodnight'), 0, 'weather');
Object.assign(T,{
  wxHow:['لكل واحد طقس في داخله. اختر الطقس الذي يشبهك اليوم، ثم توقّع طقس الغد. لا طقس سيئ: كل طقس يمرّ.','Chacun a une météo à l’intérieur. Choisissez celle qui vous ressemble aujourd’hui, puis la prévision de demain. Pas de mauvais temps : chaque temps passe.','Everyone has a weather inside. Pick the one that is like you today, then the forecast for tomorrow. There is no bad weather: every weather passes.'],
  wxGo:['لنبدأ','On commence','Let’s start'],
  wxNow:['{0}، ما الطقس في داخلك اليوم؟','{0}, quel temps fait-il en vous aujourd’hui ?','{0}, what is the weather inside you today?'],
  wxNext:['{0}، وما توقعك لطقس الغد؟','{0}, et la prévision pour demain ?','{0}, and the forecast for tomorrow?'],
  wxToday:['اليوم','Aujourd’hui','Today'], wxTmw:['غدًا','Demain','Tomorrow'],
  wxPass:['أعطِ الهاتف لـ{0}','Passez le téléphone à {0}','Pass the phone to {0}'],
  wxAsk:['اسأل {0}: لماذا «{1}» اليوم؟ ولماذا «{2}» غدًا؟ وكيف أساعدك؟','Demandez à {0} : pourquoi « {1} » aujourd’hui ? Pourquoi « {2} » demain ? Comment je peux t’aider ?','Ask {0}: why “{1}” today? Why “{2}” tomorrow? How can I help?'],
  wxSame:['اسأل {0}: لماذا «{1}» اليوم وغدًا؟ وكيف أساعدك؟','Demandez à {0} : pourquoi « {1} » aujourd’hui et demain ? Comment je peux t’aider ?','Ask {0}: why “{1}” today and tomorrow? How can I help?'],
  wxEnd:['الطقس يتغير، وهذا طبيعي. يمكنكما أن تسألا عن الطقس كل مساء.','La météo change, c’est normal. Vous pouvez vous la demander chaque soir.','Weather changes, and that is normal. You can ask about it every evening.'],
  wxNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- build the bridge (I33): after a small argument, put the five planks of a repair in order, then cross them together; nothing saved ---------------- */
const BRIDGE = [
 {id:'calm',c:'#7FD8FF',t:{ar:'نهدأ أولًا',fr:'D’abord, se calmer',en:'Calm down first'},h:{ar:'قبل الكلام، يجب أن تهدأ العاصفة.',fr:'Avant de parler, l’orage doit se calmer.',en:'Before talking, the storm has to calm down.'},d:{ar:'خذا ثلاثة أنفاس بطيئة. ثم اسألا: هل نحن مستعدان للكلام؟',fr:'Prenez trois respirations lentes. Puis demandez-vous : sommes-nous prêts à parler ?',en:'Take three slow breaths. Then ask: are we both ready to talk?'}},
 {id:'say',c:'#FFC94D',t:{ar:'نقول ما حدث',fr:'Dire ce qui s’est passé',en:'Say what happened'},h:{ar:'بعد الهدوء، يحكي كل واحد ما حدث.',fr:'Une fois calmes, chacun raconte ce qui s’est passé.',en:'Once calm, each tells what happened.'},d:{ar:'كل واحد يحكي بلا لوم: «حدث… وشعرت بـ…»',fr:'Chacun raconte sans accuser : « Il s’est passé… et je me suis senti·e… »',en:'Each tells it without blame: “What happened was… and I felt…”'}},
 {id:'listen',c:'#A98BFF',t:{ar:'أستمع للآخر',fr:'Écouter l’autre',en:'Listen to the other'},h:{ar:'بعد أن يحكي كل واحد، نستمع جيدًا لما قاله الآخر.',fr:'Quand chacun a raconté, on écoute bien ce que l’autre a dit.',en:'When each has told it, we listen well to what the other said.'},d:{ar:'يعيد كل واحد ما فهمه: «فهمت أنك شعرت بـ…»',fr:'Chacun redit ce qu’il a compris : « J’ai compris que tu t’es senti·e… »',en:'Each says back what they understood: “I heard that you felt…”'}},
 {id:'sorry',c:'#FF8FB8',t:{ar:'أعتذر عن نصيبي',fr:'M’excuser pour ma part',en:'Say sorry for my part'},h:{ar:'عندما نفهم الآخر، يسهل أن نعتذر عن نصيبنا.',fr:'Quand on comprend l’autre, c’est plus facile de s’excuser pour sa part.',en:'When we understand the other, it is easier to say sorry for our part.'},d:{ar:'كل واحد يعتذر عن جزئه هو فقط: «أنا آسف لأنني…»',fr:'Chacun s’excuse seulement pour sa part : « Je suis désolé·e d’avoir… »',en:'Each says sorry only for their own part: “I am sorry that I…”'}},
 {id:'fix',c:'#7FE08A',t:{ar:'نجد حلًا واحدًا',fr:'Trouver une solution',en:'Find one fix'},h:{ar:'الحل يأتي في الأخير، بعد الاعتذار.',fr:'La solution vient à la fin, après les excuses.',en:'The fix comes last, after saying sorry.'},d:{ar:'اتفقا على شيء صغير واحد: «في المرة القادمة سـ…»',fr:'Mettez-vous d’accord sur une petite chose : « La prochaine fois, on… »',en:'Agree on one small thing: “Next time, we will…”'}}
];
GAMES.push(
 {id:'bridge',cat:'talk',c:'g4',ic:'heart',who:'together',mins:5,t:{ar:'نبني الجسر',fr:'Construire le pont',en:'Build the bridge'},d:{ar:'بعد خلاف صغير، تضعان ألواح الصلح الخمسة بالترتيب، ثم تعبران الجسر معًا.',fr:'Après une petite dispute, posez dans l’ordre les cinq planches de la réconciliation, puis traversez le pont ensemble.',en:'After a small argument, put the five planks of making up in order, then cross the bridge together.'}}
);
CHAPTERS.push(
 {sky:'mend',games:['bridge'],t:{ar:'بعد العاصفة',fr:'Après l’orage',en:'After the storm'},s:{ar:'في كل بيت تهبّ عاصفة صغيرة أحيانًا. بعدها، يبني الوالد والابن جسرًا ليعودا إلى بعضهما.',fr:'Dans chaque maison, il y a parfois un petit orage. Après, le parent et l’ado construisent un pont pour se retrouver.',en:'Every home has a small storm sometimes. Afterwards, parent and teen build a bridge back to each other.'},n:{ar:'سماء الصلح',fr:'Ciel de la paix',en:'Mending sky'}}
);
PATH.push('bridge');
Object.assign(T,{
  brHow:['بعد خلاف صغير، يمكن أن نبني الجسر من جديد. ضعا ألواح الصلح الخمسة بالترتيب، من الأول إلى الأخير.','Après une petite dispute, on peut reconstruire le pont. Posez les cinq planches de la réconciliation dans l’ordre, de la première à la dernière.','After a small argument, we can build the bridge again. Put the five planks of making up in order, from the first to the last.'],
  brGo:['لنبنِ الجسر','Construisons le pont','Let’s build it'],
  brPick:['أيّ لوح يأتي الآن؟ ({0} من {1})','Quelle planche vient maintenant ? ({0} sur {1})','Which plank comes now? ({0} of {1})'],
  brYes:['أحسنتما! لوح جديد في الجسر.','Bravo ! Une planche de plus sur le pont.','Well done! One more plank on the bridge.'],
  brNot:['ليس بعد. {0}','Pas encore. {0}','Not yet. {0}'],
  brDone:['اكتمل الجسر! هذه خطوات الصلح الخمس.','Le pont est fini ! Voici les cinq étapes pour se réconcilier.','The bridge is ready! These are the five steps of making up.'],
  brCrossQ:['هل تريدان عبوره الآن، مع خلاف صغير حدث مؤخرًا؟','Voulez-vous le traverser maintenant, avec une petite dispute récente ?','Do you want to cross it now, with a small argument from lately?'],
  brCross:['نعبر الجسر','On traverse','Cross it'],
  brOnly:['يكفي البناء اليوم','Juste construire aujourd’hui','Just building today'],
  brStep:['اللوح {0} من {1}','Planche {0} sur {1}','Plank {0} of {1}'],
  brSaid:['قلناها، نتقدم','C’est dit, on avance','Said it, step on'],
  brStop:['إذا كان الغضب ما زال كبيرًا، توقفا وعودا لاحقًا. هذه أيضًا خطوة جيدة.','Si la colère est encore grande, arrêtez-vous et revenez plus tard. C’est aussi un bon pas.','If the anger is still big, stop and come back later. That is a good step too.'],
  brEnd:['عبرتما الجسر معًا. الخلاف لا يعني أن العلاقة انكسرت.','Vous avez traversé le pont ensemble. Une dispute ne veut pas dire que le lien est cassé.','You crossed the bridge together. An argument does not mean the bond is broken.'],
  brBuilt:['الجسر جاهز. يمكن أن تعبراه بعد الخلاف الصغير القادم.','Le pont est prêt. Vous pourrez le traverser après la prochaine petite dispute.','The bridge is ready. You can cross it after the next small argument.'],
  brNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- role swap (I34): the parent plays the teen and the teen plays the parent for one minute; nothing saved ---------------- */
const SWAP = [
 {t:{ar:'الواجبات قبل اللعب',fr:'Les devoirs avant les jeux',en:'Homework before games'},d:{ar:'الثامنة مساءً، والواجب لم يُنجز بعد. الابن يلعب على الهاتف.',fr:'Il est 20 h, les devoirs ne sont pas faits. L’ado joue sur son téléphone.',en:'It is 8 pm and the homework is not done. The teen is playing on the phone.'},p:{ar:'متى ستبدأ واجبك؟',fr:'Tu commences tes devoirs quand ?',en:'When will you start your homework?'},k:{ar:'خمس دقائق فقط!',fr:'Juste cinq minutes !',en:'Just five more minutes!'}},
 {t:{ar:'الهاتف على مائدة الطعام',fr:'Le téléphone à table',en:'Phone at dinner'},d:{ar:'العائلة تأكل معًا، والابن ينظر إلى هاتفه.',fr:'La famille mange ensemble, l’ado regarde son téléphone.',en:'The family is eating together, and the teen is looking at the phone.'},p:{ar:'نضع الهواتف جانبًا وقت الأكل.',fr:'On pose les téléphones pendant le repas.',en:'We put phones away while we eat.'},k:{ar:'لحظة، أردّ على صديقي فقط.',fr:'Attends, je réponds juste à un ami.',en:'Wait, I am just answering a friend.'}},
 {t:{ar:'الخروج مع الأصدقاء',fr:'Sortir avec des amis',en:'Going out with friends'},d:{ar:'الابن يريد الخروج مع أصدقائه مساء السبت.',fr:'L’ado veut sortir avec ses amis samedi soir.',en:'The teen wants to go out with friends on Saturday evening.'},p:{ar:'مع من؟ وإلى أين؟ ومتى تعود؟',fr:'Avec qui ? Où ? Tu rentres à quelle heure ?',en:'With whom? Where? When will you be back?'},k:{ar:'الكل ذاهب، إلا أنا!',fr:'Tout le monde y va, sauf moi !',en:'Everyone is going except me!'}},
 {t:{ar:'الغرفة غير مرتبة',fr:'La chambre en désordre',en:'A messy room'},d:{ar:'الملابس على الأرض منذ أيام.',fr:'Les vêtements sont par terre depuis des jours.',en:'The clothes have been on the floor for days.'},p:{ar:'رتّب غرفتك اليوم من فضلك.',fr:'Range ta chambre aujourd’hui, s’il te plaît.',en:'Please tidy your room today.'},k:{ar:'إنها غرفتي، أعرف أين كل شيء.',fr:'C’est ma chambre, je sais où tout est.',en:'It is my room, I know where everything is.'}},
 {t:{ar:'العودة متأخرًا',fr:'Rentrer en retard',en:'Coming home late'},d:{ar:'عاد الابن بعد الوقت المتفق عليه بنصف ساعة، ولم يتصل.',fr:'L’ado rentre une demi-heure après l’heure prévue, sans appeler.',en:'The teen comes home half an hour after the agreed time, without calling.'},p:{ar:'كنت قلقًا عليك.',fr:'J’étais inquiet·e pour toi.',en:'I was worried about you.'},k:{ar:'نسيت الوقت، آسف.',fr:'J’ai oublié l’heure, pardon.',en:'I lost track of time, sorry.'}},
 {t:{ar:'نقطة ضعيفة في المدرسة',fr:'Une mauvaise note',en:'A low mark at school'},d:{ar:'الابن يُري الوالد نقطة ضعيفة في الامتحان.',fr:'L’ado montre une mauvaise note au contrôle.',en:'The teen shows a low mark on a test.'},p:{ar:'ماذا حدث في هذا الامتحان؟',fr:'Qu’est-ce qui s’est passé à ce contrôle ?',en:'What happened in this test?'},k:{ar:'درست، لكن الأسئلة كانت صعبة.',fr:'J’ai révisé, mais c’était dur.',en:'I studied, but the questions were hard.'}},
 {t:{ar:'شيء غالٍ',fr:'Un achat cher',en:'Something expensive'},d:{ar:'الابن يريد حذاءً غاليًا لأن أصدقاءه عندهم مثله.',fr:'L’ado veut des chaussures chères parce que ses amis en ont.',en:'The teen wants expensive shoes because friends have them.'},p:{ar:'لنتكلم عن الميزانية.',fr:'Parlons du budget.',en:'Let us talk about the budget.'},k:{ar:'أنا الوحيد الذي ليس عنده!',fr:'Je suis le seul à ne pas en avoir !',en:'I am the only one without them!'}},
 {t:{ar:'وقت النوم',fr:'L’heure de dormir',en:'Bedtime'},d:{ar:'إنها الحادية عشرة ليلًا، وغدًا يوم دراسة.',fr:'Il est 23 h, et demain il y a école.',en:'It is 11 pm, and tomorrow is a school day.'},p:{ar:'حان وقت النوم.',fr:'C’est l’heure de dormir.',en:'It is time to sleep.'},k:{ar:'لست متعبًا بعد.',fr:'Je ne suis pas fatigué·e.',en:'I am not tired yet.'}}
];
GAMES.push(
 {id:'swap',cat:'act',c:'g5',ic:'refresh',who:'together',mins:4,t:{ar:'نتبادل الأدوار',fr:'On échange les rôles',en:'Role swap'},d:{ar:'الوالد يمثّل دور الابن، والابن يمثّل دور الوالد، لدقيقة واحدة. ثم يقول كل واحد ما فاجأه.',fr:'Le parent joue l’ado et l’ado joue le parent, pendant une minute. Puis chacun dit ce qui l’a surpris.',en:'The parent plays the teen and the teen plays the parent, for one minute. Then each says what surprised them.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('swap'); PATH.push('swap');
Object.assign(T,{
  swHow:['اختارا موقفًا من الحياة اليومية. لمدة دقيقة: الوالد يصبح الابن، والابن يصبح الوالد. العبا بلطف، بلا سخرية. ثم تكلما عمّا شعرتما به.','Choisissez une scène de tous les jours. Pendant une minute, le parent devient l’ado et l’ado devient le parent. Jouez avec douceur, sans vous moquer. Puis parlez de ce que vous avez ressenti.','Pick an everyday scene. For one minute, the parent becomes the teen and the teen becomes the parent. Play kindly, without making fun. Then talk about how it felt.'],
  swGo:['لنتبادل','On échange','Let’s swap'],
  swScene:['الموقف','La scène','The scene'],
  swOther:['موقف آخر','Une autre scène','Another scene'],
  swPlays:['{0} في دور {1}','{0} joue {1}','{0} plays {1}'],
  swLine:['جملة للبداية:','Pour commencer :','A line to start:'],
  swStart:['ابدأا: دقيقة واحدة','Partez : une minute','Start: one minute'],
  swPause:['توقف قليلًا','Pause','Pause'],
  swGoOn:['تابعا','On reprend','Go on'],
  swStop:['انتهينا','On a fini','We’re done'],
  swLeft:['بقي {0} ثانية','Encore {0} s','{0} s left'],
  swTime:['انتهت الدقيقة! عودا إلى دوركما.','La minute est finie ! Reprenez vos vrais rôles.','The minute is over! Back to your own roles.'],
  swAsk1:['{0}، ماذا فاجأك وأنت في مكان {1}؟','{0}, qu’est-ce qui t’a surpris·e à la place de {1} ?','{0}, what surprised you in {1}’s place?'],
  swAsk2:['وماذا فهمت عن {0} لم تكن تراه من قبل؟','Et qu’as-tu compris de {0} que tu ne voyais pas avant ?','And what did you understand about {0} that you did not see before?'],
  swNextQ:['التالي','Suivant','Next'],
  swEnd:['أن تقف في مكان الآخر دقيقة واحدة يساعد على فهمه أكثر.','Se mettre une minute à la place de l’autre aide à mieux le comprendre.','Standing in the other’s place for one minute helps you understand them better.'],
  swNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- feelings bingo (I35): a 3 by 3 board for the week; tap a feeling when someone names it out loud; no prize, no count ---------------- */
const BINGO = [
 {c:'#FFCB57',t:{ar:'فرحان',fr:'Content',en:'Happy'}},{c:'#FFB65C',t:{ar:'فخور',fr:'Fier',en:'Proud'}},{c:'#4FF0B0',t:{ar:'هادئ',fr:'Calme',en:'Calm'}},
 {c:'#7FE08A',t:{ar:'ممتنّ',fr:'Reconnaissant',en:'Grateful'}},{c:'#FF8FD8',t:{ar:'متحمّس',fr:'Excité',en:'Excited'}},{c:'#B0A2FF',t:{ar:'متعب',fr:'Fatigué',en:'Tired'}},
 {c:'#55C8FF',t:{ar:'قلق',fr:'Inquiet',en:'Worried'}},{c:'#FF7C6C',t:{ar:'غاضب',fr:'En colère',en:'Angry'}},{c:'#86AAFF',t:{ar:'حزين',fr:'Triste',en:'Sad'}},
 {c:'#A9B8D6',t:{ar:'ملول',fr:'Ennuyé',en:'Bored'}},{c:'#FFD65A',t:{ar:'متفاجئ',fr:'Surpris',en:'Surprised'}},{c:'#FF9A8B',t:{ar:'منزعج',fr:'Agacé',en:'Annoyed'}},
 {c:'#FFC37A',t:{ar:'متفائل',fr:'Plein d’espoir',en:'Hopeful'}},{c:'#FF9EC0',t:{ar:'محبوب',fr:'Aimé',en:'Loved'}},{c:'#8F7BFF',t:{ar:'متوتّر',fr:'Nerveux',en:'Nervous'}},
 {c:'#5CE1E6',t:{ar:'مرتاح',fr:'Soulagé',en:'Relieved'}},{c:'#9DB4FF',t:{ar:'وحيد',fr:'Seul',en:'Lonely'}},{c:'#7CF5D6',t:{ar:'فضولي',fr:'Curieux',en:'Curious'}}
];
GAMES.push(
 {id:'bingo',cat:'feel',c:'g0',ic:'square',who:'together',mins:2,t:{ar:'بينغو المشاعر',fr:'Bingo des émotions',en:'Feelings bingo'},d:{ar:'لوحة من تسعة مشاعر لهذا الأسبوع. كلما ذكر أحدكم شعورًا منها بصوت عالٍ، المساه.',fr:'Un tableau de neuf émotions pour la semaine. Quand l’un de vous en nomme une à voix haute, touchez-la.',en:'A board of nine feelings for the week. When one of you names one out loud, tap it.'}}
);
CHAPTERS.push(
 {sky:'week',games:['bingo'],t:{ar:'طوال الأسبوع',fr:'Toute la semaine',en:'All week long'},s:{ar:'المصباح لا يضيء ليلة واحدة فقط. طوال الأسبوع، نسمّي ما نشعر به، ونرى اللوحة تضيء شيئًا فشيئًا.',fr:'La lampe ne brille pas qu’un soir. Toute la semaine, on nomme ce qu’on ressent, et le tableau s’allume peu à peu.',en:'The lamp does not shine for one night only. All week, we name what we feel, and the board lights up bit by bit.'},n:{ar:'سماء الأسبوع',fr:'Ciel de la semaine',en:'Week sky'}}
);
PATH.push('bingo');
Object.assign(T,{
  bgHow:['هذه لوحة هذا الأسبوع. عندما يقول أحدكم بصوت عالٍ إنه يشعر بشيء منها، المسا الخانة. لا جائزة ولا عدّ: فقط نسمّي مشاعرنا.','Voici le tableau de la semaine. Quand l’un de vous dit à voix haute qu’il ressent une de ces émotions, touchez la case. Pas de prix, pas de compte : on nomme juste ce qu’on ressent.','This is the board for this week. When one of you says out loud that you feel one of these, tap the square. No prize and no count: we just name our feelings.'],
  bgWeek:['لوحة أسبوع {0}','Tableau de la semaine du {0}','Board for the week of {0}'],
  bgTap:['المس شعورًا عندما يُقال بصوت عالٍ. لمسة ثانية تمحوه.','Touchez une émotion quand elle est dite à voix haute. Un second toucher l’efface.','Tap a feeling when it is said out loud. A second tap clears it.'],
  bgLine:['خطّ كامل! اللوحة كلها تضيء.','Une ligne entière ! Tout le tableau brille.','A full line! The whole board shines.'],
  bgAll:['اللوحة كلها مضيئة. أسبوع غنيّ بالكلام عن المشاعر.','Tout le tableau est allumé. Une semaine riche en mots sur les émotions.','The whole board is lit. A week full of talking about feelings.'],
  bgLater:['نعود إليها لاحقًا','On revient plus tard','Back later'],
  bgFin:['أنهينا لهذا الأسبوع','Fini pour cette semaine','Done for this week'],
  bgNew:['لوحة جديدة كل يوم اثنين.','Un nouveau tableau chaque lundi.','A new board every Monday.'],
  bgEnd:['تسمية الشعور بصوت عالٍ تجعل الكلام عنه أسهل.','Nommer une émotion à voix haute aide à en parler.','Naming a feeling out loud makes it easier to talk about.'],
  bgNote:['تبقى اللوحة على هذا الهاتف حتى نهاية الأسبوع.','Le tableau reste sur ce téléphone jusqu’à la fin de la semaine.','The board stays on this phone until the end of the week.']
});
/* ---------------- fortunately, unfortunately (I36): a story in turns that goes up and down and ends on a good turn; nothing saved ---------------- */
const LUCK = [
 {ar:'ذات صباح، استيقظنا فوجدنا قطة تتكلم في المطبخ.',fr:'Un matin, nous avons trouvé un chat qui parlait dans la cuisine.',en:'One morning, we found a talking cat in the kitchen.'},
 {ar:'ربحنا رحلة عائلية إلى القمر.',fr:'Nous avons gagné un voyage en famille sur la Lune.',en:'We won a family trip to the Moon.'},
 {ar:'قررنا أن نطبخ أكبر كعكة في المدينة.',fr:'Nous avons décidé de faire le plus grand gâteau de la ville.',en:'We decided to bake the biggest cake in town.'},
 {ar:'في يوم الامتحان، رنّ المنبّه متأخرًا ساعة.',fr:'Le jour du contrôle, le réveil a sonné une heure en retard.',en:'On test day, the alarm rang one hour late.'},
 {ar:'وجدنا خريطة قديمة في صندوق الجدّة.',fr:'Nous avons trouvé une vieille carte dans la boîte de grand-mère.',en:'We found an old map in grandma’s box.'},
 {ar:'ذهبنا في نزهة إلى الجبل يوم الأحد.',fr:'Dimanche, nous sommes partis en balade à la montagne.',en:'On Sunday, we went for a walk in the mountains.'},
 {ar:'صار هاتفنا فجأة يفهم كلام الحيوانات.',fr:'Tout à coup, notre téléphone a compris la langue des animaux.',en:'Suddenly, our phone could understand animals.'},
 {ar:'جاء ضيوف كثيرون، والثلاجة شبه فارغة.',fr:'Beaucoup d’invités sont arrivés, et le frigo était presque vide.',en:'Lots of guests arrived, and the fridge was almost empty.'}
];
GAMES.push(
 {id:'luck',cat:'think',c:'g3',ic:'sparkle',who:'together',mins:4,t:{ar:'لحسن الحظ، لسوء الحظ',fr:'Heureusement, malheureusement',en:'Fortunately, unfortunately'},d:{ar:'حكاية بالتناوب: جملة تبدأ بـ«لسوء الحظ» وأخرى بـ«لحسن الحظ»، والحكاية تنتهي دائمًا بخير.',fr:'Une histoire à tour de rôle : une phrase commence par « Malheureusement », l’autre par « Heureusement », et elle finit toujours bien.',en:'A story in turns: one sentence starts with “Unfortunately”, the next with “Fortunately”, and it always ends well.'}}
);
CHAPTERS[CHAPTERS.length - 2].games.push('luck'); PATH.splice(PATH.indexOf('bingo'), 0, 'luck');
Object.assign(T,{
  lkHow:['نحكي حكاية واحدة بالتناوب. جملة تبدأ بـ«لسوء الحظ…» والتي بعدها بـ«لحسن الحظ…». ثماني جمل، والأخيرة دائمًا «لحسن الحظ».','On raconte une seule histoire à tour de rôle. Une phrase commence par « Malheureusement… », la suivante par « Heureusement… ». Huit phrases, et la dernière est toujours « Heureusement ».','We tell one story in turns. One sentence starts with “Unfortunately…”, the next with “Fortunately…”. Eight sentences, and the last one is always “Fortunately”.'],
  lkGo:['لنبدأ الحكاية','On commence l’histoire','Start the story'],
  lkStart:['بداية الحكاية','Le début de l’histoire','How the story starts'],
  lkOther:['بداية أخرى','Un autre début','Another start'],
  lkRead:['اقرأها بصوت عالٍ','Lisez-le à voix haute','Read it out loud'],
  lkF:['لحسن الحظ…','Heureusement…','Fortunately…'],
  lkU:['لسوء الحظ…','Malheureusement…','Unfortunately…'],
  lkTurn:['{0}، ابدأ جملتك بـ:','{0}, commence ta phrase par :','{0}, start your sentence with:'],
  lkN:['الجملة {0} من {1}','Phrase {0} sur {1}','Sentence {0} of {1}'],
  lkSaid:['قلتها','C’est dit','Said it'],
  lkEnd:['بعد كل «لسوء الحظ» جاء «لحسن الحظ». في الحياة أيضًا، المنعطف الصعب لا يدوم.','Après chaque « malheureusement » est venu un « heureusement ». Dans la vie aussi, un moment difficile ne dure pas.','Every “unfortunately” was followed by a “fortunately”. In life too, a hard turn does not last.'],
  lkAsk:['وفي حياتكما: ما الشيء الذي بدأ بـ«لسوء الحظ» وانتهى بـ«لحسن الحظ»؟','Et dans votre vie : qu’est-ce qui a commencé par « malheureusement » et fini par « heureusement » ?','And in your life: what started with “unfortunately” and ended with “fortunately”?'],
  lkNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- feelings memory (I37): pairs of a feeling picture and a feeling word; whoever finds a pair says when they last felt it; nothing saved ---------------- */
GAMES.push(
 {id:'pairs',cat:'feel',c:'g4',ic:'sparkle',who:'together',mins:5,t:{ar:'ذاكرة المشاعر',fr:'Mémoire des émotions',en:'Feelings memory'},d:{ar:'اقلبا البطاقات بالتناوب وابحثا عن صورة الشعور وكلمته. من يجد زوجًا يقول متى شعر به آخر مرة.',fr:'Retournez les cartes à tour de rôle et cherchez l’image d’une émotion et son mot. Qui trouve une paire dit quand il l’a ressentie la dernière fois.',en:'Take turns turning cards to find a feeling picture and its word. Whoever finds a pair says when they last felt it.'}}
);
CHAPTERS.push(
 {sky:'spark',games:['pairs'],t:{ar:'نلعب ونتكلم',fr:'Jouer et parler',en:'Play and talk'},s:{ar:'البيت المضيء صار مكانًا للّعب. نلعب، نضحك، وفي كل لعبة نعرف عن بعضنا شيئًا جديدًا.',fr:'La maison éclairée est devenue un lieu de jeu. On joue, on rit, et chaque jeu nous apprend quelque chose l’un sur l’autre.',en:'The bright house has become a place to play. We play, we laugh, and every game teaches us something new about each other.'},n:{ar:'سماء اللعب',fr:'Ciel du jeu',en:'Playful sky'}}
);
PATH.push('pairs');
Object.assign(T,{
  pmHow:['اثنتا عشرة بطاقة مقلوبة: صور مشاعر وكلمات بألوانها. اقلبا بطاقتين بالتناوب. صورة وكلمة من اللون نفسه؟ قل متى شعرت بهذا آخر مرة.','Douze cartes retournées : des images d’émotions et des mots de leur couleur. Retournez deux cartes chacun votre tour. Une image et un mot de la même couleur ? Dites quand vous l’avez ressenti la dernière fois.','Twelve cards face down: feeling pictures and words in their colours. Take turns flipping two. A picture and a word of the same colour? Say when you last felt it.'],
  pmGo:['لنقلب البطاقات','On retourne les cartes','Flip the cards'],
  pmTurn:['{0}، اقلب بطاقتين','{0}, retourne deux cartes','{0}, flip two cards'],
  pmNo:['ليستا زوجًا. الدور لـ{0}.','Pas une paire. À {0} de jouer.','Not a pair. {0}’s turn.'],
  pmYes:['زوج! «{0}»','Une paire ! « {0} »','A pair! “{0}”'],
  pmAsk:['{0}، متى شعرت بهذا آخر مرة؟','{0}, quand l’as-tu ressenti la dernière fois ?','{0}, when did you last feel this?'],
  pmSaid:['قلتها، الدور التالي','C’est dit, au suivant','Said it, next turn'],
  pmCard:['بطاقة {0}','Carte {0}','Card {0}'],
  pmBy:['وجدها {0}','Trouvée par {0}','Found by {0}'],
  pmEnd:['وجدتما الأزواج الستة، وسمعتما ست لحظات من حياة بعضكما.','Vous avez trouvé les six paires et entendu six moments de la vie de l’autre.','You found all six pairs and heard six moments from each other’s lives.'],
  pmEndQ:['أي لحظة سمعتها اليوم فاجأتك؟','Quel moment entendu aujourd’hui vous a surpris ?','Which moment you heard today surprised you?'],
  pmNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- only questions (I38): one minute of talking only in questions, a soft buzz when someone forgets, then open and closed questions; nothing saved ---------------- */
const QTOPIC = [
 {ar:'نهاية الأسبوع',fr:'Le week-end',en:'The weekend'},{ar:'يوم في المدرسة',fr:'Une journée à l’école',en:'A school day'},
 {ar:'رحلة أحلامنا',fr:'Notre voyage de rêve',en:'Our dream trip'},{ar:'أكلة نحبها',fr:'Un plat qu’on aime',en:'A dish we love'},
 {ar:'الأصدقاء',fr:'Les amis',en:'Friends'},{ar:'فيلم أو مسلسل',fr:'Un film ou une série',en:'A film or a series'},
 {ar:'يوم أحد مثالي',fr:'Un dimanche parfait',en:'A perfect Sunday'},{ar:'المستقبل',fr:'L’avenir',en:'The future'}
];
const QOPEN = {
 open:[{ar:'ماذا كان أجمل شيء اليوم؟',fr:'Quelle a été la meilleure chose aujourd’hui ?',en:'What was the best thing today?'},{ar:'كيف شعرت عندما…؟',fr:'Comment tu t’es senti quand… ?',en:'How did you feel when…?'},{ar:'ما رأيك في…؟',fr:'Qu’est-ce que tu penses de… ?',en:'What do you think about…?'}],
 closed:[{ar:'هل كان يومك جيدًا؟',fr:'Ta journée était bien ?',en:'Was your day good?'},{ar:'هل أعجبك؟',fr:'Ça t’a plu ?',en:'Did you like it?'},{ar:'هل أنهيت؟',fr:'Tu as fini ?',en:'Are you done?'}]
};
GAMES.push(
 {id:'asks',cat:'talk',c:'g2',ic:'chat',who:'together',mins:3,t:{ar:'أسئلة فقط',fr:'Rien que des questions',en:'Only questions'},d:{ar:'دقيقة واحدة نتكلم فيها بالأسئلة فقط. من ينسى يسمع «بزّ» لطيفة. ثم نرى أي الأسئلة فتحت الكلام.',fr:'Une minute où l’on parle seulement avec des questions. Qui oublie entend un petit « bzz ». Puis on voit quelles questions ont ouvert la discussion.',en:'One minute of talking only in questions. Whoever forgets hears a soft “bzz”. Then we see which questions opened up the talk.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('asks'); PATH.push('asks');
Object.assign(T,{
  oqHow:['دقيقة نتكلم فيها بالأسئلة فقط! من يقول جملة ليست سؤالًا، يلمس الآخر زرّه. ثم نرى أي سؤال فتح الكلام أكثر.','Une minute à ne parler qu’avec des questions ! Si quelqu’un dit une phrase qui n’est pas une question, l’autre touche son bouton. Puis on voit quelle question a le plus fait parler.','One minute of talking only in questions! If someone says a sentence that is not a question, the other taps their button. Then we see which question got us talking most.'],
  oqGo:['لنختر موضوعًا','On choisit un sujet','Pick a topic'],
  oqTopic:['الموضوع','Le sujet','The topic'],
  oqOther:['موضوع آخر','Un autre sujet','Another topic'],
  oqFirst:['{0} يبدأ بأول سؤال.','{0} commence avec la première question.','{0} starts with the first question.'],
  oqForgot:['{0} نسي','{0} a oublié','{0} forgot'],
  oqTapHint:['إذا قال أحدكما جملة ليست سؤالًا، المسا زرّه.','Si l’un de vous dit une phrase qui n’est pas une question, touchez son bouton.','If one of you says a sentence that is not a question, tap their button.'],
  oqOops:['بزّ! {0}، نعود إلى سؤال.','Bzz ! {0}, on revient à une question.','Bzz! {0}, back to a question.'],
  oqTime:['انتهت الدقيقة!','La minute est finie !','The minute is over!'],
  oqLearn:['الأسئلة المفتوحة تفتح الكلام','Les questions ouvertes ouvrent la discussion','Open questions open up the talk'],
  oqOpenT:['مفتوحة: جواب طويل','Ouvertes : une longue réponse','Open: a long answer'],
  oqClosedT:['مغلقة: نعم أو لا','Fermées : oui ou non','Closed: yes or no'],
  oqAsk:['أي سؤال جعلكما تتكلمان أكثر؟ هل كان مفتوحًا أم مغلقًا؟','Quelle question vous a fait parler le plus ? Était-elle ouverte ou fermée ?','Which question made you talk the most? Was it open or closed?'],
  oqEnd:['سؤال مفتوح واحد يمكن أن يفتح حديثًا طويلًا. جرّبا واحدًا الليلة على العشاء.','Une seule question ouverte peut ouvrir une longue discussion. Essayez-en une ce soir au dîner.','One open question can open a long talk. Try one tonight at dinner.'],
  oqNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- who starts? (I39): a glowing frame hops between the two avatars and stops on the one who starts ---------------- */
Object.assign(T,{
  wsTitle:['من يبدأ؟','Qui commence ?','Who starts?'],
  wsSpin:['الإطار يقفز…','Le cadre saute…','The frame is jumping…'],
  wsWho:['{0} يبدأ!','{0} commence !','{0} starts!'],
  wsGo:['لنبدأ','C’est parti','Let’s go']
});
/* ---------------- yes, and… (I40): plan a pretend family day together, every sentence starts with "Yes, and…"; one idea can go on our list ---------------- */
const YESDAY = [
 {ar:'يوم على جزيرة لا يسكنها أحد',fr:'Une journée sur une île déserte',en:'A day on a desert island'},
 {ar:'يوم نكون فيه أبطالًا خارقين',fr:'Une journée où nous sommes des super-héros',en:'A day as superheroes'},
 {ar:'يوم في سنة 2050',fr:'Une journée en 2050',en:'A day in the year 2050'},
 {ar:'يوم نفتح فيه مطعمًا صغيرًا',fr:'Une journée à tenir un petit restaurant',en:'A day running a small restaurant'},
 {ar:'يوم في محطة فضائية',fr:'Une journée dans une station spatiale',en:'A day on a space station'},
 {ar:'يوم في مزرعة بلا هواتف',fr:'Une journée à la ferme, sans téléphone',en:'A day on a farm with no phones'},
 {ar:'يوم نصوّر فيه فيلمًا عائليًا',fr:'Une journée à tourner un film en famille',en:'A day making a family film'},
 {ar:'يوم في مدينة تحت البحر',fr:'Une journée dans une ville sous la mer',en:'A day in a city under the sea'}
];
GAMES.push(
 {id:'yesand',cat:'think',c:'g3',ic:'sparkle',who:'together',mins:5,t:{ar:'نعم، و…',fr:'Oui, et…',en:'Yes, and…'},d:{ar:'نخطط معًا ليوم عائلي من الخيال. كل جملة تبدأ بـ«نعم، و…» وتبني على ما قبلها، بلا «لا».',fr:'On imagine ensemble une journée en famille. Chaque phrase commence par « Oui, et… » et continue la précédente, sans « non ».',en:'Plan a pretend family day together. Every sentence starts with “Yes, and…” and builds on the last one, never “no”.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('yesand'); PATH.push('yesand');
Object.assign(T,{
  yaHow:['نتخيل معًا يومًا عائليًا. الأول يقول ما نفعله، وكل جملة بعدها تبدأ بـ«نعم، و…» وتضيف شيئًا. لا «لا» ولا «لكن»: كل فكرة مقبولة.','On imagine ensemble une journée en famille. Le premier dit ce qu’on fait, puis chaque phrase commence par « Oui, et… » et ajoute quelque chose. Ni « non » ni « mais » : toutes les idées sont bonnes.','We imagine a family day together. The first says what we do, then each sentence starts with “Yes, and…” and adds something. No “no” and no “but”: every idea is welcome.'],
  yaGo:['لنختر يومنا','On choisit notre journée','Pick our day'],
  yaDay:['يومنا من الخيال','Notre journée imaginaire','Our pretend day'],
  yaOther:['يوم آخر','Une autre journée','Another day'],
  yaStartQ:['{0}، كيف يبدأ صباح هذا اليوم؟','{0}, comment commence le matin de cette journée ?','{0}, how does the morning of this day begin?'],
  yaTurn:['{0}، ابدأ جملتك بـ:','{0}, commence ta phrase par :','{0}, start your sentence with:'],
  yaYes:['نعم، و…','Oui, et…','Yes, and…'],
  yaN:['الجملة {0} من {1}','Phrase {0} sur {1}','Sentence {0} of {1}'],
  yaSaid:['قلتها','C’est dit','Said it'],
  yaOops:['قلت «لا»؟','J’ai dit « non » ?','Said “no”?'],
  yaRetry:['لا بأس! أعد الجملة وابدأها بـ«نعم، و…».','Pas grave ! Redis ta phrase en commençant par « Oui, et… ».','No problem! Say it again, starting with “Yes, and…”.'],
  yaT0:['الصباح','Le matin','Morning'], yaT1:['الضحى','La matinée','Mid-morning'], yaT2:['الظهر','Midi','Noon'], yaT3:['بعد الظهر','L’après-midi','Afternoon'],
  yaT4:['العصر','Le goûter','Late afternoon'], yaT5:['المغرب','Le coucher du soleil','Sunset'], yaT6:['المساء','Le soir','Evening'], yaT7:['الليل','La nuit','Night'],
  yaEnd:['بنيتما يومًا كاملًا معًا، فكرة فوق فكرة. «نعم، و…» تجعل كل واحد يشعر أن فكرته مسموعة.','Vous avez construit une journée entière ensemble, idée après idée. « Oui, et… » montre à chacun que son idée est entendue.','You built a whole day together, idea on idea. “Yes, and…” shows each one that their idea is heard.'],
  yaReal:['هل في يومكما فكرة يمكن أن تفعلاها حقًا؟','Y a-t-il dans votre journée une idée à faire pour de vrai ?','Is there an idea from your day you could really do?'],
  yaPh:['فكرة نفعلها حقًا','Une idée à faire pour de vrai','An idea to really do'],
  yaWhose:['فكرة من؟','L’idée de qui ?','Whose idea?'],
  yaAdd:['أضفها إلى قائمتنا','L’ajouter à notre liste','Add it to our list'],
  yaAdded:['أُضيفت إلى «قائمتنا لهذه السنة» في الملف.','Ajoutée à « Notre liste de l’année » dans le profil.','Added to “Our list for this year” in the profile.'],
  yaNote:['لا يُحفظ شيء من الحكاية.','Rien de l’histoire n’est gardé.','Nothing of the story is saved.']
});
/* ---------------- tic-tac-talk (I41): three pieces each, the oldest fades; each cell holds a light question for whoever plays there ---------------- */
const TTQ = [
 {ar:'رائحة تحبها؟',fr:'Une odeur que tu aimes ?',en:'A smell you love?'},{ar:'أكلة لا تحبها؟',fr:'Un plat que tu n’aimes pas ?',en:'A food you dislike?'},
 {ar:'أفضل لحظة اليوم؟',fr:'Le meilleur moment du jour ?',en:'Best moment today?'},{ar:'أغنية تعيدها كثيرًا؟',fr:'Une chanson en boucle ?',en:'A song on repeat?'},
 {ar:'مكان تحلم به؟',fr:'Un lieu de rêve ?',en:'A dream place?'},{ar:'شيء يضحكك؟',fr:'Ce qui te fait rire ?',en:'What makes you laugh?'},
 {ar:'حيوانك المفضل؟',fr:'Ton animal préféré ?',en:'Favourite animal?'},{ar:'قوة خارقة تريدها؟',fr:'Un super-pouvoir ?',en:'A superpower you want?'},
 {ar:'شيء تعلمته مؤخرًا؟',fr:'Un truc appris récemment ?',en:'Something you learned lately?'},{ar:'لون يشبه يومك؟',fr:'La couleur de ta journée ?',en:'The colour of your day?'},
 {ar:'ذكرى من الطفولة؟',fr:'Un souvenir d’enfance ?',en:'A childhood memory?'},{ar:'فيلم تنصح به؟',fr:'Un film à conseiller ?',en:'A film to recommend?'},
 {ar:'هواية تريد تجربتها؟',fr:'Un loisir à essayer ?',en:'A hobby to try?'},{ar:'شخص يلهمك؟',fr:'Quelqu’un qui t’inspire ?',en:'Someone who inspires you?'},
 {ar:'أجمل هدية أخذتها؟',fr:'Ton plus beau cadeau ?',en:'The best gift you got?'},{ar:'شيء يهدئك؟',fr:'Ce qui te calme ?',en:'Something that calms you?'},
 {ar:'عطلة أحلامك؟',fr:'Tes vacances de rêve ?',en:'Your dream holiday?'},{ar:'كلمة تصف أسبوعك؟',fr:'Un mot pour ta semaine ?',en:'A word for your week?'}
];
GAMES.push(
 {id:'ttt',cat:'think',c:'g5',ic:'square',who:'together',mins:5,t:{ar:'إكس-أو نتكلم',fr:'Morpion bavard',en:'Tic-tac-talk'},d:{ar:'إكس-أو لاثنين على هاتف واحد: ثلاث قطع فقط لكل واحد، وفي كل خانة سؤال يجيب عنه من يلعب فيها.',fr:'Un morpion à deux sur un téléphone : trois pièces chacun, et chaque case cache une question pour celui qui y joue.',en:'Tic-tac-toe for two on one phone: three pieces each, and every cell holds a question for whoever plays there.'}}
);
CHAPTERS.push(
 {sky:'neon',games:['ttt'],t:{ar:'سهرة ألعاب',fr:'Soirée jeux',en:'Game night'},s:{ar:'الليلة سهرة ألعاب في البيت. نلعب ونتنافس بلطف، والأهم: نتكلم ونضحك معًا.',fr:'Ce soir, c’est soirée jeux à la maison. On joue, on se défie gentiment, et surtout on parle et on rit ensemble.',en:'Tonight is game night at home. We play, we challenge each other kindly, and above all we talk and laugh together.'},n:{ar:'سماء السهرة',fr:'Ciel de soirée',en:'Night-out sky'}}
);
PATH.push('ttt');
Object.assign(T,{
  ttHow:['إكس-أو بثلاث قطع لكل واحد: حين تضع الرابعة تختفي أقدم قطعة لك. في كل خانة سؤال صغير تجيب عنه حين تلعب فيها. ثلاث في خط تفوز.','Un morpion à trois pièces chacun : quand tu poses la quatrième, ta plus ancienne disparaît. Chaque case cache une petite question : tu y réponds en y jouant. Trois en ligne pour gagner.','Tic-tac-toe with three pieces each: place a fourth and your oldest one fades. Each cell holds a small question you answer when you play there. Three in a row wins.'],
  ttGo:['لنلعب','On joue','Let’s play'],
  ttTurn:['دور {0}: اختر خانة','À {0} : choisis une case','{0}’s turn: pick a cell'],
  ttOld:['القطعة التي تنبض ستختفي عندما تضع الجديدة.','La pièce qui clignote disparaîtra quand tu poseras la nouvelle.','The pulsing piece will fade when you place a new one.'],
  ttAnswer:['{0}، أجب:','{0}, réponds :','{0}, answer:'],
  ttDone:['أجبت','J’ai répondu','Answered'],
  ttWin:['ثلاثة في خط! {0} يفوز.','Trois en ligne ! {0} gagne.','Three in a row! {0} wins.'],
  ttStop:['نكتفي بهذا','On s’arrête là','Stop here'],
  ttCell:['خانة: {0}','Case : {0}','Cell: {0}'],
  ttHeard:['الأجوبة التي سمعتماها من بعضكما: {0}','Réponses entendues l’un de l’autre : {0}','Answers you heard from each other: {0}'],
  ttEnd:['الفوز جميل، لكن الأجمل ما عرفتماه عن بعضكما. أي جواب فاجأكما؟','Gagner, c’est bien, mais le plus beau, c’est ce que vous avez appris l’un sur l’autre. Quelle réponse vous a surpris ?','Winning is nice, but the best part is what you learned about each other. Which answer surprised you?'],
  ttNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- one word each (I42): one sentence built together, one word per turn, on a theme; nothing saved ---------------- */
const OWTHEME = [
 {ar:'أمنية لعائلتنا',fr:'Un souhait pour notre famille',en:'A wish for our family'},
 {ar:'عنوان خبر مضحك عنا',fr:'Un titre de journal drôle sur nous',en:'A funny news headline about us'},
 {ar:'أفضل عطلة',fr:'Les meilleures vacances',en:'The best holiday'},
 {ar:'قاعدة جديدة ومضحكة للبيت',fr:'Une nouvelle règle drôle pour la maison',en:'A funny new house rule'},
 {ar:'وصفة طبخ من الخيال',fr:'Une recette imaginaire',en:'An imaginary recipe'},
 {ar:'ما نحبه في بعضنا',fr:'Ce qu’on aime l’un chez l’autre',en:'What we like about each other'}
];
GAMES.push(
 {id:'oneword',cat:'think',c:'g2',ic:'chat',who:'together',mins:4,t:{ar:'كلمة لكل واحد',fr:'Un mot chacun',en:'One word each'},d:{ar:'نبني جملة واحدة معًا، كلمة واحدة في كل دور، ثم نقرؤها بصوت عالٍ.',fr:'On construit une seule phrase ensemble, un mot à chaque tour, puis on la lit à voix haute.',en:'Build one sentence together, one word per turn, then read it out loud.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('oneword'); PATH.push('oneword');
Object.assign(T,{
  owHow:['نختار موضوعًا، ثم نكتب جملة واحدة معًا: كلمة واحدة لكل واحد في دوره. لا أحد يعرف إلى أين تذهب الجملة!','On choisit un sujet, puis on écrit une phrase ensemble : un mot chacun, à son tour. Personne ne sait où elle va !','Pick a topic, then write one sentence together: one word each, in turn. Nobody knows where it will go!'],
  owGo:['لنختر موضوعًا','On choisit un sujet','Pick a topic'],
  owTheme:['الموضوع','Le sujet','The topic'],
  owOther:['موضوع آخر','Un autre sujet','Another topic'],
  owTurn:['{0}، أضف كلمة واحدة','{0}, ajoute un seul mot','{0}, add one word'],
  owPh:['كلمة واحدة','Un seul mot','One word'],
  owAdd:['أضف','Ajouter','Add'],
  owOne:['كلمة واحدة فقط، بلا مسافات.','Un seul mot, sans espace.','Just one word, no spaces.'],
  owUndo:['احذف آخر كلمة','Effacer le dernier mot','Remove last word'],
  owReady:['جملتنا جاهزة','Notre phrase est prête','Our sentence is ready'],
  owEmpty:['الجملة تبدأ هنا…','La phrase commence ici…','The sentence starts here…'],
  owRead:['اقرآها معًا بصوت عالٍ!','Lisez-la ensemble à voix haute !','Read it out loud together!'],
  owEnd:['جملة واحدة، وفكرتان تبني كل منهما على الأخرى. هل خرجت كما توقعتما؟','Une seule phrase, et deux idées qui se construisent l’une sur l’autre. Est-elle sortie comme vous pensiez ?','One sentence, two minds building on each other. Did it turn out as you expected?'],
  owNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- shrink the storm (I43): name how big the feeling is, then slow breaths shrink the storm cloud; never rewards hitting or shouting ---------------- */
const SM_HELP = [
 {ar:'كأس ماء',fr:'Un verre d’eau',en:'A glass of water'},{ar:'مشي قليل',fr:'Marcher un peu',en:'A short walk'},
 {ar:'كلام مع شخص أثق به',fr:'Parler à quelqu’un de confiance',en:'Talking to someone I trust'},{ar:'موسيقى هادئة',fr:'Une musique calme',en:'Calm music'},
 {ar:'عناق',fr:'Un câlin',en:'A hug'},{ar:'أكتب ما أشعر به',fr:'Écrire ce que je ressens',en:'Writing down how I feel'}
];
GAMES.push(
 {id:'storm',cat:'calm',c:'g1',ic:'wind',who:'together',mins:3,t:{ar:'نصغّر العاصفة',fr:'On rétrécit l’orage',en:'Shrink the storm'},d:{ar:'عندما يكبر الغضب أو القلق: نقول كم هو كبير، ثم نتنفس ببطء فتصغر الغيمة.',fr:'Quand la colère ou l’inquiétude grandit : on dit sa taille, puis on respire lentement et le nuage rétrécit.',en:'When anger or worry gets big: say how big it is, then breathe slowly and the cloud shrinks.'}}
);
CHAPTERS.find(c => c.sky === 'mend').games.push('storm'); PATH.splice(PATH.indexOf('bingo'), 0, 'storm');
Object.assign(T,{
  smHow:['حين يكبر الغضب أو القلق، الصراخ لا يصغّره. كثيرون يجدون أن التنفس البطيء يساعد العاصفة على المرور. يلعبها واحد منكما، أو الاثنان معًا.','Quand la colère ou l’inquiétude grandit, crier ne la rend pas plus petite. Beaucoup trouvent que respirer lentement aide l’orage à passer. Un seul de vous peut jouer, ou les deux.','When anger or worry gets big, shouting doesn’t make it smaller. Many people find slow breathing helps the storm pass. One of you can play, or both together.'],
  smGo:['لنبدأ','On commence','Start'],
  smSizeQ:['كم هي كبيرة العاصفة الآن؟','Quelle taille a l’orage maintenant ?','How big is the storm right now?'],
  smS0:['صغيرة','Petit','Small'], smS1:['متوسطة','Moyen','Medium'], smS2:['كبيرة','Grand','Big'],
  smOk:['شكرًا لأنك قلتها. تسمية الشعور خطوة أولى.','Merci de l’avoir dit. Nommer ce qu’on ressent est un premier pas.','Thank you for saying it. Naming a feeling is a first step.'],
  smPress:['اضغط مطولًا على الغيمة وخذ نفسًا بطيئًا من الأنف.','Appuie longtemps sur le nuage et inspire lentement par le nez.','Press and hold the cloud and breathe in slowly through your nose.'],
  smIn:['شهيق… {0}','Inspire… {0}','Breathe in… {0}'],
  smLet:['الآن اترك الغيمة وأخرج النفس ببطء.','Maintenant lâche le nuage et souffle lentement.','Now let go and breathe out slowly.'],
  smOut:['زفير بطيء…','Souffle lentement…','Breathe out slowly…'],
  smSoon:['أطول قليلًا. خذ وقتك.','Un peu plus longtemps. Prends ton temps.','A little longer. Take your time.'],
  smAgain:['جيد. مرة أخرى.','Bien. Encore une fois.','Good. Once more.'],
  smCloud:['الغيمة: اضغط مطولًا أثناء الشهيق','Le nuage : appuie longtemps en inspirant','The cloud: press and hold while breathing in'],
  smSmall:['العاصفة صغرت. ما الذي يمكن أن يساعدك الآن؟','L’orage est plus petit. Qu’est-ce qui peut t’aider maintenant ?','The storm is smaller. What could help you now?'],
  smPick:['اختيار جيد. يمكنك أن تفعله الآن.','Bon choix. Tu peux le faire maintenant.','Good choice. You can do it now.'],
  smEnd:['المشاعر الكبيرة تمرّ مثل العواصف. يمكنكما العودة إلى هنا كلما احتجتما.','Les grandes émotions passent comme les orages. Vous pouvez revenir ici quand vous en avez besoin.','Big feelings pass like storms. You can come back here whenever you need.'],
  smNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- pass the orb (I44): tap to hand a glowing orb back and forth; it stops at a random moment and whoever holds it answers a light question ---------------- */
GAMES.push(
 {id:'passorb',cat:'act',c:'g4',ic:'sparkle',who:'together',mins:4,t:{ar:'مرّر الكرة المضيئة',fr:'Passe l’orbe',en:'Pass the orb'},d:{ar:'نمرّر كرة مضيئة بلمسة. تتوقف في لحظة لا يعرفها أحد، ومن يمسكها يجيب عن سؤال صغير.',fr:'On se passe un orbe lumineux d’un toucher. Il s’arrête au hasard, et celui qui le tient répond à une petite question.',en:'Hand a glowing orb back and forth with a tap. It stops at a surprise moment, and whoever holds it answers a small question.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('passorb'); PATH.push('passorb');
Object.assign(T,{
  poHow:['اجلسا جنبًا إلى جنب والهاتف بينكما. المس الكرة لتمرّرها بسرعة. تتوقف فجأة، ومن تتوقف عنده يجيب عن سؤال صغير. أربع جولات.','Côte à côte, le téléphone entre vous. Touchez l’orbe pour le passer, vite ! Il s’arrête par surprise, et celui qui l’a répond à une petite question. Quatre manches.','Side by side, the phone between you. Tap the orb to pass it, quickly! It stops by surprise, and whoever has it answers a small question. Four rounds.'],
  poGo:['لنلعب','On joue','Let’s play'], poStart:['ابدأ الجولة','Lancer la manche','Start the round'],
  poRound:['الجولة {0} من {1}','Manche {0} sur {1}','Round {0} of {1}'],
  poHold:['الكرة عند {0}. المسها لتمرّرها!','L’orbe est chez {0}. Touche-le pour le passer !','{0} has the orb. Tap it to pass!'],
  poOrb:['الكرة المضيئة: المسها لتمرّرها','L’orbe : touche-le pour le passer','The orb: tap to pass it'],
  poStop:['توقفت الكرة عند {0}!','L’orbe s’est arrêté chez {0} !','The orb stopped with {0}!'],
  poAsk:['{0}، أجب:','{0}, réponds :','{0}, answer:'],
  poDone:['أجبت','J’ai répondu','Answered'],
  poEnd:['أربع جولات وأربعة أجوبة. أي جواب تريدان أن تعرفا عنه أكثر؟','Quatre manches et quatre réponses. Laquelle voulez-vous approfondir ?','Four rounds and four answers. Which one do you want to hear more about?'],
  poNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- favourite questions in the talk cards (I45) ---------------- */
Object.assign(T,{
  favT:['المفضلة','Favoris','Favourites'],
  favAdd:['احفظ هذا السؤال في المفضلة','Garder cette question en favori','Keep this question as a favourite'],
  favEmpty:['لا أسئلة مفضلة بعد. المسا النجمة على بطاقة أعجبتكما.','Pas encore de favoris. Touchez l’étoile d’une carte que vous avez aimée.','No favourites yet. Tap the star on a card you liked.'],
  favHint:['أسئلتكما المفضلة','Vos questions préférées','Your favourite questions']
});
/* ---------------- leaves on the stream (I46): write a passing thought on a leaf and watch the river carry it away; nothing is saved ---------------- */
GAMES.push(
 {id:'leaves',cat:'calm',c:'g3',ic:'wind',who:'together',mins:3,t:{ar:'أوراق على النهر',fr:'Des feuilles sur la rivière',en:'Leaves on the stream'},d:{ar:'نكتب فكرة تشغلنا على ورقة شجر، ونضعها على النهر، ونراها تبتعد.',fr:'On écrit une pensée qui nous occupe sur une feuille, on la pose sur la rivière et on la regarde partir.',en:'Write a thought that keeps coming back on a leaf, put it on the river and watch it drift away.'}}
);
CHAPTERS.find(c => c.sky === 'cosmos').games.push('leaves'); PATH.splice(PATH.indexOf('stars') + 1, 0, 'leaves');
const LV_IDEAS=[
 {ar:'امتحان غدًا',fr:'Le contrôle de demain',en:'Tomorrow’s test'},{ar:'خلاف صغير',fr:'Une petite dispute',en:'A small argument'},
 {ar:'الواجبات',fr:'Les devoirs',en:'Homework'},{ar:'صديق لم يرد',fr:'Un ami qui n’a pas répondu',en:'A friend who didn’t reply'},
 {ar:'شغل كثير',fr:'Trop de travail',en:'Too much work'},{ar:'ماذا سيقولون؟',fr:'Ce qu’ils vont dire',en:'What will they think?'},
 {ar:'كلمة قلتها',fr:'Un mot que j’ai dit',en:'Something I said'},{ar:'التأخر صباحًا',fr:'Le retard du matin',en:'Being late in the morning'},
 {ar:'الهاتف',fr:'Le téléphone',en:'The phone'},{ar:'غدًا',fr:'Demain',en:'Tomorrow'}
];
Object.assign(T,{
  lvHow:['أحيانًا تعود فكرة مرة بعد مرة. اكتبها بكلمات قليلة على ورقة، ضعها على النهر وانظر إليها تبتعد. لا داعي لحلّها الآن. بالتناوب، أو وحدك.','Parfois une pensée revient sans cesse. Écris-la en quelques mots sur une feuille, pose-la sur la rivière et regarde-la partir. Pas besoin de la régler maintenant. Chacun son tour, ou seul.','Sometimes a thought keeps coming back. Write it in a few words on a leaf, put it on the river and watch it drift away. No need to fix it now. Take turns, or play alone.'],
  lvGo:['إلى النهر','Vers la rivière','To the river'],
  lvWho:['من يكتب الآن؟','Qui écrit maintenant ?','Who is writing now?'],
  lvAsk:['الفكرة التي تريد وضعها على الورقة','La pensée à poser sur la feuille','The thought to put on the leaf'],
  lvPh:['فكرة قصيرة…','Une pensée…','A thought…'],
  lvPut:['على النهر','Sur la rivière','On the river'],
  lvIdeas:['أو اختر واحدة','Ou choisis-en une','Or pick one'],
  lvFirst:['اكتب فكرة، ثم ضعها على النهر.','Écris une pensée, puis pose-la sur la rivière.','Write a thought, then put it on the river.'],
  lvGoes:['الورقة تبتعد مع الماء. ورقة {0}.','La feuille s’en va avec l’eau. Feuille {0}.','The leaf drifts away with the water. Leaf {0}.'],
  lvMore:['ورقة {0}. يمكنكما إضافة أخرى، أو التوقف هنا.','Feuille {0}. Vous pouvez en ajouter une autre, ou vous arrêter ici.','Leaf {0}. You can add another one, or stop here.'],
  lvDone:['انتهينا','On a fini','We’re done'],
  lvEnd:[{one:'ورقة واحدة ذهبت مع النهر. الأفكار تأتي وتذهب مثل الماء. أي فكرة صارت أخف الآن؟',two:'ورقتان ذهبتا مع النهر. الأفكار تأتي وتذهب مثل الماء. أي فكرة صارت أخف الآن؟',few:'{0} أوراق ذهبت مع النهر. الأفكار تأتي وتذهب مثل الماء. أي فكرة صارت أخف الآن؟',many:'{0} ورقة ذهبت مع النهر. الأفكار تأتي وتذهب مثل الماء. أي فكرة صارت أخف الآن؟'},{one:'{0} feuille est partie avec la rivière. Les pensées viennent et partent comme l’eau. Laquelle semble plus légère maintenant ?',other:'{0} feuilles sont parties avec la rivière. Les pensées viennent et partent comme l’eau. Laquelle semble plus légère maintenant ?'},{one:'{0} leaf went with the river. Thoughts come and go like water. Which one feels lighter now?',other:'{0} leaves went with the river. Thoughts come and go like water. Which one feels lighter now?'}],
  lvNote:['لا يُحفظ شيء: الكلمات تختفي مع الأوراق.','Rien n’est gardé : les mots partent avec les feuilles.','Nothing is saved: the words go with the leaves.']
});
/* ---------------- happy categories (I47): a letter is drawn; together find one word for each warm category before the soft timer ends ---------------- */
GAMES.push(
 {id:'cats',cat:'act',c:'g2',ic:'sparkle',who:'together',mins:4,t:{ar:'حرف وفئات سعيدة',fr:'Le jeu du bac joyeux',en:'Happy categories'},d:{ar:'يظهر حرف، ونبحث معًا عن كلمة تبدأ به لكل فئة: أكلة نحبها، مكان نزوره، شيء يضحكنا…',fr:'Une lettre apparaît, et ensemble on trouve un mot qui commence par elle pour chaque catégorie : un plat aimé, un lieu à visiter, ce qui nous fait rire…',en:'A letter appears, and together you find a word starting with it for each category: a food you like, a place to visit, something that makes you laugh…'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('cats'); PATH.push('cats');
const HC_CATS=[
 {ar:'أكلة نحبها',fr:'Un plat qu’on aime',en:'A food we like'},{ar:'مكان نحب أن نزوره معًا',fr:'Un lieu à visiter ensemble',en:'A place to visit together'},
 {ar:'شيء يضحكنا',fr:'Quelque chose qui nous fait rire',en:'Something that makes us laugh'},{ar:'حيوان',fr:'Un animal',en:'An animal'},
 {ar:'شيء في بيتنا',fr:'Un objet de notre maison',en:'Something in our home'},{ar:'كلمة لطيفة',fr:'Un mot gentil',en:'A kind word'},
 {ar:'مهنة',fr:'Un métier',en:'A job'},{ar:'لعبة أو رياضة',fr:'Un jeu ou un sport',en:'A game or a sport'},
 {ar:'شيء في الطبيعة',fr:'Quelque chose dans la nature',en:'Something in nature'},{ar:'شيء نأخذه في سفر',fr:'Une chose à emporter en voyage',en:'Something to take on a trip'},
 {ar:'حلوى',fr:'Un dessert',en:'A sweet treat'},{ar:'شيء يجعلنا نشعر بالراحة',fr:'Une chose qui nous fait du bien',en:'Something that makes us feel good'}
];
Object.assign(T,{
  hcHow:['يظهر حرف. ابحثا معًا عن كلمة تبدأ به لكل فئة، قولاها بصوت عالٍ، ثم يلمس صاحبها صورته. دقيقتان، وكل كلمة تُحسب للفريق.','Une lettre apparaît. Trouvez ensemble un mot qui commence par elle pour chaque catégorie, dites-le, puis celui qui l’a trouvé touche son visage. Deux minutes, et chaque mot compte pour l’équipe.','A letter appears. Together, find a word starting with it for each category, say it, then whoever found it taps their face. Two minutes, and every word counts for the team.'],
  hcGo:['اسحب حرفًا','Tirer une lettre','Draw a letter'],
  hcLetters:['ب ت ج ح د ر س ش ص ع ف ق ك ل م ن و','A B C D F G L M N P R S T V','A B C D F G H L M P R S T W'],
  hcDrawing:['الحرف يدور…','La lettre tourne…','The letter is spinning…'],
  hcLetter:['الحرف: {0}','La lettre : {0}','The letter: {0}'],
  hcStart:['ابدأ الوقت','Lancer le temps','Start the timer'],

  hcFound:['{0} وجد كلمة: {1}','{0} a trouvé un mot : {1}','{0} found a word: {1}'],
  hcLeft:['بقي {0} ثانية','Encore {0} s','{0} s left'],
  hcTime:['انتهى الوقت!','Temps écoulé !','Time’s up!'],
  hcTap:['قولا كلمة، ثم المسا صورتكما.','Dites un mot, puis touchez votre visage.','Say a word, then tap your face.'],
  hcCount:['الكلمات حتى الآن: {0}. رائع!',{one:'{0} mot pour l’instant. Bravo !',other:'{0} mots pour l’instant. Bravo !'},{one:'{0} word so far. Great!',other:'{0} words so far. Great!'}],
  hcDone:['انتهينا','On a fini','We’re done'], hcSee:['لنرَ النتيجة','Voir le résultat','See how we did'],
  hcEnd:['كلمات وجدتماها معًا: {0}. وفئات وجد فيها كل واحد كلمته: {1}. أي كلمة أضحكتكما؟','Mots trouvés ensemble : {0}. Catégories où chacun a trouvé le sien : {1}. Quel mot vous a fait rire ?','Words found together: {0}. Categories where you each found one: {1}. Which word made you laugh?'],
  hcEnd0:['هذا الحرف كان صعبًا! جرّبا حرفًا آخر.','Cette lettre était difficile ! Essayez-en une autre.','That letter was a hard one! Try another.'],
  hcNote:['لا يُحفظ شيء. «العب مرة أخرى» يسحب حرفًا جديدًا.','Rien n’est gardé. « Rejouer » tire une nouvelle lettre.','Nothing is saved. “Play again” draws a new letter.']
});
/* ---------------- rose, bud, thorn (I49): an evening check-in for two; a small plant grows as both answer; nothing is saved ---------------- */
GAMES.push(
 {id:'rose',cat:'talk',c:'g5',ic:'heart',who:'together',mins:5,t:{ar:'وردة وشوكة وبرعم',fr:'Rose, épine, bourgeon',en:'Rose, thorn, bud'},d:{ar:'في آخر اليوم: شيء جميل، شيء صعب، وشيء ننتظره. وتنمو نبتة صغيرة مع كل جواب.',fr:'En fin de journée : une chose belle, une chose difficile, et une chose qu’on attend. Une petite plante pousse à chaque réponse.',en:'At the end of the day: one good thing, one hard thing, and one thing to look forward to. A small plant grows with each answer.'}}
);
CHAPTERS.find(c => c.sky === 'moon').games.push('rose'); { const ch = CHAPTERS.find(c => c.sky === 'moon').games; PATH.splice(PATH.indexOf(ch[ch.length - 2]) + 1, 0, 'rose'); }
Object.assign(T,{
  rbHow:['لآخر اليوم. كل واحد يقول: وردة (شيء جميل اليوم)، شوكة (شيء صعب)، وبرعم (شيء ينتظره). الآخر يسمع فقط، بلا نصيحة. ومع كل جواب تنمو نبتتكما.','Pour la fin de la journée. Chacun dit une rose (une belle chose aujourd’hui), une épine (une chose difficile) et un bourgeon (une chose qu’il attend). L’autre écoute, sans conseil. À chaque réponse, votre plante pousse.','For the end of the day. Each says a rose (something good today), a thorn (something hard) and a bud (something to look forward to). The other just listens, with no advice. Your plant grows with each answer.'],
  rbGo:['لنبدأ','On commence','Start'],
  rbStep:['الخطوة {0} من 3','Étape {0} sur 3','Step {0} of 3'],
  rb_rose:['الوردة','La rose','The rose'], rb_thorn:['الشوكة','L’épine','The thorn'], rb_bud:['البرعم','Le bourgeon','The bud'],
  rbQ_rose:['ما أجمل شيء حدث لك اليوم؟','Quelle est la plus belle chose de ta journée ?','What was the best thing about your day?'],
  rbQ_thorn:['ما الشيء الذي كان صعبًا اليوم؟','Qu’est-ce qui a été difficile aujourd’hui ?','What was hard today?'],
  rbQ_bud:['ما الشيء الذي تنتظره أو تتمنى أن يحدث؟','Qu’est-ce que tu attends, ou que tu espères ?','What are you looking forward to, or hoping for?'],
  rbHelp_rose:['شيء صغير يكفي: أكلة، ضحكة، رسالة.','Une petite chose suffit : un plat, un rire, un message.','Something small is enough: a meal, a laugh, a message.'],
  rbHelp_thorn:['من يسمع يقول فقط: «شكرًا لأنك قلتها».','Celui qui écoute dit seulement : « Merci de l’avoir dit ».','The listener only says: “Thank you for telling me.”'],
  rbHelp_bud:['غدًا، هذا الأسبوع، أو يومًا ما.','Demain, cette semaine, ou un jour.','Tomorrow, this week, or some day.'],
  rbTap:['بعد أن يتكلم كل واحد، يلمس صورته.','Quand chacun a parlé, il touche son visage.','After each of you has spoken, tap your face.'],
  rbGrow:['النبتة تكبر!','La plante grandit !','The plant is growing!'],
  rbSee:['انظر إلى النبتة','Voir la plante','See the plant'],
  rbEnd:['نبتتكما فيها وردة وشوكة وبرعم، مثل كل يوم. ما الشيء الذي سمعته اليوم وأحببت أن تعرفه؟','Votre plante a une rose, une épine et un bourgeon, comme chaque journée. Qu’as-tu entendu ce soir que tu es content de savoir ?','Your plant has a rose, a thorn and a bud, like every day. What did you hear tonight that you are glad to know?'],
  rbNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- draw it, guess it (I48): one draws a secret word with glowing lines, the other guesses from four; then swap ---------------- */
GAMES.push(
 {id:'drawit',cat:'act',c:'g4',ic:'sparkle',who:'together',mins:6,t:{ar:'ارسم وخمّن',fr:'Dessine, devine',en:'Draw it, guess it'},d:{ar:'واحد يرسم كلمة سرية بخطوط مضيئة، والآخر يخمّن من أربع كلمات. ثم نتبادل.',fr:'L’un dessine un mot secret avec des traits lumineux, l’autre devine parmi quatre mots. Puis on échange.',en:'One draws a secret word with glowing lines, the other guesses from four words. Then swap.'}}
);
CHAPTERS[CHAPTERS.length - 1].games.push('drawit'); PATH.push('drawit');
const DR_WORDS=[
 {ar:'فرحان',fr:'Content',en:'Happy'},{ar:'متعب',fr:'Fatigué',en:'Tired'},{ar:'متفاجئ',fr:'Surpris',en:'Surprised'},{ar:'فخور',fr:'Fier',en:'Proud'},
 {ar:'خائف',fr:'Effrayé',en:'Scared'},{ar:'عشاء العائلة',fr:'Le dîner en famille',en:'Family dinner'},{ar:'نزهة',fr:'Un pique-nique',en:'A picnic'},
 {ar:'المطر',fr:'La pluie',en:'Rain'},{ar:'عيد ميلاد',fr:'Un anniversaire',en:'A birthday'},{ar:'البحر',fr:'La mer',en:'The sea'},
 {ar:'عناق',fr:'Un câlin',en:'A hug'},{ar:'كتاب',fr:'Un livre',en:'A book'},{ar:'النوم',fr:'Dormir',en:'Sleeping'},
 {ar:'كرة القدم',fr:'Le foot',en:'Football'},{ar:'قطة',fr:'Un chat',en:'A cat'},{ar:'الشمس',fr:'Le soleil',en:'The sun'},
 {ar:'الهاتف',fr:'Le téléphone',en:'The phone'},{ar:'رحلة بالسيارة',fr:'Un trajet en voiture',en:'A car trip'},
 {ar:'الجبل',fr:'La montagne',en:'The mountain'},{ar:'كعكة',fr:'Un gâteau',en:'A cake'}
];
Object.assign(T,{
  drHow:['واحد يرسم كلمة سرية بإصبعه في دقيقة، بلا حروف. الآخر يخمّن من أربع كلمات. ثم يحكي الرسام متى عاشها آخر مرة. أربع جولات بالتناوب.','L’un dessine un mot secret du doigt en une minute, sans lettres. L’autre devine parmi quatre mots. Puis le dessinateur raconte la dernière fois qu’il l’a vécu. Quatre manches, chacun son tour.','One draws a secret word with a finger in one minute, with no letters. The other guesses from four words. Then the artist tells when they last lived it. Four rounds, taking turns.'],
  drGo:['لنلعب','On joue','Let’s play'],
  drOnly:['{0} فقط يرى الكلمة. {1}، لا تنظر!','Seul·e {0} regarde le mot. {1}, ne regarde pas !','Only {0} looks at the word. {1}, don’t peek!'],
  drPeek:['المس لترى الكلمة السرية','Touche pour voir le mot secret','Tap to see the secret word'],
  drYour:['ارسم:','Dessine :','Draw:'],
  drStart:['ابدأ الرسم','Commencer le dessin','Start drawing'],
  drArea:['لوحة الرسم','La zone de dessin','The drawing area'],
  drDraw:['{0} يرسم','{0} dessine','{0} is drawing'],
  drRule:['بلا حروف ولا أرقام. يمكن للآخر أن يخمّن بصوت عالٍ.','Pas de lettres ni de chiffres. L’autre peut deviner à voix haute.','No letters or numbers. The other can guess out loud.'],
  drReady:['جاهز للتخمين','Prêt à deviner','Ready to guess'],
  drWhich:['{0}، ماذا رُسم هنا؟','{0}, qu’est-ce qui est dessiné ?','{0}, what is this drawing?'],
  drYes:['صحيح! أحسنتما.','Bravo, c’est ça !','Yes, that’s it!'],
  drNo:['كانت الكلمة: {0}. رسم جميل رغم ذلك!','C’était : {0}. Joli dessin quand même !','It was: {0}. Lovely drawing anyway!'],
  drTalk:['{0}، متى عشت هذا أو شعرت به آخر مرة؟','{0}, quand as-tu vécu ou ressenti ça la dernière fois ?','{0}, when did you last live or feel this?'],
  drNext:['الجولة التالية','Manche suivante','Next round'], drEndBtn:['النهاية','La fin','The end'],
  drEnd:['خمّنتما {0} من {1}. أي رسم أضحككما أكثر؟','Vous avez deviné {0} sur {1}. Quel dessin vous a fait le plus rire ?','You guessed {0} of {1}. Which drawing made you laugh the most?'],
  drNote:['لا يُحفظ شيء، ولا الرسومات.','Rien n’est gardé, pas même les dessins.','Nothing is saved, not even the drawings.']
});
/* ---------------- mirror me (I50): one leads a glowing dot on the top half, the other mirrors it on the bottom half ---------------- */
GAMES.push(
 {id:'mirror',cat:'act',c:'g1',ic:'sparkle',who:'together',mins:3,t:{ar:'قلّدني كالمرآة',fr:'Mon miroir',en:'Mirror me'},d:{ar:'واحد يحرّك نقطة مضيئة في الأعلى، والآخر يقلّدها كالمرآة في الأسفل. كلما اقتربتما، أضاء النور أكثر.',fr:'L’un guide un point lumineux en haut, l’autre l’imite comme un miroir en bas. Plus vous êtes proches, plus la lumière brille.',en:'One leads a glowing dot at the top, the other copies it like a mirror at the bottom. The closer you are, the brighter the light.'}}
);
CHAPTERS.find(c => c.sky === 'spark').games.push('mirror'); PATH.splice(PATH.indexOf('yesand') + 1, 0, 'mirror');
Object.assign(T,{
  mrHow:['الهاتف بينكما. القائد يحرّك إصبعه ببطء في الأعلى، والآخر يقلّده في الأسفل كالمرآة. كلما تحركتما معًا أضاء النور. 20 ثانية، ثم تتبادلان.','Le téléphone entre vous. Le guide bouge lentement son doigt en haut, l’autre l’imite en bas comme un miroir. Plus vous bougez ensemble, plus la lumière brille. 20 secondes, puis on échange.','The phone between you. The leader moves a finger slowly on the top half; the other copies it on the bottom like a mirror. The more you move together, the brighter the light. 20 seconds, then swap.'],
  mrGo:['لنلعب','On joue','Let’s play'],
  mrLead:['يقود','guide','leads'], mrFollow:['يقلّد','imite','mirrors'],
  mrReady:['{0} في الأعلى، و{1} في الأسفل. ضعا إصبعيكما، ثم ابدأا.','{0} en haut, {1} en bas. Posez vos doigts, puis commencez.','{0} on top, {1} at the bottom. Put your fingers down, then start.'],
  mrStart:['ابدأ','C’est parti','Start'],
  mrArea:['لوحة المرآة: النصف العلوي للقائد، والسفلي لمن يقلّد','Le miroir : la moitié du haut pour le guide, celle du bas pour l’autre','The mirror: the top half for the leader, the bottom half for the follower'],
  mrTip:['ببطء… الحركة البطيئة أسهل للمتابعة.','Doucement… un geste lent est plus facile à suivre.','Slowly… slow moves are easier to follow.'],
  mrGreat:['كنتما كالمرآة تقريبًا!','Presque un vrai miroir !','Almost a real mirror!'],
  mrGood:['جميل! كنتما معًا في أوقات كثيرة.','Bien ! Vous étiez souvent ensemble.','Nice! You were together a lot of the time.'],
  mrTry:['ليس سهلًا! القائد يمكنه أن يبطئ أكثر.','Pas facile ! Le guide peut aller encore plus lentement.','Not easy! The leader can go even slower.'],
  mrSwap:['تبادلا الأدوار','On échange','Swap roles'],
  mrLedBy:['قاد {0}','Guidé par {0}','Led by {0}'],
  mrEnd:['أن نتبع بعضنا يحتاج انتباهًا وصبرًا، في اللعب وفي الحديث. ماذا كان أصعب: أن تقود أم أن تتبع؟','Se suivre demande attention et patience, au jeu comme dans la discussion. Le plus dur : guider ou suivre ?','Following each other takes attention and patience, in play and in talking. What was harder: leading or following?'],
  mrNote:['لا يُحفظ شيء.','Rien n’est gardé.','Nothing is saved.']
});
/* ---------------- pick a game for us (I51) ---------------- */
Object.assign(T,{
  pkT:['اختر لنا لعبة','Choisis-nous un jeu','Pick a game for us'],
  pkS:['قولا ما تحتاجانه الآن، والتطبيق يختار.','Dites ce qu’il vous faut maintenant, l’appli choisit.','Say what you need right now, and the app picks.'],
  pkCalm:['نهدأ','Se calmer','Calm down'], pkTalk:['نتكلم','Parler','Talk'], pkFun:['نضحك ونلعب','Rire et jouer','Have fun'],
  pkAny:['أي مدة','Peu importe','Any length'], pkShort:['5 دقائق أو أقل','5 min ou moins','5 min or less'],
  pkGo:['اختر لنا','Choisis pour nous','Pick for us'], pkPlay:['لنلعب','On joue','Play'], pkOther:['لعبة أخرى','Un autre','Another one']
});
/* ---------------- keep this journal safe (I52) and a gentle check when importing (I56) ---------------- */
Object.assign(T,{
  safeOn:['هذا الهاتف يحتفظ بالدفتر حتى لو امتلأت الذاكرة.','Ce téléphone garde le journal même si la mémoire est pleine.','This phone keeps the journal even when space runs low.'],
  safeOff:['قد يمسح الهاتف الدفتر إذا امتلأت الذاكرة.','Le téléphone peut effacer le journal si la mémoire est pleine.','The phone may clear the journal if space runs low.'],
  safeAsk:['اطلب من الهاتف أن يحتفظ بها','Demander au téléphone de le garder','Ask the phone to keep it'],
  safeNo:['الهاتف لم يقبل الآن. ملف النسخة يحفظ أيامكم.','Le téléphone a refusé pour l’instant. Un fichier de sauvegarde garde vos jours.','The phone said no for now. A backup file keeps your days safe.'],
  bkLast:['آخر نسخة: {0}.','Dernière sauvegarde : {0}.','Last backup: {0}.'],
  bkNever:['لا توجد نسخة بعد.','Pas encore de sauvegarde.','No backup yet.'],
  bkWhy:['ملف النسخة يحفظ أيامكم إذا تغيّر الهاتف.','Un fichier garde vos jours si vous changez de téléphone.','A file keeps your days if you change phones.'],
  bkOld:['مرّ وقت. ملف النسخة يحفظ أيامكم إذا تغيّر الهاتف.','Cela fait un moment. Un fichier garde vos jours si vous changez de téléphone.','It has been a while. A file keeps your days if you change phones.'],
  bkVoice:['الملاحظات الصوتية لا تدخل في ملف النسخة. تبقى على هذا الهاتف فقط.','Les notes vocales ne sont pas dans le fichier. Elles restent sur ce téléphone.','Voice notes are not in the file. They stay on this phone only.'],
  draftBack:['وجدنا ما كتبته ولم تحفظه بعد.','Voici le texte que vous n’aviez pas encore enregistré.','Here is the text you had not saved yet.'],
  impBad:['هذا الملف ليس نسخة من مساحة أمان، أو أنه تالف. لم يتغيّر شيء.','Ce fichier n’est pas une sauvegarde de Masahat Aman, ou il est abîmé. Rien n’a changé.','This file is not a Masahat Aman backup, or it is damaged. Nothing was changed.'],
  impHolds:['الأيام المسجّلة في هذا الملف: {0}.','Jours notés dans ce fichier : {0}.','Logged days in this file: {0}.'],
  impRange:['من {0} إلى {1}.','Du {0} au {1}.','From {0} to {1}.'],
  impOne:['يوم {0}.','Le {0}.','On {0}.'],
  impMade:['صُنع يوم {0}.','Créé le {0}.','Made on {0}.'],
  impWarn:['سيحلّ محلّ الدفتر الحالي (الأيام المسجّلة: {0}). دفتر الابن الخاص يبقى كما هو، وتبقى أيضًا الألعاب المنتهية والرسائل وكلمات الشكر ونقاط القوة وقائمتكم.','Il remplacera le journal actuel (jours notés : {0}). Le carnet privé de l’ado reste tel quel ; les jeux finis, les lettres, les mercis, les forces et votre liste sont gardés aussi.','It will replace the journal on this phone (logged days: {0}). The teen’s private notebook stays as it is; finished games, letters, thank-yous, strengths and your list are kept too.'],
  impGo:['استبدل','Remplacer','Replace']
});
/* ---------------- two hands, one light (I53): a co-op maze; one moves left and right, the other up and down ---------------- */
GAMES.push(
 {id:'duo',cat:'act',c:'g3',ic:'puzzle',who:'together',mins:5,t:{ar:'يدان ونور واحد',fr:'Deux mains, une lumière',en:'Two hands, one light'},d:{ar:'واحد يحرّك النور يمينًا ويسارًا، والآخر فوق وتحت. تكلّما لتوصلا النور إلى البيت.',fr:'L’un déplace la lumière à gauche et à droite, l’autre en haut et en bas. Parlez-vous pour la ramener à la maison.',en:'One moves the light left and right, the other up and down. Talk to each other to bring it home.'}}
);
CHAPTERS.find(c => c.sky === 'spark').games.push('duo'); PATH.splice(PATH.indexOf('mirror') + 1, 0, 'duo');
Object.assign(T,{
  duHow:['الهاتف بينكما. واحد له زرّا اليمين واليسار، والآخر زرّا الأعلى والأسفل. قولا ما تريان واتفقا على الطريق. ثلاث متاهات، وتتبادلان الأزرار بعد كل واحدة.','Le téléphone entre vous. L’un a gauche et droite, l’autre haut et bas. Dites ce que vous voyez et choisissez le chemin ensemble. Trois labyrinthes, on échange les boutons après chacun.','The phone between you. One has left and right, the other up and down. Say what you see and choose the way together. Three mazes; swap buttons after each one.'],
  duGo:['لنبدأ','On commence','Let’s start'],
  duLevel:['متاهة {0} من {1}','Labyrinthe {0} sur {1}','Maze {0} of {1}'],
  duSideH:['يمين ويسار','gauche et droite','left and right'], duSideV:['فوق وتحت','haut et bas','up and down'],
  duL:['يسار','Gauche','Left'], duR:['يمين','Droite','Right'], duU:['أعلى','Haut','Up'], duD:['أسفل','Bas','Down'],
  duArea:['المتاهة: النور في البداية والبيت في الزاوية الأخرى','Le labyrinthe : la lumière au départ, la maison dans l’autre coin','The maze: the light at the start, the home in the other corner'],
  duTip:['تكلّما قبل كل خطوة: «أنا أذهب يمينًا، ثم دورك».','Parlez avant chaque pas : « Je vais à droite, puis c’est à toi. »','Talk before each step: “I go right, then it’s your turn.”'],
  duWall:['جدار! جرّبا طريقًا آخر.','Un mur ! Essayez un autre chemin.','A wall! Try another way.'],
  duHome:['وصل النور إلى البيت!','La lumière est rentrée à la maison !','The light is home!'],
  duQ0:['من كان يقود أكثر في هذه المتاهة؟ وكيف كان ذلك؟','Qui a le plus guidé dans ce labyrinthe ? Comment c’était ?','Who led more in this maze? How did that feel?'],
  duQ1:['ما الكلمة أو الجملة التي ساعدتكما أكثر؟','Quel mot ou quelle phrase vous a le plus aidés ?','Which word or sentence helped you most?'],
  duQ2:['هل انتظر أحدكما الآخر؟ كيف شعر وهو ينتظر؟','L’un de vous a-t-il attendu l’autre ? Qu’a-t-il ressenti ?','Did one of you wait for the other? How did waiting feel?'],
  duNext:['تبادلا الأزرار','On échange les boutons','Swap buttons'],
  duEnd:['في البيت أيضًا، لا أحد يملك كل الأزرار. نصل حين نتكلم وننتظر بعضنا. ما الشيء الذي يمكن أن نقرّره معًا هذا الأسبوع بالطريقة نفسها؟','À la maison non plus, personne n’a tous les boutons. On arrive quand on se parle et qu’on s’attend. Qu’est-ce qu’on pourrait décider ensemble cette semaine de la même façon ?','At home too, nobody has all the buttons. We get there when we talk and wait for each other. What could we decide together this week in the same way?']
});
/* ---------------- choose the path together (I54): two short stories with three forks each; own stories ---------------- */
GAMES.push(
 {id:'fork',cat:'talk',c:'g4',ic:'book',who:'together',mins:8,t:{ar:'نختار الطريق معًا',fr:'On choisit le chemin',en:'Choose the path together'},d:{ar:'قصة قصيرة فيها ثلاثة مفترقات. في كل مفترق تختاران معًا ماذا يحدث، وإذا اختلفتما تتكلمان أولًا.',fr:'Une courte histoire avec trois carrefours. À chaque fois, vous choisissez ensemble la suite ; si vous n’êtes pas d’accord, vous en parlez d’abord.',en:'A short story with three forks. At each one you choose together what happens next; if you disagree, you talk first.'}}
);
CHAPTERS.find(c => c.sky === 'aurora').games.push('fork'); PATH.splice(PATH.indexOf('sides') + 1, 0, 'fork');
const FK_STORIES = [
 {t:{ar:'الورقة في الحقيبة',fr:'La feuille dans le sac',en:'The paper in the bag'}, s:{ar:'ليلى حصلت على نقطة ضعيفة في الرياضيات.',fr:'Lina a eu une mauvaise note en maths.',en:'Lina got a low mark in maths.'},
  intro:{ar:'ليلى عمرها أربع عشرة سنة. اليوم أخذت ورقة امتحان الرياضيات، والنقطة ضعيفة. في الطريق إلى البيت، قلبها ثقيل.',fr:'Lina a quatorze ans. Aujourd’hui, elle a reçu sa copie de maths, et la note est basse. Sur le chemin de la maison, elle a le cœur lourd.',en:'Lina is fourteen. Today she got her maths test back, and the mark is low. On the way home, her heart feels heavy.'},
  forks:[
   {s:{ar:'ماذا تفعل ليلى بالورقة؟',fr:'Que fait Lina de la copie ?',en:'What does Lina do with the paper?'},
    a:[{ar:'تخبّئها في الحقيبة ولا تقول شيئًا.',fr:'Elle la cache dans son sac et ne dit rien.',en:'She hides it in her bag and says nothing.'},{ar:'بقيت الورقة في الحقيبة. أكلت ليلى بسرعة ودخلت غرفتها، والقلق يكبر.',fr:'La copie reste dans le sac. Lina mange vite et file dans sa chambre. L’inquiétude grandit.',en:'The paper stays in the bag. Lina eats fast and goes to her room. The worry grows.'}],
    b:[{ar:'تخبر أمها على العشاء، رغم الخوف.',fr:'Elle le dit à sa mère au dîner, malgré la peur.',en:'She tells her mother at dinner, even though she is scared.'},{ar:'صوتها يرتجف قليلًا. وضعت أمها الملعقة وأصغت إليها.',fr:'Sa voix tremble un peu. Sa mère pose sa fourchette et l’écoute.',en:'Her voice shakes a little. Her mother puts down her fork and listens.'}]},
   {s:{ar:'في المساء عرفت الأم بالنقطة. ماذا تقول؟',fr:'Le soir, la mère connaît la note. Que dit-elle ?',en:'In the evening, her mother knows about the mark. What does she say?'},
    a:[{ar:'ترفع صوتها: «لماذا لم تراجعي؟»',fr:'Elle hausse le ton : « Pourquoi tu n’as pas révisé ? »',en:'She raises her voice: “Why didn’t you study?”'},{ar:'انغلقت ليلى: «أنتِ لا تفهمين شيئًا!» وأغلقت الباب بقوة.',fr:'Lina se ferme : « Tu ne comprends rien ! » La porte claque.',en:'Lina shuts down: “You don’t understand anything!” The door slams.'}],
    b:[{ar:'تتنفس وتجلس قربها: «هذا صعب. ماذا حدث؟»',fr:'Elle respire et s’assoit près d’elle : « C’est dur. Qu’est-ce qui s’est passé ? »',en:'She breathes and sits next to her: “That’s hard. What happened?”'},{ar:'سكتت ليلى قليلًا، ثم قالت: «لم أفهم الدرس، واستحييت أن أسأل.»',fr:'Lina se tait un moment, puis dit : « Je n’ai pas compris la leçon, et j’avais honte de demander. »',en:'Lina is quiet for a moment, then says: “I didn’t understand the lesson, and I was too shy to ask.”'}]},
   {s:{ar:'في اليوم التالي، ماذا يقرّران؟',fr:'Le lendemain, que décident-elles ?',en:'The next day, what do they decide?'},
    a:[{ar:'ليلى ستجتهد أكثر، وحدها.',fr:'Lina va travailler plus, toute seule.',en:'Lina will work harder, on her own.'},{ar:'حاولت ليلى وحدها. بعض الأيام نجحت، وبعضها لا.',fr:'Lina essaie seule. Certains jours ça marche, d’autres non.',en:'Lina tries alone. Some days it works, some days it doesn’t.'}],
    b:[{ar:'خطة صغيرة معًا: سؤال واحد للأستاذ، وعشرون دقيقة معًا يوم الثلاثاء.',fr:'Un petit plan ensemble : une question au professeur, et vingt minutes ensemble le mardi.',en:'A small plan together: one question for the teacher, and twenty minutes together on Tuesday.'},{ar:'يوم الثلاثاء جلستا معًا. لم يكن كل شيء سهلًا، لكن ليلى لم تعد وحدها.',fr:'Le mardi, elles s’assoient ensemble. Tout n’est pas facile, mais Lina n’est plus seule.',en:'On Tuesday they sit together. Not everything is easy, but Lina is not alone any more.'}]}],
  q:{ar:'إذا جاءت نقطة ضعيفة في بيتنا، ما الذي يجعل قولها أسهل؟',fr:'Si une mauvaise note arrive chez nous, qu’est-ce qui rendrait plus facile d’en parler ?',en:'If a low mark comes to our home, what would make it easier to talk about it?'}},
 {t:{ar:'سهرة يوم السبت',fr:'La soirée de samedi',en:'Saturday night'}, s:{ar:'آدم يريد الذهاب إلى حفلة عند صديق.',fr:'Adam veut aller à une fête chez un ami.',en:'Adam wants to go to a party at a friend’s house.'},
  intro:{ar:'آدم عمره خمس عشرة سنة. صديقه يقيم حفلة صغيرة مساء السبت، وكل أصدقائه سيذهبون. آدم يريد الذهاب كثيرًا.',fr:'Adam a quinze ans. Son ami organise une petite fête samedi soir, et tous ses amis y vont. Adam a très envie d’y aller.',en:'Adam is fifteen. His friend is having a small party on Saturday night, and all his friends are going. Adam really wants to go.'},
  forks:[
   {s:{ar:'كيف يطلب آدم الإذن؟',fr:'Comment Adam demande-t-il la permission ?',en:'How does Adam ask?'},
    a:[{ar:'في آخر لحظة، وهو خارج من الباب.',fr:'Au dernier moment, en passant la porte.',en:'At the last minute, on his way out the door.'},{ar:'تفاجأ أبوه: «الآن؟ لا!» وشعر آدم بالغضب.',fr:'Son père est surpris : « Maintenant ? Non ! » Adam se sent en colère.',en:'His father is surprised: “Now? No!” Adam feels angry.'}],
    b:[{ar:'يوم الأربعاء، ويقول أين ومع من ومتى يرجع.',fr:'Le mercredi, en disant où, avec qui et à quelle heure il rentre.',en:'On Wednesday, saying where, with whom and when he will be back.'},{ar:'كان عند أبيه وقت ليفكّر ويسأل.',fr:'Son père a le temps de réfléchir et de poser ses questions.',en:'His father has time to think and ask questions.'}]},
   {s:{ar:'الأب قلق. ماذا يقول؟',fr:'Le père est inquiet. Que dit-il ?',en:'His father is worried. What does he say?'},
    a:[{ar:'«لا، وانتهى الكلام.»',fr:'« Non, et c’est tout. »',en:'“No, and that’s final.”'},{ar:'سكت آدم، لكنه بدأ يفكّر أن يذهب دون أن يقول.',fr:'Adam se tait, mais il pense à y aller sans rien dire.',en:'Adam goes quiet, but he starts thinking of going without telling.'}],
    b:[{ar:'«أنا قلق. ساعدني أطمئن: من سيكون هناك، وكيف ترجع؟»',fr:'« Je suis inquiet. Aide-moi à être rassuré : qui sera là, et comment tu rentres ? »',en:'“I’m worried. Help me feel calm: who will be there, and how will you get home?”'},{ar:'شرح آدم. بعض الأجوبة طمأنت أباه، وبعضها لا.',fr:'Adam explique. Certaines réponses rassurent son père, d’autres non.',en:'Adam explains. Some answers calm his father, some don’t.'}]},
   {s:{ar:'يجب أن يقرّرا. كيف؟',fr:'Il faut décider. Comment ?',en:'They have to decide. How?'},
    a:[{ar:'واحد منهما يقرّر وحده.',fr:'L’un des deux décide seul.',en:'One of them decides alone.'},{ar:'أُخذ القرار، لكن واحدًا منهما شعر أن أحدًا لم يسمعه.',fr:'La décision est prise, mais l’un des deux ne se sent pas écouté.',en:'The decision is made, but one of them feels unheard.'}],
    b:[{ar:'يبحثان عن حل في الوسط: يذهب، ويرسل رسالة في التاسعة، ويرجع في العاشرة.',fr:'Ils cherchent un juste milieu : il y va, envoie un message à 21 h et rentre à 22 h.',en:'They look for a middle way: he goes, sends a message at nine and is home at ten.'},{ar:'لم يأخذ أحد كل ما أراد، لكن الاثنين سُمعا.',fr:'Personne n’a eu tout ce qu’il voulait, mais tous les deux ont été écoutés.',en:'Nobody got everything they wanted, but both were heard.'}]}],
  q:{ar:'في بيتنا، ما الذي يساعد حين نريد أشياء مختلفة؟',fr:'Chez nous, qu’est-ce qui aide quand on ne veut pas la même chose ?',en:'In our home, what helps when we want different things?'}}
];
Object.assign(T,{
  fkHow:['اقرآ القصة معًا. في كل مفترق يختار كل واحد بوجهه. إذا اتفقتما تمضي القصة، وإذا اختلفتما يقول كل واحد لماذا، ثم تختاران معًا.','Lisez l’histoire ensemble. À chaque carrefour, chacun choisit avec son visage. Si vous êtes d’accord, l’histoire continue ; sinon, chacun dit pourquoi, puis vous choisissez ensemble.','Read the story together. At each fork, each of you picks with your face. If you agree, the story goes on; if not, each says why, then you choose together.'],
  fkStep:['المفترق {0} من {1}','Carrefour {0} sur {1}','Fork {0} of {1}'],
  fkBoth:['كل واحد يضغط على وجهه تحت اختياره.','Chacun touche son visage sous son choix.','Each of you taps your face under your choice.'],
  fkWait:['الآن دور {0}.','À {0} de choisir.','Now it’s {0}’s turn.'],
  fkMine:['اختيار {0}','Choix de {0}','{0}’s choice'],
  fkSame:['اتفقتما!','Vous êtes d’accord !','You agree!'],
  fkDiffer:['اختلفتما. يقول كل واحد لماذا في جملة واحدة، ثم اضغطا معًا على الاختيار الذي تتفقان عليه.','Vous n’êtes pas d’accord. Chacun dit pourquoi en une phrase, puis touchez ensemble le choix que vous retenez.','You chose differently. Each says why in one sentence, then tap together the choice you agree on.'],
  fkTogether:['نختاره معًا','On le choisit ensemble','We choose this together'],
  fkAgreed:['اخترتما معًا.','Vous avez choisi ensemble.','You chose together.'],
  fkEnd2:['في كل مرة اختارا الكلام، صارت القصة أخف. هذا ما تفعله الأبواب المفتوحة.','Chaque fois qu’ils ont choisi de parler, l’histoire est devenue plus légère. C’est ce que font les portes ouvertes.','Each time they chose to talk, the story got lighter. That is what open doors do.'],
  fkEnd1:['انفتحت أبواب، وبقي باب مغلقًا. هذا طبيعي: كل عائلة تتعلم خطوة خطوة.','Des portes se sont ouvertes, une est restée fermée. C’est normal : chaque famille apprend pas à pas.','Some doors opened, one stayed closed. That is normal: every family learns step by step.'],
  fkEnd0:['كانت القصة ثقيلة أحيانًا. وفي الحياة أيضًا هناك دائمًا فرصة أخرى: أي اختيار تحبان أن تغيّراه؟','L’histoire a parfois été lourde. Dans la vraie vie aussi, il y a toujours une autre chance : quel choix aimeriez-vous changer ?','The story was heavy at times. In real life too there is always another chance: which choice would you like to change?'],
  fkTalk:['سؤال لكما','Une question pour vous','A question for you'],
  fkOther:['العبا مرة أخرى لتجرّبا طريقًا آخر أو القصة الثانية.','Rejouez pour essayer un autre chemin ou l’autre histoire.','Play again to try another path or the other story.']
});
/* ---------------- days of the week in the insights (I55) ---------------- */
Object.assign(T,{
  wkT:['أيام الأسبوع','Les jours de la semaine','Days of the week'],
  wkS:['لون كل يوم هو المزاج الأكثر فيه، والامتلاء هو نصيب الأيام الطيبة.','La couleur de chaque jour est l’humeur la plus fréquente ; le remplissage montre la part de bons jours.','Each day’s colour is its most common mood; the fill shows the share of good days.'],
  wkFew:['أيام قليلة بعد','Encore peu de jours','Not enough days yet'],
  wkBest:['يوم {0} غالبًا أسهل. ما الذي يحدث فيه ويساعد؟','Le {0} est souvent plus facile. Qu’est-ce qui aide ce jour-là ?','{0} is often easier. What happens that day that helps?'],
  wkHard:['يوم {0} غالبًا أصعب. خطّطوا فيه لشيء لطيف وخفيف.','Le {0} est souvent plus dur. Prévoyez quelque chose de doux et léger ce jour-là.','{0} is often harder. Plan something gentle and light for that day.']
});
/* ---------------- on this day (I57) ---------------- */
Object.assign(T,{
  otdW:['قبل أسبوع، في مثل هذا اليوم','Il y a une semaine, ce jour-là','One week ago today'],
  otd1:['قبل شهر، في مثل هذا اليوم','Il y a un mois, ce jour-là','One month ago today'],
  otd3:['قبل ثلاثة أشهر، في مثل هذا اليوم','Il y a trois mois, ce jour-là','Three months ago today'],
  otd6:['قبل ستة أشهر، في مثل هذا اليوم','Il y a six mois, ce jour-là','Six months ago today'],
  otd12:['قبل سنة، في مثل هذا اليوم','Il y a un an, ce jour-là','One year ago today'],
  otdAsk:['هل تتذكران هذه اللحظة معًا؟','Vous vous souvenez de ce moment ensemble ?','Do you remember this moment together?']
});
/* ---------------- five small steps (I59): a feeling card and five short steps; own words ---------------- */
const SP_SCENES = [
 {ar:'عندما رجعت نتيجة الامتحان.',fr:'Quand la note du contrôle est arrivée.',en:'When the test result came back.'},
 {ar:'عندما لم يردّ صديق على رسالتي.',fr:'Quand un ami n’a pas répondu à mon message.',en:'When a friend did not answer my message.'},
 {ar:'عندما تكلّم أحد عني أمام الآخرين.',fr:'Quand quelqu’un a parlé de moi devant les autres.',en:'When someone talked about me in front of others.'},
 {ar:'عندما تغيّرت خطة نهاية الأسبوع.',fr:'Quand le plan du week-end a changé.',en:'When the weekend plan changed.'},
 {ar:'عندما طُلب مني شيء في آخر لحظة.',fr:'Quand on m’a demandé quelque chose à la dernière minute.',en:'When I was asked to do something at the last minute.'},
 {ar:'عندما نجح شيء تعبت عليه.',fr:'Quand une chose sur laquelle j’ai travaillé a réussi.',en:'When something I worked hard on went well.'},
 {ar:'عندما جلسنا معًا على العشاء.',fr:'Quand on a dîné ensemble.',en:'When we sat together at dinner.'},
 {ar:'عندما قال لي أحد كلمة طيبة.',fr:'Quand quelqu’un m’a dit un mot gentil.',en:'When someone said a kind word to me.'},
 {ar:'عندما كان البيت صاخبًا جدًا.',fr:'Quand la maison était très bruyante.',en:'When the house was very noisy.'},
 {ar:'عندما انتظرت طويلًا ولم يأتِ أحد.',fr:'Quand j’ai attendu longtemps et que personne n’est venu.',en:'When I waited a long time and nobody came.'}
];
const SP_STEPS = [
 {ar:'أخرج أتمشى عشر دقائق',fr:'Sortir marcher dix minutes',en:'Go for a ten-minute walk'},{ar:'أكتب ما حدث في سطرين',fr:'Écrire ce qui s’est passé en deux lignes',en:'Write what happened in two lines'},
 {ar:'أطلب مساعدة صغيرة',fr:'Demander un petit coup de main',en:'Ask for a little help'},{ar:'أتكلم مع الشخص بهدوء',fr:'En parler calmement à la personne',en:'Talk calmly with the person'},
 {ar:'أتنفس ببطء دقيقة',fr:'Respirer lentement une minute',en:'Breathe slowly for a minute'},{ar:'أشرب ماء وأرتاح قليلًا',fr:'Boire de l’eau et me reposer un peu',en:'Drink some water and rest a little'},
 {ar:'أقول لكم كيف أنا',fr:'Vous dire comment je vais',en:'Tell you how I am'},{ar:'أفعل شيئًا أحبه',fr:'Faire une chose que j’aime',en:'Do something I like'}
];
GAMES.push(
 {id:'steps',cat:'feel',c:'g5',ic:'sparkle',who:'together',mins:6,t:{ar:'خمس خطوات صغيرة',fr:'Cinq petits pas',en:'Five small steps'},d:{ar:'اسحبا بطاقة شعور، ثم امشيا معًا خمس خطوات: ماذا حدث، الجسم، الاسم، ما احتجته، وخطوة صغيرة.',fr:'Tirez une carte émotion, puis faites cinq pas ensemble : ce qui s’est passé, le corps, le nom, le besoin, un petit pas.',en:'Draw a feeling card, then walk five steps together: what happened, the body, the name, the need, one small step.'}}
);
CHAPTERS.find(c => c.sky === 'prism').games.push('steps'); PATH.splice(PATH.indexOf('wheel') + 1, 0, 'steps');
Object.assign(T,{
  spHow:['اسحبا بطاقة فيها شعور وموقف. واحد يحكي عن مرة شعر فيها هكذا، والآخر يمشي معه خمس خطوات بالأسئلة. لا يُحفظ شيء.','Tirez une carte avec une émotion et une situation. L’un raconte une fois où il s’est senti ainsi, l’autre l’accompagne en cinq pas avec les questions. Rien n’est gardé.','Draw a card with a feeling and a moment. One tells about a time they felt like that, the other walks with them through five steps of questions. Nothing is saved.'],
  spDraw:['اسحب بطاقة','Tirer une carte','Draw a card'],
  spCard:['بطاقتكما','Votre carte','Your card'],
  spCardS:['هل تذكّركما بمرة حقيقية؟ إن لم تفعل، اسحبا أخرى.','Elle vous rappelle une vraie fois ? Sinon, tirez-en une autre.','Does it remind you of a real time? If not, draw another one.'],
  spOther:['بطاقة أخرى','Une autre','Another card'],
  spWalk:['نمشي الخطوات','On fait les pas','Walk the steps'],
  spOf:['الخطوة {0} من {1}','Pas {0} sur {1}','Step {0} of {1}'],
  spStep:['الخطوة {0} من {1}','Pas {0} sur {1}','Step {0} of {1}'],
  spS1:['ماذا','Quoi','What'],spS2:['الجسم','Corps','Body'],spS3:['الاسم','Nom','Name'],spS4:['الحاجة','Besoin','Need'],spS5:['خطوة','Un pas','Step'],
  spQ1:['ماذا حدث؟','Que s’est-il passé ?','What happened?'],
  spH1:['احكِ المرة باختصار، كأنك تصف فيلمًا قصيرًا.','Raconte la fois en bref, comme un petit film.','Tell the moment briefly, like a short film.'],
  spQ2:['ماذا شعر جسمك؟','Qu’a senti ton corps ?','What did your body feel?'],
  spH2:['مثلًا: وجه ساخن، بطن مشدود، كتفان ثقيلتان، قلب سريع، أو لا شيء.','Par exemple : visage chaud, ventre serré, épaules lourdes, cœur rapide, ou rien.','For example: a hot face, a tight tummy, heavy shoulders, a fast heart, or nothing.'],
  spQ3:['ما اسم الشعور؟','Quel est le nom de l’émotion ?','What is the name of the feeling?'],
  spH3:['هل اسم البطاقة صحيح؟ يمكنك اختيار اسم أدق.','Le nom de la carte est-il juste ? Tu peux en choisir un plus précis.','Is the card’s name right? You can choose a more exact one.'],
  spQ4:['ماذا كنت تحتاج في تلك اللحظة؟','De quoi avais-tu besoin à ce moment-là ?','What did you need in that moment?'],
  spH4:['مثلًا: أن يسمعني أحد، وقت، مساعدة، هدوء، أو أن أُفهم.','Par exemple : être écouté·e, du temps, de l’aide, du calme, être compris·e.','For example: someone to listen, time, help, quiet, or to be understood.'],
  spQ5:['ما الخطوة الصغيرة التي تساعد إذا تكرر ذلك؟','Quel petit pas aiderait si ça revenait ?','What small step would help if it happens again?'],
  spH5:['اختر واحدة أو قل خطوتك أنت.','Choisis-en un ou dis le tien.','Pick one or say your own.'],
  spTells:['{0} يحكي','{0} raconte','{0} tells'],
  spAsks:['{0} يسأل ويسمع','{0} demande et écoute','{0} asks and listens'],
  spHeard:['سمعتك، الخطوة التالية','Je t’ai entendu·e, pas suivant','I heard you, next step'],
  spLast:['وصلنا','On est arrivés','We made it'],
  spPicked:['الخطوة الصغيرة','Le petit pas','The small step'],
  spEnd:['{0}، ماذا تعلّمت عن الآخر في هذه الخطوات؟','{0}, qu’as-tu appris sur l’autre pendant ces pas ?','{0}, what did you learn about the other in these steps?'],
  spSwap:['في المرة القادمة يحكي {0}.','La prochaine fois, c’est {0} qui raconte.','Next time {0} tells.']
});
/* ---------------- glimmer hunt (I60): small good things to spot together today; own list ---------------- */
const GLIMMERS = [
 {ar:'شيء جميل في السماء',fr:'Une belle chose dans le ciel',en:'Something beautiful in the sky'},
 {ar:'شيء جعلنا نبتسم',fr:'Une chose qui nous a fait sourire',en:'Something that made us smile'},
 {ar:'لحظة هادئة',fr:'Un moment calme',en:'A calm moment'},
 {ar:'كلمة طيبة سمعناها',fr:'Un mot gentil entendu',en:'A kind word we heard'},
 {ar:'رائحة نحبها',fr:'Une odeur qu’on aime',en:'A smell we like'},
 {ar:'صوت جميل',fr:'Un joli son',en:'A nice sound'},
 {ar:'شيء أخضر ينمو',fr:'Quelque chose de vert qui pousse',en:'Something green that grows'},
 {ar:'مساعدة صغيرة من أحد',fr:'Un petit coup de main de quelqu’un',en:'A small help from someone'},
 {ar:'طعام لذيذ',fr:'Quelque chose de bon à manger',en:'Something tasty'},
 {ar:'ضحكة معًا',fr:'Un rire ensemble',en:'A laugh together'},
 {ar:'ضوء جميل',fr:'Une belle lumière',en:'A beautiful light'},
 {ar:'شيء صغير نجح',fr:'Une petite chose réussie',en:'A small thing that went well'},
 {ar:'حيوان رأيناه',fr:'Un animal qu’on a vu',en:'An animal we saw'}
];
Object.assign(T,{
  glT:['لحظات صغيرة نلتقطها','Petites lueurs à repérer','Glimmer hunt'],
  glS:['ثلاثة أشياء صغيرة طيبة لنلاحظها معًا اليوم. المسا كل واحد عندما تجدانه.','Trois petites bonnes choses à repérer ensemble aujourd’hui. Touchez-en une quand vous la trouvez.','Three small good things to spot together today. Tap one when you find it.'],
  glAll:['وجدتما الثلاثة! أيّها كانت الأجمل؟ احكيا عنها هذا المساء.','Vous avez trouvé les trois ! Laquelle était la plus belle ? Racontez-la ce soir.','You found all three! Which one was the best? Tell each other this evening.'],
  glNote:['تتجدد كل يوم. لا عدّ ولا ضغط.','Elles changent chaque jour. Pas de compteur, pas de pression.','New ones every day. No count, no pressure.']
});
/* ---------------- our family crest (I61): own words ---------------- */
const CR_WORDS = [
 {ar:'لطفاء',fr:'Gentils',en:'Kind'},{ar:'فضوليون',fr:'Curieux',en:'Curious'},{ar:'شجعان',fr:'Courageux',en:'Brave'},{ar:'نضحك',fr:'On rit',en:'We laugh'},
 {ar:'صبورون',fr:'Patients',en:'Patient'},{ar:'صادقون',fr:'Honnêtes',en:'Honest'},{ar:'معًا',fr:'Ensemble',en:'Together'},{ar:'نتعلم',fr:'On apprend',en:'We learn'},
 {ar:'نسامح',fr:'On pardonne',en:'We forgive'},{ar:'نساعد',fr:'On aide',en:'We help'}
];
Object.assign(T,{
  crT:['شعار عائلتنا','Notre blason de famille','Our family crest'],
  crS:['اختارا معًا شكلًا ولونين ورمزًا وثلاث كلمات تقول من نحن.','Choisissez ensemble une forme, deux couleurs, un symbole et trois mots qui disent qui vous êtes.','Choose together a shape, two colours, a symbol and three words that say who you are.'],
  crHas:['هذا نحن. يمكنكما تغييره متى كبرتما معًا.','C’est nous. Vous pouvez le changer quand vous grandissez ensemble.','This is us. You can change it as you grow together.'],
  crA:['شعار العائلة','Le blason de la famille','The family crest'],
  crMake:['نصنع شعارنا','Créer notre blason','Make our crest'],
  crEdit:['تغيير الشعار','Modifier le blason','Change the crest'],
  crShape:['الشكل','La forme','Shape'],
  crCol1:['اللون الأول','Première couleur','First colour'],
  crCol2:['اللون الثاني','Deuxième couleur','Second colour'],
  crSym:['الرمز','Le symbole','Symbol'],
  crWords:['ثلاث كلمات عنا','Trois mots sur nous','Three words about us'],
  crWordsS:['يختار كل واحد كلمة، والثالثة تختارانها معًا.','Chacun choisit un mot, et le troisième vous le choisissez ensemble.','Each picks one word, and you choose the third together.'],
  crW:['الكلمة {0}','Mot {0}','Word {0}'],
  crSave:['هذا شعارنا','C’est notre blason','This is our crest']
});

/* F4: the three groups of the profile */
Object.assign(T,{
  pg_week:['هذا الأسبوع','Cette semaine','This week'],
  pg_year:['سنتنا','Notre année','Our year'],
  pg_heart:['نقاط القوة والرسائل','Forces et lettres','Strengths and letters']
});

/* F5: no chapter with more than four games. Mirror me and Two hands, one light join chapter 15 (renamed Hand in hand, after the feelings bingo);
   Draw it, guess it moves from Game night to Play and talk. A chapter a family already finished stays finished: see chLeft in js/app.js (PLAY.chd). */
(() => {
  const ch = s => CHAPTERS.find(c => c.sky === s);
  const move = (id, to) => { CHAPTERS.forEach(c => { const i = c.games.indexOf(id); if (i > -1) c.games.splice(i, 1); }); ch(to).games.push(id); };
  move('mirror', 'week'); move('duo', 'week'); move('drawit', 'spark');
  Object.assign(ch('week'), {
    t: {ar:'يدًا بيد', fr:'Main dans la main', en:'Hand in hand'},
    s: {ar:'المصباح لا يضيء ليلة واحدة فقط. طوال الأسبوع نسمّي ما نشعر به، ونتعلّم أن نتحرك معًا: واحد يقود والآخر يتبع، ثم يدان تحملان نورًا واحدًا.',
        fr:'La lampe ne brille pas qu’un soir. Toute la semaine, on nomme ce qu’on ressent, et on apprend à bouger ensemble : l’un guide, l’autre suit, puis deux mains portent une seule lumière.',
        en:'The lamp does not shine for one night only. All week we name what we feel, and we learn to move together: one leads, the other follows, then two hands carry one light.'}
  });
  PATH.length = 0; PATH.push(...CHAPTERS.flatMap(c => c.games));
})();
/* ---------------- G1: answering good news (active-constructive responding, an idea from positive psychology research; own words).
   One situation for the situation of the day (good: true keeps it out of the "Hard moment?" list), and an eighth talk pack to practise it. ---------------- */
SITS.push({id:'goodnews',good:true,art:'hopeful',c:'g5',l:{ar:'خبر سعيد',fr:'Une bonne nouvelle',en:'Good news'},
  say:[{ar:'رائع! احكِ لي كل شيء. كيف حدث ذلك؟',fr:'Génial ! Raconte-moi tout. Comment ça s’est passé ?',en:'That’s great! Tell me everything. How did it happen?'},
       {ar:'أنا فرحان لك. ما أحلى لحظة فيها؟',fr:'Je suis si content·e pour toi. Quel a été le meilleur moment ?',en:'I’m so happy for you. What was the best moment?'},
       {ar:'كيف شعرت حين عرفت؟ ومن تحب أن تخبره أيضًا؟',fr:'Qu’as-tu ressenti en l’apprenant ? À qui as-tu envie de le dire ?',en:'How did you feel when you found out? Who else do you want to tell?'}],
  avoid:{ar:'«جيد.» ثم تغيير الموضوع، أو «وماذا عن الواجبات؟»',fr:'« Bien. » puis changer de sujet, ou « Et tes devoirs ? »',en:'“Good.” then changing the subject, or “What about your homework?”'}});
TALK.push([
 {ar:'احكِ خبرًا جيدًا صغيرًا من هذا الأسبوع. الآخر يفرح معك ويسأل ثلاثة أسئلة عنه.',fr:'Raconte une petite bonne nouvelle de la semaine. L’autre s’en réjouit avec toi et pose trois questions.',en:'Share a small piece of good news from this week. The other is glad with you and asks three questions about it.'},
 {ar:'ما الشيء الذي نجحت فيه مؤخرًا، حتى لو كان صغيرًا؟ احكِه بالتفصيل.',fr:'Qu’as-tu réussi récemment, même petit ? Raconte-le en détail.',en:'What did you manage to do lately, even something small? Tell it in detail.'},
 {ar:'متى فرح أحد لك فرحًا حقيقيًا؟ ماذا قال أو فعل؟',fr:'Quand quelqu’un s’est-il vraiment réjoui pour toi ? Qu’a-t-il dit ou fait ?',en:'When was someone truly happy for you? What did they say or do?'},
 {ar:'كيف تحب أن نفرح معك حين يحدث لك شيء جميل؟',fr:'Comment aimes-tu qu’on se réjouisse avec toi quand il t’arrive une belle chose ?',en:'How do you like us to be glad with you when something good happens?'},
 {ar:'دور الوالد: احكِ خبرًا جيدًا من يومك. الابن يسأل: «كيف؟» و«ماذا شعرت؟»',fr:'Au tour du parent : raconte une bonne nouvelle de ta journée. L’ado demande : « Comment ? » et « Qu’as-tu ressenti ? »',en:'Parent’s turn: share good news from your day. The teen asks: “How?” and “How did it feel?”'},
 {ar:'ما الخبر الجيد الذي تتمنى أن تحكيه لنا في آخر هذه السنة؟',fr:'Quelle bonne nouvelle aimerais-tu nous annoncer à la fin de cette année ?',en:'What good news would you love to share with us at the end of this year?'}
]);
Object.assign(T,{ lv8:['أخبار سعيدة','Bonnes nouvelles','Good news'] });
/* ---------------- G2: "What went well, and why?" (an idea from positive psychology research; own words). One optional line per day, saved as days[k].why only when written. ---------------- */
Object.assign(T,{
  whyQ:['لماذا حدث هذا؟ (اختياري)','Pourquoi c’est arrivé ? (facultatif)','Why did it happen? (optional)'],
  whyPh:['ما الذي فعلناه، ما الذي ساعد…','Ce qu’on a fait, ce qui a aidé…','What we did, what helped…'],
  whyL:['ما ساعد','Ce qui a aidé','What helped']
});
/* ---------------- G3: strengths with clear names (the 24 character strengths of Peterson and Seligman, an idea from research; own words).
   The first eight keep their place, so strengths already saved (PLAY.strengths[].s) keep their meaning; sixteen are added after them.
   f: family (ST_FAM), s: one plain sentence, ex: an idea to use it in a new way this week. ---------------- */
const ST_FAM = [
 {c:'#55C8FF',t:{ar:'عقل منفتح',fr:'Esprit ouvert',en:'Open mind'}},
 {c:'#FF8A5C',t:{ar:'قلب شجاع',fr:'Cœur courageux',en:'Brave heart'}},
 {c:'#4FF0B0',t:{ar:'قريب من الناس',fr:'Proche des autres',en:'Close to people'}},
 {c:'#FFD36B',t:{ar:'عدل وتعاون',fr:'Justice et équipe',en:'Fair and together'}},
 {c:'#B0A2FF',t:{ar:'توازن وهدوء',fr:'Équilibre',en:'Balance'}},
 {c:'#FF8FD8',t:{ar:'نور وأمل',fr:'Lumière et espoir',en:'Light and hope'}}
];
(() => {
  const X = [
   [1,{ar:'يفعل ما هو صحيح حتى حين يخاف.',fr:'Fait ce qui est juste, même avec la peur.',en:'Does what is right, even when afraid.'},{ar:'قل رأيك بهدوء في موقف كنت تسكت فيه.',fr:'Dis ton avis calmement là où tu te taisais.',en:'Calmly say what you think where you used to stay quiet.'}],
   [2,{ar:'يساعد الآخرين ويهتم بهم دون أن يُطلب منه.',fr:'Aide les autres et prend soin d’eux sans qu’on le demande.',en:'Helps and cares for others without being asked.'},{ar:'افعل شيئًا لطيفًا لشخص لا تعرفه جيدًا.',fr:'Fais une gentillesse à quelqu’un que tu connais peu.',en:'Do something kind for someone you don’t know well.'}],
   [4,{ar:'يعرف كيف ينتظر ويهدأ ويتحكم في نفسه.',fr:'Sait attendre, garder son calme et se maîtriser.',en:'Can wait, stay calm and hold back.'},{ar:'حين تغضب هذا الأسبوع، خذ ثلاثة أنفاس قبل أن تتكلم.',fr:'Cette semaine, quand tu te fâches, prends trois respirations avant de parler.',en:'This week, when you get angry, take three breaths before you speak.'}],
   [5,{ar:'يضحك ويُضحك الآخرين بلطف.',fr:'Rit et fait rire, avec gentillesse.',en:'Laughs and makes others laugh, kindly.'},{ar:'أضحك أحدًا من العائلة في يوم صعب عليه.',fr:'Fais rire quelqu’un de la famille un jour difficile pour lui.',en:'Make a family member laugh on a hard day for them.'}],
   [0,{ar:'يحب أن يسأل ويكتشف أشياء جديدة.',fr:'Aime poser des questions et découvrir.',en:'Loves to ask and discover new things.'},{ar:'اسأل أحد الكبار عن شيء لا تعرفه عن حياته.',fr:'Demande à un adulte une chose que tu ignores de sa vie.',en:'Ask an older person something you don’t know about their life.'}],
   [1,{ar:'يكمل ما بدأه، حتى حين يصعب.',fr:'Termine ce qu’il commence, même quand c’est dur.',en:'Finishes what they start, even when it’s hard.'},{ar:'اختر مهمة صغيرة تؤجلها، وأكملها.',fr:'Choisis une petite tâche que tu repousses, et finis-la.',en:'Pick a small task you keep putting off, and finish it.'}],
   [1,{ar:'يقول الحقيقة ويعترف بخطئه.',fr:'Dit la vérité et reconnaît ses erreurs.',en:'Tells the truth and owns their mistakes.'},{ar:'قل «أخطأت» مرة هذا الأسبوع، بلا أعذار.',fr:'Dis « je me suis trompé·e » une fois cette semaine, sans excuse.',en:'Say “I got it wrong” once this week, with no excuses.'}],
   [0,{ar:'يجد أفكارًا وطرقًا جديدة.',fr:'Trouve des idées et des façons nouvelles.',en:'Finds new ideas and new ways.'},{ar:'حلّ مشكلة صغيرة في البيت بطريقة لم نجرّبها.',fr:'Règle un petit souci de la maison d’une façon jamais essayée.',en:'Solve a small home problem in a way we never tried.'}]
  ];
  X.forEach(([f,s,ex],i) => Object.assign(STRENGTHS[i], {f, c:ST_FAM[f].c, s, ex}));
  STRENGTHS[2].t = {ar:'الصبر وضبط النفس',fr:'Patience et maîtrise de soi',en:'Patience and self-control'};
  const N = (f,t,s,ex) => STRENGTHS.push({f, c:ST_FAM[f].c, t, s, ex});
  N(0,{ar:'التفكير المنفتح',fr:'L’esprit ouvert',en:'Open-mindedness'},{ar:'ينظر من كل الجهات قبل أن يقرر.',fr:'Regarde tous les côtés avant de décider.',en:'Looks at every side before deciding.'},{ar:'اسمع رأيًا مختلفًا عن رأيك حتى آخره.',fr:'Écoute jusqu’au bout un avis différent du tien.',en:'Listen to the end to an opinion different from yours.'});
  N(0,{ar:'حب التعلم',fr:'L’amour d’apprendre',en:'Love of learning'},{ar:'يستمتع بتعلم مهارات وأشياء جديدة.',fr:'Aime apprendre de nouvelles choses.',en:'Enjoys learning new skills and things.'},{ar:'تعلّم شيئًا صغيرًا جديدًا وعلّمه لنا.',fr:'Apprends une petite chose nouvelle et montre-la-nous.',en:'Learn something small and new, and teach it to us.'});
  N(0,{ar:'الحكمة',fr:'La sagesse',en:'Wisdom'},{ar:'يعطي نصيحة جيدة ويرى الصورة كاملة.',fr:'Donne de bons conseils et voit la situation en grand.',en:'Gives good advice and sees the big picture.'},{ar:'ساعد صديقًا يفكر في قرار، بالأسئلة لا بالأوامر.',fr:'Aide un ami à réfléchir à un choix, avec des questions, pas des ordres.',en:'Help a friend think about a choice, with questions, not orders.'});
  N(1,{ar:'الحيوية',fr:'L’énergie',en:'Zest'},{ar:'يعيش يومه بحماس ونشاط.',fr:'Vit sa journée avec entrain.',en:'Lives the day with energy and joy.'},{ar:'اقترح نشاطًا يحرّك العائلة كلها.',fr:'Propose une activité qui fait bouger toute la famille.',en:'Suggest something that gets the whole family moving.'});
  N(2,{ar:'المحبة',fr:'L’amour des siens',en:'Love'},{ar:'يُظهر حبه ويبقى قريبًا من أهله.',fr:'Montre son affection et reste proche des siens.',en:'Shows love and stays close to their people.'},{ar:'قل لشخص تحبه لماذا هو مهم لك.',fr:'Dis à quelqu’un que tu aimes pourquoi il compte pour toi.',en:'Tell someone you love why they matter to you.'});
  N(2,{ar:'فهم الآخرين',fr:'Comprendre les autres',en:'Social intelligence'},{ar:'يفهم مشاعر الآخرين ويعرف ماذا يقول.',fr:'Comprend ce que ressentent les autres et sait quoi dire.',en:'Understands how others feel and knows what to say.'},{ar:'لاحظ شعور أحد اليوم وسمّه له بلطف.',fr:'Remarque ce que ressent quelqu’un aujourd’hui et nomme-le gentiment.',en:'Notice how someone feels today and name it kindly.'});
  N(3,{ar:'روح الفريق',fr:'L’esprit d’équipe',en:'Teamwork'},{ar:'يعمل مع الآخرين ويقوم بدوره.',fr:'Travaille avec les autres et fait sa part.',en:'Works well with others and does their part.'},{ar:'خذ دورًا في عمل البيت دون أن يُطلب منك.',fr:'Prends une part des tâches de la maison sans qu’on le demande.',en:'Take a part of the housework without being asked.'});
  N(3,{ar:'العدل',fr:'L’équité',en:'Fairness'},{ar:'يعامل الجميع بالعدل ويعطي كل واحد فرصته.',fr:'Traite chacun avec justice et lui donne sa chance.',en:'Treats everyone fairly and gives each a chance.'},{ar:'اقتسم شيئًا بالعدل، أو دافع عن شخص ظُلم.',fr:'Partage équitablement, ou défends quelqu’un traité injustement.',en:'Share something fairly, or stand up for someone treated unfairly.'});
  N(3,{ar:'القيادة',fr:'Savoir guider',en:'Leadership'},{ar:'ينظّم الآخرين بلطف ليصلوا معًا.',fr:'Organise les autres avec gentillesse pour avancer ensemble.',en:'Kindly organises others so they get there together.'},{ar:'نظّم نشاطًا صغيرًا للعائلة هذا الأسبوع.',fr:'Organise une petite activité en famille cette semaine.',en:'Plan a small family activity this week.'});
  N(4,{ar:'المسامحة',fr:'Le pardon',en:'Forgiveness'},{ar:'يسامح ويعطي فرصة ثانية.',fr:'Pardonne et donne une seconde chance.',en:'Forgives and gives a second chance.'},{ar:'سامح خطأ صغيرًا وقل ذلك بصوت عالٍ.',fr:'Pardonne une petite erreur et dis-le à voix haute.',en:'Forgive a small mistake and say it out loud.'});
  N(4,{ar:'التواضع',fr:'L’humilité',en:'Humility'},{ar:'لا يتفاخر، ويترك مكانًا للآخرين.',fr:'Ne se vante pas et laisse de la place aux autres.',en:'Doesn’t show off and leaves room for others.'},{ar:'امدح نجاح شخص آخر بدل أن تحكي نجاحك.',fr:'Félicite la réussite de quelqu’un au lieu de parler de la tienne.',en:'Praise someone else’s success instead of telling yours.'});
  N(4,{ar:'الحذر',fr:'La prudence',en:'Prudence'},{ar:'يفكر قبل أن يتصرف، ولا يخاطر بلا داعٍ.',fr:'Réfléchit avant d’agir, sans risque inutile.',en:'Thinks before acting and takes no needless risks.'},{ar:'قبل قرار هذا الأسبوع، اكتب سببًا «مع» وسببًا «ضد».',fr:'Avant une décision cette semaine, écris un « pour » et un « contre ».',en:'Before a choice this week, write one reason for and one against.'});
  N(5,{ar:'تذوّق الجمال',fr:'Le sens du beau',en:'Appreciation of beauty'},{ar:'يلاحظ الجمال في الناس والأشياء والطبيعة.',fr:'Remarque la beauté des gens, des choses et de la nature.',en:'Notices beauty in people, things and nature.'},{ar:'صوّر أو ارسم شيئًا جميلًا رأيته وشاركه معنا.',fr:'Photographie ou dessine une belle chose et partage-la avec nous.',en:'Photograph or draw a beautiful thing you saw and share it with us.'});
  N(5,{ar:'الامتنان',fr:'La gratitude',en:'Gratitude'},{ar:'ينتبه لما هو جميل ويقول شكرًا.',fr:'Remarque le bon et dit merci.',en:'Notices the good and says thank you.'},{ar:'اشكر شخصًا على شيء لم تشكره عليه من قبل.',fr:'Remercie quelqu’un pour une chose que tu n’avais jamais remerciée.',en:'Thank someone for something you never thanked them for.'});
  N(5,{ar:'الأمل',fr:'L’espoir',en:'Hope'},{ar:'يؤمن أن الغد يمكن أن يكون أفضل، ويعمل لذلك.',fr:'Croit que demain peut être meilleur, et agit pour ça.',en:'Believes tomorrow can be better, and works for it.'},{ar:'اكتب هدفًا صغيرًا لهذا الأسبوع وأول خطوة له.',fr:'Écris un petit but pour la semaine et son premier pas.',en:'Write one small goal for this week and its first step.'});
  N(5,{ar:'الإحساس بالمعنى',fr:'Le sens',en:'Sense of meaning'},{ar:'يعرف ما يهمّه في الحياة، ويتصرف حسبه.',fr:'Sait ce qui compte pour lui et agit selon ça.',en:'Knows what matters to them and acts on it.'},{ar:'احكِ لنا عن شيء يعطي يومك معنى.',fr:'Raconte-nous ce qui donne du sens à ta journée.',en:'Tell us about something that gives your day meaning.'});
})();
Object.assign(T,{
  stNew:['جرّبها بطريقة جديدة هذا الأسبوع:','Essayez-la autrement cette semaine :','Try it in a new way this week:'],
  stFam:['عائلات نقاط القوة','Familles de forces','Families of strengths'],
  stMore:['و{0} أخرى',{one:'et {0} autre',other:'et {0} autres'},'and {0} more']
});
/* ---------------- G4: kindness to yourself for the parent (self-compassion, an idea from research; own words).
   A short path inside the "Hard moment?" sheet: notice, not alone, one kind sentence, one small step. Nothing is saved. ---------------- */
const KP_SAY = [
 {ar:'أفعل ما أستطيع، وأنا أتعلّم.',fr:'Je fais de mon mieux, et j’apprends.',en:'I am doing my best, and I am learning.'},
 {ar:'لحظة صعبة لا تجعلني والدًا سيئًا.',fr:'Un moment difficile ne fait pas de moi un mauvais parent.',en:'One hard moment does not make me a bad parent.'},
 {ar:'يمكنني أن أبدأ من جديد غدًا.',fr:'Je peux recommencer demain.',en:'I can start again tomorrow.'}
];
const KP_STEP = [
 {ar:'أقول لابني: «صرخت عليك، وكان ذلك خطأ منّي. أنا آسف.»',fr:'Dire à mon ado : « J’ai crié, c’était une erreur. Je suis désolé·e. »',en:'Tell my teen: “I shouted, and that was my mistake. I’m sorry.”'},
 {ar:'غدًا، آخذ نفسًا قبل أن أردّ.',fr:'Demain, je respire avant de répondre.',en:'Tomorrow, I take a breath before I answer.'},
 {ar:'الليلة، أنام أبكر قليلًا.',fr:'Ce soir, je me couche un peu plus tôt.',en:'Tonight, I go to bed a little earlier.'}
];
Object.assign(T,{
  kpT:['بعد يوم صعب؟ كن لطيفًا مع نفسك','Une journée difficile ? Soyez doux avec vous','After a hard day? Be kind to yourself'],
  kpH:['أربع خطوات قصيرة، لك وحدك','Quatre petits pas, rien que pour vous','Four short steps, just for you'],
  kp1T:['لاحظ','Remarquez','Notice'],
  kp1:['هذا صعب الآن. من الطبيعي أن تشعر بالتعب أو الانزعاج أو الندم.','C’est dur en ce moment. C’est normal d’être fatigué·e, contrarié·e ou d’avoir des regrets.','This is hard right now. It is normal to feel tired, upset or sorry.'],
  kp2T:['لست وحدك','Vous n’êtes pas seul·e','You are not alone'],
  kp2:['كل الآباء والأمهات يمرّون بأيام مثل هذه، ويقولون أحيانًا ما يندمون عليه.','Tous les parents ont des jours comme ça, et disent parfois des choses qu’ils regrettent.','Every parent has days like this, and sometimes says things they regret.'],
  kp3T:['قل لنفسك جملة لطيفة','Dites-vous une phrase douce','Say one kind sentence to yourself'],
  kp3:['اختر جملة وقلها لنفسك بهدوء، كما تقولها لصديق.','Choisissez une phrase et dites-la-vous doucement, comme à un ami.','Pick one and say it to yourself gently, as you would to a friend.'],
  kp4T:['خطوة صغيرة للغد','Un petit pas pour demain','One small step for tomorrow'],
  kp4:['اختر واحدة فقط.','Choisissez-en un seul.','Pick just one.'],
  kpEnd:['كن لطيفًا مع نفسك الليلة. الغد يوم جديد.','Soyez doux avec vous ce soir. Demain est un autre jour.','Be gentle with yourself tonight. Tomorrow is a new day.'],
  kpAgain:['من جديد','Recommencer','Start again']
});

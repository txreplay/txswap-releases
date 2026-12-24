/*
 * Journal des versions, écrit à la main : les notes publiées sur GitHub ne
 * décrivent que l'installation. Ajouter une entrée en tête à chaque tag.
 *
 * `fallback` sert quand l'API GitHub ne répond pas (hors-ligne, quota de
 * 60 requêtes par heure et par IP dépassé) : le garder aligné sur la
 * dernière entrée publiée.
 *
 * GitHub Pages met les fichiers en cache 10 min : après toute modification
 * d'un .css ou .js, incrémenter le `?v=` de ses balises dans index.html.
 */
window.TXSWAP_RELEASES = {
  repo: "txreplay/txswap-releases",

  fallback: {
    version: "0.19.0",
    date: "2026-12-24",
    file: "txswap-0.19.0.apk",
    size: 45758263,
    sha256: "57c74018cc32188b7ddc0e38555da85d87cc4901866e3eb39f5e5bc729d745f1",
  },

  // kind : "new" (Nouveau), "better" (Amélioré), "fix" (Corrigé)
  changelog: [
    {
      version: "0.19.0",
      date: "2026-12-24",
      title: "Les prix TCGGO se partagent",
      items: [
        ["new", "Un prix TCGGO demandé par quelqu'un profite à tous : il s'affiche avec son âge quand tu ouvres une carte, une liste ou un échange, même sans clé."],
        ["better", "Moins de requêtes sur ton forfait : une carte demandée depuis moins de 24 h, par toi ou par un autre, ne l'est pas de nouveau."],
        ["better", "Échange en cours : à son ouverture, les prix TCGGO connus remplacent les cotes Cardmarket. Son total peut changer ; tes prix convenus et les échanges conclus ne bougent pas."],
        ["better", "Avec un compte, les prix que tu reçois sont partagés, sans dire de qui ils viennent. Sans compte, l'app lit seulement ceux des autres."],
      ],
    },
    {
      version: "0.18.0",
      date: "2026-12-24",
      title: "Les mises à jour, sans quitter l'app",
      items: [
        ["new", "Android : txSwap annonce les nouvelles versions en haut des Réglages, les télécharge et les installe. Rien ne part sans ton appui, et Android te demande toujours de confirmer."],
        ["new", "« Voir les nouveautés » mène ici, pour savoir ce qui change avant d'installer."],
        ["better", "Obtainium continue de marcher : prends la mise à jour d'un côté ou de l'autre."],
      ],
    },
    {
      version: "0.17.1",
      date: "2026-12-24",
      title: "Tes données mieux gardées",
      items: [
        ["better", "iPhone : ta connexion et ta clé RapidAPI sont maintenant dans le trousseau chiffré. Si tu changes d'iPhone, il faudra te reconnecter et ressaisir ta clé."],
        ["better", "Android : une app à qui tu as envoyé une image ne peut plus lire les suivantes."],
        ["better", "Coller une liste : jusqu'à 50 000 caractères, et 500 cartes ajoutées à la fois. Au-delà, l'app te le dit."],
        ["fix", "Un fichier de sauvegarde abîmé ou démesuré ne fait plus planter l'app."],
      ],
    },
    {
      version: "0.17.0",
      date: "2026-12-24",
      title: "Une connexion plus sûre",
      items: [
        ["better", "Android : la connexion avec Google revient dans txSwap par un lien réservé à l'app. À la fin, touche « Revenir dans txSwap »."],
        ["better", "Mets à jour tes appareils : une version plus ancienne reste connectée, mais ne peut plus ouvrir de nouvelle connexion."],
        ["fix", "L'app ignore un catalogue ou des cotes dont la date est impossible."],
      ],
    },
    {
      version: "0.16.0",
      date: "2026-12-23",
      title: "Partage et compare tes listes",
      items: [
        ["new", "Mes cartes : partage « À échanger » ou « Recherchées » en texte ou en image, avec ou sans les prix. Ce que tu as filtré est ce qui part, et tes commentaires restent chez toi."],
        ["new", "Échanges : « Comparer une liste ». Colle celle de l'autre, et l'app montre ce qu'il a que tu cherches et ce que tu as qu'il cherche. Coche, et l'échange est prêt."],
        ["new", "txSwap dans le navigateur : txswap.pages.dev ouvre la même app, sans le scan et sans rien installer. Après une première visite, elle marche aussi sans réseau."],
        ["new", "Les coffrets ont leur photo, pour plus de 2 000 d'entre eux. Tu peux aussi mettre la tienne."],
        ["new", "Texte libre : une catégorie avec son icône, 37 au choix ou les tiennes, une photo, et plusieurs exemplaires sur une même ligne. Tes photos ne passent pas par la synchro."],
        ["new", "Mes cartes : un bouton « Filtres » réunit type, langue, rareté, extension, prix et exemplaires. Il ne propose que ce que ta liste contient."],
        ["new", "Échanges : une loupe retrouve un échange par la personne, une carte ou un article."],
        ["new", "Échanges : « Bilan par personne » additionne tes échanges conclus avec chacun, et dit qui a reçu plus."],
        ["better", "Près de 3 900 cartes de plus ont leur illustration, surtout des japonaises."],
        ["better", "Récap en image : les coffrets y sont avec leur photo, comme les cartes."],
        ["better", "Synchro : mets à jour tous tes appareils. Ceux restés en 0.15.0 attendent leur mise à jour pour se synchroniser, sans rien perdre."],
      ],
    },
    {
      version: "0.15.0",
      date: "2026-12-23",
      title: "Mes cartes, à ta façon",
      items: [
        ["new", "Mes cartes : règle le nombre d'exemplaires avec − et + depuis la fiche. Un exemplaire posé dans un échange n'est jamais retiré."],
        ["new", "Donne ton propre nom à un coffret, d'un tap sur le crayon : il s'affiche dans tes listes, tes échanges et le récap partagé. Un texte libre se renomme aussi."],
        ["new", "« Mon prix » pour les coffrets, par langue et avec son historique. Tes valeurs déjà saisies sont reprises ; celles qui ne comptaient plus passent en commentaire."],
        ["new", "TCGGO : l'icône d'actualisation demande tous les prix d'un coup, ceux des deux côtés d'un échange ou de tes deux listes, ou d'un seul côté. Le nombre de requêtes est annoncé avant."],
        ["new", "Les prix TCGGO passent d'un appareil à l'autre avec la synchro, sans nouvelle requête, et s'affichent même sans clé."],
        ["better", "Échange : « Combler » se place à côté de l'écart, pour compléter en cash ou équilibrer avec tes cartes. La liste gagne de la place."],
        ["better", "Synchro : mets à jour tous tes appareils. Ceux restés en 0.14.0 attendent leur mise à jour pour se synchroniser, sans rien perdre."],
      ],
    },
    {
      version: "0.14.0",
      date: "2026-12-23",
      title: "Le même txSwap partout",
      items: [
        ["new", "Synchro : avec un compte Google, facultatif, tes échanges, tes listes et tes prix passent tout seuls d'un appareil à l'autre. Hors-ligne, tes changements partent au retour du réseau."],
        ["new", "Catalogue : les cartes McDonald's 2026, et des cartes françaises qui manquaient."],
        ["better", "Réglages : la synchro et la sauvegarde dans un fichier sont réunies, et la version de l'app s'affiche en bas."],
      ],
    },
    {
      version: "0.13.0",
      date: "2026-12-22",
      title: "Coffrets, accessoires et cash",
      items: [
        ["new", "Les coffrets entrent dans tes listes et tes échanges, avec leur cote Cardmarket en français et en anglais."],
        ["new", "Texte libre : ajoute à tes listes ce qui n'est pas au catalogue, un classeur ou des sleeves, avec sa valeur si tu veux."],
        ["new", "Échange : complète l'écart en cash."],
        ["new", "Recherchées : indique combien d'exemplaires tu cherches."],
      ],
    },
    {
      version: "0.12.0",
      date: "2026-12-21",
      title: "Une sauvegarde en ligne",
      items: [
        ["new", "Compte Google, facultatif : garde une sauvegarde de tes échanges et de tes cartes en ligne, pour la retrouver sur un autre appareil."],
      ],
    },
    {
      version: "0.11.0",
      date: "2026-12-20",
      title: "Plusieurs cartes d'un coup",
      items: [
        ["new", "« + Ajouter » : le même menu dans À échanger, Recherchées et de chaque côté d'un échange, pour chercher, scanner à la suite, coller une liste ou importer des captures."],
        ["new", "Liste ou captures : tout est lu sur ton téléphone, puis tu relis avant d'ajouter. Seules les cartes reconnues sans hésitation sont cochées, et une seule annulation retire tout l'import."],
        ["better", "Fiche : le prix TCGGO a sa propre ligne, avec le bouton pour le demander ou l'actualiser juste à côté."],
        ["fix", "Scan : quand plusieurs cartes sont proposées, la liste reste affichée le temps de choisir, même si tu bouges le téléphone."],
      ],
    },
    {
      version: "0.10.1",
      date: "2026-12-19",
      title: "Une fiche plus courte",
      items: [
        ["better", "Fiche : le commentaire et le retrait de la carte passent en deux icônes, en haut. Les prix remontent d'autant, et ton commentaire se lit sous l'image."],
        ["better", "« Mon prix » se saisit et se modifie sur sa propre ligne."],
        ["better", "Partage en image : chaque carte montre son prix, sans dire s'il est négocié ou d'où vient la cote."],
      ],
    },
    {
      version: "0.10.0",
      date: "2026-12-19",
      title: "D'où vient ce prix ?",
      items: [
        ["new", "Sur la fiche, dans tes listes et tes échanges, chaque prix dit d'où il vient : « Mon prix », « TCGGO » ou « Cardmarket », chacun sa couleur. Une coche verte quand il est à jour, sinon son âge."],
        ["new", "Mon prix : une seule saisie remplace le prix estimé et le prix relevé. Tes estimations sont reprises ; si la carte avait déjà un autre prix, l'estimation passe en commentaire."],
        ["new", "TCGGO : un bouton demande d'un coup les prix de « À échanger » ou de « Recherchées », et annonce avant combien de requêtes il coûte."],
        ["better", "Entre ton prix et celui de TCGGO, c'est le plus récent qui compte, dans tes listes comme dans tes échanges en cours."],
        ["better", "Fiche : le prix retenu en grand, les autres juste dessous, et le détail Cardmarket à déplier."],
        ["better", "Réglages : plus de source à choisir. Les cotes viennent de Cardmarket, et une clé suffit pour ajouter TCGGO."],
      ],
    },
    {
      version: "0.9.1",
      date: "2026-12-19",
      title: "La bonne clé pour TCGGO",
      items: [
        ["fix", "Prix TCGGO : l'app passe par « TCG Pricing API ». Si ta clé était refusée, vérifie que c'est bien l'abonnement que tu as pris : le bouton « Obtenir une clé » y mène."],
        ["new", "Réglages TCGGO : le nombre de requêtes qu'il te reste, selon RapidAPI."],
        ["better", "La liste des échanges aligne les totaux à droite, et l'écart s'affiche en euros."],
        ["fix", "Barre du bas : toucher le mot « Scanner » ouvre le viseur, et plus la carte cachée derrière."],
      ],
    },
    {
      version: "0.9.0",
      date: "2026-12-19",
      title: "Ton prix, dans ta langue",
      items: [
        ["new", "Prix estimé : donne ton prix à chacune de tes cartes, et à celles que tu recherches. Il remplace la cote dans tes listes et devient le prix convenu dès que la carte entre dans un échange."],
        ["new", "Prix TCGGO, en option : avec ta propre clé RapidAPI, demande d'un bouton l'offre la plus basse en français ou en anglais, pour une carte ou pour tout un échange. Le prix est gardé avec sa date, et un prix trop éloigné de la cote Cardmarket n'est pas compté."],
        ["new", "Mes cartes : une barre de recherche et des filtres par rareté, extension et langue, ou pour voir seulement les cartes qui ne sont dans aucun échange. Les mêmes quand tu choisis des cartes depuis un échange."],
        ["new", "Dans un échange, « Mes recherches » pose du côté Toi les cartes que tu cherches, comme « Mes cartes » du tien."],
        ["better", "La liste des échanges montre ton total et, juste à côté, ce que tu y gagnes ou y perds."],
        ["better", "Dans un échange, scanner, recherche et produit libre tiennent sur une seule ligne d'icônes : plus de place pour les cartes."],
        ["better", "Sur la fiche, les prix Cardmarket tiennent en moins de lignes, sur deux colonnes."],
      ],
    },
    {
      version: "0.8.0",
      date: "2026-12-18",
      title: "Le prix que tu as vu",
      items: [
        ["new", "Prix relevé : la cote Cardmarket mélange toutes les langues. Note sur la fiche le prix vu dans la langue de ta carte, il remplace la cote dans l'app et dans tes échanges en cours. Chaque prix reste daté dans un historique."],
        ["new", "Recherchées : une deuxième liste dans « Mes cartes », pour celles que tu cherches. L'app te les signale au scan, sur la fiche et à l'ajout, et elles quittent la liste quand un échange conclu te les apporte."],
        ["new", "Un commentaire libre sur chaque carte, que toi seul vois. Il remplace l'état et sa décote : tes anciens états deviennent des commentaires, et les totaux des échanges conclus ne changent pas."],
        ["new", "Mes cartes se trie par ajout, prix, rareté ou série."],
        ["better", "Les liens Cardmarket ouvrent les offres des vendeurs français, en état Excellent ou mieux."],
        ["better", "La liste des échanges affiche le total de chaque côté, échanges conclus compris."],
        ["better", "Après un ajout, « Voir » ouvre l'échange du côté où la carte a été posée."],
        ["better", "Passer d'une page à l'autre est plus rapide : un glissement court remplace le fondu."],
        ["fix", "Recherche : quatre raretés manquaient dans le filtre."],
      ],
    },
    {
      version: "0.7.0",
      date: "2026-12-18",
      title: "Tes cartes, prêtes à échanger",
      items: [
        ["new", "Mes cartes : un onglet pour la liste des cartes que tu proposes, avec leur tirage, leur état et leur cote du jour. Remplis-la en rafale au scanner, depuis la recherche ou depuis une fiche."],
        ["new", "Dans un échange, choisis tes cartes directement dans cette liste, sans les scanner à nouveau. Une fois l'échange conclu, celles que tu as cédées en sortent toutes seules."],
        ["new", "Sauvegarde : exporte tes échanges, tes cartes et tes réglages dans un fichier, depuis les réglages. Le même fichier se restaure sur Android et sur iPhone, et n'ajoute que ce qui manque."],
        ["better", "Les réglages ont leur onglet dans la barre du bas."],
        ["better", "Android : l'app est plus légère, 42 Mo à télécharger au lieu de 53."],
        ["better", "iPhone : le catalogue n'alourdit plus la sauvegarde iCloud."],
      ],
    },
    {
      version: "0.6.3",
      date: "2026-12-12",
      title: "Les cotes, tout de suite",
      items: [
        ["better", "Recherche : les cotes s'affichent en même temps que les résultats, et restent visibles hors-ligne. Elles viennent du relevé de la nuit, enregistré sur l'appareil ; la fiche garde la cote en direct."],
        ["better", "Les liens Cardmarket ouvrent le site en français."],
      ],
    },
    {
      version: "0.6.2",
      date: "2026-12-12",
      title: "Le clavier s'efface",
      items: [
        ["fix", "Agrandir une carte ferme le clavier : il cachait le bas de la carte et les boutons + Moi / + Toi."],
      ],
    },
    {
      version: "0.6.1",
      date: "2026-12-12",
      title: "L'appui long, sur toute la ligne",
      items: [
        ["fix", "Recherche : l'appui long répond sur toute la ligne d'un résultat, et plus seulement sur sa vignette."],
      ],
    },
    {
      version: "0.6.0",
      date: "2026-12-11",
      title: "Ajouter sans quitter la recherche",
      items: [
        ["new", "Recherche : un appui long agrandit la carte avec + Moi / + Toi dessous. Glisse sur un côté et relâche : elle est dans l'échange."],
        ["new", "Échange : depuis la fiche d'une carte, un glissement passe à la carte suivante ou précédente du même côté."],
        ["new", "Une croix vide le prix convenu d'un tap."],
        ["better", "Quitter la recherche vide le nom, le numéro, l'extension et la rareté. La langue et le tri sont gardés."],
        ["better", "Foudre Noire et Flamme Blanche ont chacune leur code : EV10.5 BLK et EV10.5 WHT."],
        ["better", "Les images ne se chargent que depuis les sources connues de l'app, toujours en HTTPS."],
      ],
    },
    {
      version: "0.5.0",
      date: "2026-12-09",
      title: "L'échange s'équilibre",
      items: [
        ["new", "État de chaque carte dans un échange, avec une décote appliquée à sa cote."],
        ["new", "Combinaison équilibrée : l'app propose lesquelles de tes cartes compensent le mieux l'autre côté."],
        ["new", "Les cartes d'un échange se trient par prix, rareté ou extension, ou se rangent à la main."],
        ["new", "Scan en rafale : choisis un côté, chaque carte identifiée y part directement."],
        ["new", "Une vibration signale chaque carte identifiée, et « Annuler » rattrape le dernier ajout pendant quelques secondes."],
        ["new", "Un tap sur l'image d'une fiche agrandit la carte, pour lire son texte."],
        ["new", "La cote de chaque variante s'affiche là où on la choisit."],
        ["new", "Filtre des extensions : le symbole et le code de chaque extension."],
        ["new", "Les Dresseurs et Énergies japonais affichent leur nom traduit, quand il est connu."],
        ["better", "Le catalogue se met à jour tout seul au lancement ; le nouveau sert au démarrage suivant."],
        ["better", "Les filtres s'ouvrent sur le choix en cours, et les raretés absentes d'une langue sont grisées."],
        ["fix", "Une holo rare sans version normale affiche sa propre cote, et non celle de sa reverse."],
        ["fix", "Un deuxième exemplaire de la même carte est bien reconnu au scan."],
        ["fix", "Un catalogue téléchargé illisible ne bloque plus l'app : elle revient à celui d'origine."],
      ],
    },
    {
      version: "0.4.0",
      date: "2026-10-07",
      title: "Chercher dans toutes les langues",
      items: [
        ["new", "Recherche : tape le nom en français, en anglais ou en japonais, quelle que soit la langue des cartes affichées."],
        ["new", "Recherche : tri par date ou par cote, dans les deux sens, et par numéro dans une extension. Les cotes sont relevées chaque nuit et le tri marche ensuite hors-ligne."],
        ["better", "Beaucoup moins de cartes sans image, surtout en japonais. Celles qui restent affichent leur rareté, leur numéro et leur extension."],
        ["better", "Des milliers de cartes de plus ont un lien Cardmarket exact."],
        ["fix", "La liste des résultats garde sa position au retour d'une fiche."],
        ["fix", "Les noms d'espèces retrouvent leurs accents : Évoli, et non Evoli."],
      ],
    },
    {
      version: "0.3.0",
      date: "2026-10-04",
      title: "txSwap sur iPhone",
      items: [
        ["new", "txSwap arrive sur iPhone : la même app, à installer avec SideStore ou AltStore depuis la source txSwap. iOS 16 minimum."],
        ["new", "Sur iPhone, la lecture des cartes passe par la reconnaissance de texte d'Apple, sur l'appareil comme sur Android."],
        ["better", "Android : l'app repose désormais sur la même base que la version iPhone. Rien ne change à l'usage ; échanges, réglages et cotes en cache sont conservés à la mise à jour."],
      ],
    },
    {
      version: "0.2.0",
      date: "2026-10-03",
      title: "Ta cote, ton récap",
      items: [
        ["new", "Le récap d'un échange se partage en image : vignettes des cartes retenues, cotes et écart, dans le thème de l'app."],
        ["new", "Valeur de référence au choix dans les réglages : tendance, à partir de, moyenne 7 jours ou 30 jours. C'est elle qui s'affiche en grand et qu'un échange fige."],
        ["new", "Sans réseau, une cote relevée depuis moins de 24 h reste affichée, avec l'heure du relevé."],
        ["new", "Recherche : la cote de référence s'affiche sur chaque résultat."],
        ["new", "Recherche : depuis une fiche ouverte, un glissement passe au résultat suivant."],
        ["new", "Recherche : filtres Pikachu Rare, Triple Rare et Character Super Rare."],
        ["fix", "Le clavier ne s'ouvre plus au retour d'une fiche, seulement à l'arrivée sur la recherche."],
      ],
    },
    {
      version: "0.1.0",
      date: "2026-09-20",
      title: "Première version publique",
      items: [
        ["new", "Scan continu hors-ligne en français, anglais et japonais, sur un catalogue embarqué."],
        ["new", "Proposition en un tap quand la carte n'est pas certaine, et liste des candidats en repli."],
        ["new", "Classeurs et pochettes : seul le cadre-guide compte, conseil d'inclinaison contre les reflets."],
        ["new", "Mode manuel : photo à la résolution du capteur, figée puis analysée."],
        ["new", "Cote Cardmarket par variante, liens vers Cardmarket, eBay et Pokécardex."],
        ["new", "Échanges à deux côtés nommés, cartes retenues ou laissées sur la table, prix convenu avec raccourcis, produit libre."],
        ["new", "Récap d'échange partageable en texte."],
        ["new", "Recherche par nom, numéro, rareté et extension."],
        ["new", "Thèmes sombre et clair, mise à jour du catalogue depuis les réglages."],
      ],
    },
  ],
};

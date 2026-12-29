# TANEF — site web

Version de travail enrichie à partir de l’archive fournie.

## Structure
Huit rubriques, en français (racine) et en anglais (`en/`) : index, a-propos/about, services, programmes, outils/resources, realisations/achievements, actualites/news, contact. Galeries : `galerie.html`, `en/gallery.html`.

L'en-tête et le pied de page sont répétés dans chaque fichier : reporter toute modification partout.

## Galerie
La galerie reprend les photographies et ressources déjà présentes dans `static/`. Les nouveaux clichés WhatsApp et visuels promotionnels sont décrits en français et en anglais dans `static/gallery.js`, puis ajoutés aux deux galeries au chargement ; les fichiers identiques ne sont affichés qu’une fois.
Elle propose :
- filtres par catégorie ;
- recherche textuelle ;
- visionneuse grand format ;
- navigation précédent/suivant au clavier ;
- fermeture avec Échap et clic sur l’arrière-plan ;
- retour du focus à l’élément déclencheur ;
- adaptation mobile et prise en compte de `prefers-reduced-motion`.

Le choix d’une bibliothèque photographique filtrable plutôt qu’un flipbook est intentionnel : les éléments fournis sont des photos d’activités, de programmes et de ressources, pas des documents multipages. Cette interface correspond mieux au contenu réel et évite de simuler un catalogue de publications inexistant.

## Lancer en local
Le site est statique. Ouvrir `index.html` dans un navigateur ou lancer un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Dépendances
Aucune dépendance JavaScript supplémentaire. Les polices DM Sans et Fraunces sont chargées depuis Google Fonts, comme dans la version initiale.

## Points de vérification avant publication
- Confirmer le domaine canonique utilisé dans les balises `canonical` de la galerie (valeur provisoire `tanef.org`).
- Vérifier les chiffres d’impact et les coordonnées de contact auprès de l’équipe TANEF.
- Les photos et légendes sont reprises des éléments et descriptions disponibles dans le site fourni ; vérifier les autorisations de publication des personnes photographiées.

## Animations et catalogue
`static/motion.js` et `static/motion.css` ajoutent les animations et le catalogue à feuilleter (toutes pages, FR et EN).

## Formulaire de contact
Aucun service d'envoi : le formulaire ouvre la messagerie du visiteur (`mailto:`, voir `static/app.js`).

## Actualités
Chaque article porte `data-cat` : 1 actualité, 2 événement, 3 intervention, 4 ressource.

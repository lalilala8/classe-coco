/* Banque de mots (Français › Lexique, D-148)
   Mots rencontrés en lecture et en rédaction, envoyés par l’enseignante au fil de l’année.
   Thèmes : les champs lexicaux de la classe, { id, nom } ; un sous-thème a un parent : { id, nom, parent }.
   Mots : { mot (au masculin, sert au tri et aux liens), fem (féminin s’il est différent), det (déterminant d’un nom),
            nature: "nom" | "adjectif" | "verbe" | "adverbe" | "groupe" (groupe nominal) | "expression",
            aff : écriture en couleur des groupes et des expressions : (déterminant) bleu, [nom] rose, {adjectif} vert,
            affFem : la même chose au féminin, themes: [id], def,
            syn / contr : synonymes et contraires ; ceux qui sont aussi dans la banque deviennent des liens (dans les deux sens) }.
   Mots écrits comme sur les affiches de la classe ; définitions, synonymes et contraires proposés par Claude,
   définitions validées par l’enseignante. */
window.COCO_LEXIQUE = {
  themes: [
    { id: "portrait", nom: "Le portrait d’un personnage de conte" },
    { id: "aspect", nom: "Aspect général", parent: "portrait" },
    { id: "visage", nom: "Visage", parent: "portrait" },
    { id: "moral", nom: "Portrait moral", parent: "portrait" },
    { id: "autres", nom: "Autres informations", parent: "portrait" }
  ],
  mots: [
    /* Le portrait d’un personnage de conte · Aspect général */
    { mot: "fortuné", fem: "fortunée", nature: "adjectif", themes: ["aspect"], def: "Qui a beaucoup d’argent, riche.", syn: ["riche"], contr: ["pauvre"] },
    { mot: "impressionnant", fem: "impressionnante", nature: "adjectif", themes: ["aspect"], def: "Qui étonne parce qu’il est très grand, très fort ou très beau.", syn: ["imposant", "spectaculaire"], contr: ["ordinaire"] },
    { mot: "grisâtre", nature: "adjectif", themes: ["aspect"], def: "D’une couleur qui tire sur le gris." },
    { mot: "frêle", nature: "adjectif", themes: ["aspect"], def: "Fin et fragile.", syn: ["chétif", "fragile", "délicat"], contr: ["robuste", "fort"] },
    { mot: "chétif", fem: "chétive", nature: "adjectif", themes: ["aspect"], def: "Petit, maigre et faible.", syn: ["frêle", "maigrichon"], contr: ["robuste", "vigoureux"] },
    { mot: "de petite taille", aff: "de {petite} [taille]", nature: "expression", themes: ["aspect"], def: "Petit, pas très grand.", syn: ["petit"], contr: ["grand", "gigantesque", "immense", "colossal"] },
    { mot: "fourrure / chevelure soyeuse", aff: "(une) [fourrure] / (une) [chevelure] {soyeuse}", nature: "groupe", themes: ["aspect"], def: "Des poils ou des cheveux doux et brillants comme la soie.", syn: ["douce", "lisse"], contr: ["rêche"] },
    { mot: "énorme", nature: "adjectif", themes: ["aspect"], def: "Très, très gros.", syn: ["gigantesque", "colossal", "immense"], contr: ["minuscule", "petit"] },
    { mot: "gigantesque", nature: "adjectif", themes: ["aspect"], def: "Immense, grand comme un géant.", syn: ["énorme", "colossal", "immense"], contr: ["minuscule"] },
    { mot: "colossal", fem: "colossale", nature: "adjectif", themes: ["aspect"], def: "Extrêmement grand et fort.", syn: ["gigantesque", "énorme", "immense"], contr: ["minuscule"] },
    { mot: "velu", fem: "velue", nature: "adjectif", themes: ["aspect"], def: "Couvert de poils.", syn: ["poilu"], contr: ["lisse"] },
    { mot: "couleur crème", aff: "(une) [couleur] [crème]", nature: "groupe", themes: ["aspect"], def: "D’un blanc un peu jaune, comme la crème.", syn: ["ivoire"] },
    { mot: "verdâtre", nature: "adjectif", themes: ["aspect"], def: "D’une couleur qui tire sur le vert." },
    /* Visage */
    { mot: "épais", fem: "épaisse", nature: "adjectif", themes: ["visage"], def: "Gros et serré : une barbe épaisse, des sourcils épais.", syn: ["touffu", "dense"], contr: ["fin"] },
    { mot: "acéré", fem: "acérée", nature: "adjectif", themes: ["visage"], def: "Pointu et coupant : des dents acérées.", syn: ["pointu", "tranchant", "aiguisé"], contr: ["émoussé"] },
    { mot: "regard perçant", aff: "(un) [regard] {perçant}", nature: "groupe", themes: ["visage"], def: "Un regard très vif, qui semble voir à travers tout.", syn: ["regard vif"], contr: ["regard vague"] },
    { mot: "ébouriffé", fem: "ébouriffée", nature: "adjectif", themes: ["visage"], def: "Aux cheveux dressés dans tous les sens.", syn: ["échevelé", "hirsute"], contr: ["coiffé", "peigné"] },
    { mot: "nez crochu", aff: "(un) [nez] {crochu}", nature: "groupe", themes: ["visage"], def: "Un nez recourbé comme un crochet.", syn: ["nez recourbé"], contr: ["nez droit"] },
    { mot: "échevelé", fem: "échevelée", nature: "adjectif", themes: ["visage"], def: "Aux cheveux en désordre, défaits.", syn: ["ébouriffé", "hirsute"], contr: ["coiffé", "peigné"] },
    { mot: "sourire éclatant", aff: "(un) [sourire] {éclatant}", nature: "groupe", themes: ["visage"], def: "Un grand sourire, très lumineux.", syn: ["sourire radieux"] },
    /* Portrait moral */
    { mot: "diabolique", nature: "adjectif", themes: ["moral"], def: "Très méchant, comme un diable.", syn: ["malfaisant", "malveillant"], contr: ["angélique"] },
    { mot: "sociable", nature: "adjectif", themes: ["moral"], def: "Qui aime être avec les autres.", syn: ["amical"], contr: ["solitaire", "sauvage"] },
    { mot: "courtois", fem: "courtoise", nature: "adjectif", themes: ["moral"], def: "Très poli et aimable.", syn: ["aimable", "affable", "poli"], contr: ["impoli", "grossier"] },
    { mot: "généreux", fem: "généreuse", nature: "adjectif", themes: ["moral"], def: "Qui aime donner et partager.", syn: ["partageur"], contr: ["avare", "égoïste"] },
    { mot: "impitoyable", nature: "adjectif", themes: ["moral"], def: "Qui n’a aucune pitié.", syn: ["sans pitié", "cruel"], contr: ["indulgent"] },
    { mot: "redoutable", nature: "adjectif", themes: ["moral"], def: "Dont on a peur, très dangereux.", syn: ["dangereux", "effrayant"], contr: ["inoffensif"] },
    { mot: "rusé", fem: "rusée", nature: "adjectif", themes: ["moral"], def: "Malin, qui sait tromper les autres.", syn: ["futé", "malin"], contr: ["naïf"] },
    { mot: "futé", fem: "futée", nature: "adjectif", themes: ["moral"], def: "Malin et intelligent.", syn: ["rusé", "ingénieux", "vif d’esprit", "malin"], contr: ["naïf"] },
    { mot: "vorace", nature: "adjectif", themes: ["moral"], def: "Qui mange beaucoup et très vite.", syn: ["glouton", "goinfre"] },
    { mot: "ingénieux", fem: "ingénieuse", nature: "adjectif", themes: ["moral"], def: "Qui trouve des idées astucieuses.", syn: ["futé", "astucieux", "inventif"] },
    { mot: "discret", fem: "discrète", nature: "adjectif", themes: ["moral"], def: "Qui ne se fait pas remarquer.", syn: ["réservé"], contr: ["indiscret"] },
    { mot: "courageux", fem: "courageuse", nature: "adjectif", themes: ["moral"], def: "Qui affronte le danger malgré la peur.", syn: ["intrépide", "brave", "vaillant"], contr: ["peureux", "lâche"] },
    { mot: "intrépide", nature: "adjectif", themes: ["moral"], def: "Qui n’a peur de rien.", syn: ["courageux", "audacieux"], contr: ["peureux", "craintif"] },
    { mot: "vif d’esprit", aff: "{vif} d’[esprit]", affFem: "{vive} d’[esprit]", nature: "expression", themes: ["moral"], def: "Qui comprend très vite.", syn: ["futé", "ingénieux", "intelligent"], contr: ["lent d’esprit"] },
    { mot: "aimable", nature: "adjectif", themes: ["moral"], def: "Gentil et poli avec les autres.", syn: ["affable", "courtois", "sympathique", "amical", "gentil"], contr: ["détestable", "désagréable"] },
    { mot: "sympathique", nature: "adjectif", themes: ["moral"], def: "Agréable, qu’on aime bien tout de suite.", syn: ["aimable", "amical", "agréable"], contr: ["détestable", "antipathique"] },
    { mot: "amical", fem: "amicale", nature: "adjectif", themes: ["moral"], def: "Gentil comme un ami.", syn: ["aimable", "sympathique", "sociable"], contr: ["hostile"] },
    { mot: "affable", nature: "adjectif", themes: ["moral"], def: "Accueillant et doux avec les autres.", syn: ["aimable", "courtois"], contr: ["désagréable", "bourru"] },
    { mot: "barbare", nature: "adjectif", themes: ["moral"], def: "Cruel et sauvage.", syn: ["féroce", "impitoyable", "sans pitié", "cruel"], contr: ["doux", "civilisé"] },
    { mot: "féroce", nature: "adjectif", themes: ["moral"], def: "Sauvage et cruel, prêt à attaquer.", syn: ["barbare", "impitoyable", "sauvage", "cruel"], contr: ["doux", "docile"] },
    { mot: "détestable", nature: "adjectif", themes: ["moral"], def: "Très désagréable, qu’on ne peut pas aimer.", syn: ["odieux", "insupportable"], contr: ["aimable", "sympathique"] },
    { mot: "malfaisant", fem: "malfaisante", nature: "adjectif", themes: ["moral"], def: "Qui fait du mal.", syn: ["malveillant", "diabolique", "méchant"], contr: ["bienfaisant"] },
    { mot: "malveillant", fem: "malveillante", nature: "adjectif", themes: ["moral"], def: "Qui veut du mal aux autres.", syn: ["malfaisant", "méchant"], contr: ["bienveillant"] },
    { mot: "docile", nature: "adjectif", themes: ["moral"], def: "Obéissant, qui fait ce qu’on lui demande.", syn: ["obéissant", "sage"], contr: ["désobéissant", "rebelle"] },
    { mot: "doux", fem: "douce", nature: "adjectif", themes: ["moral"], def: "Calme et gentil.", syn: ["gentil", "calme"], contr: ["féroce", "barbare", "brutal"] },
    { mot: "sans pitié", aff: "sans [pitié]", nature: "expression", themes: ["moral"], def: "Cruel, qui ne pardonne rien.", syn: ["impitoyable", "cruel"], contr: ["indulgent"] },
    /* Autres informations */
    { mot: "immense", nature: "adjectif", themes: ["autres"], def: "Très, très grand.", syn: ["gigantesque", "énorme", "colossal", "vaste"], contr: ["minuscule"] },
    { mot: "somptueux", fem: "somptueuse", nature: "adjectif", themes: ["autres"], def: "Très beau et très riche.", syn: ["magnifique", "luxueux", "splendide"], contr: ["simple", "modeste"] },
    { mot: "voix mielleuse", aff: "(une) [voix] {mielleuse}", nature: "groupe", themes: ["autres"], def: "Une voix trop douce, pour flatter ou pour tromper.", syn: ["voix doucereuse"] },
    { mot: "vêtements modestes et usés", aff: "(des) [vêtements] {modestes} et {usés}", nature: "groupe", themes: ["autres"], def: "Des habits simples et abîmés.", syn: ["haillons"], contr: ["vêtements somptueux"] },
    { mot: "orné de", aff: "{orné} de", affFem: "{ornée} de", nature: "expression", themes: ["autres"], def: "Décoré de.", syn: ["décoré de"] },
    { mot: "sombre", nature: "adjectif", themes: ["autres"], def: "Où il y a peu de lumière.", syn: ["obscur", "noir"], contr: ["clair", "lumineux"] },
    { mot: "lugubre", nature: "adjectif", themes: ["autres"], def: "Triste et inquiétant, qui donne des frissons.", syn: ["sombre", "sinistre"], contr: ["gai", "joyeux"] }
  ]
};

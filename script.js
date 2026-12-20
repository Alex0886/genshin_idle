let aptitude
if (Math.random()<0.5){
    aptitude = true;
} else{
    aptitude = false;
}
const nbPersoTotal = 124;

var nbRandom = 40;//Math.floor(Math.random()*(nbPersoTotal)+1);
var tableauGuessed = [];
var streak = 0;
var bestStreak = 0;

calculVersion = function(laCase, guessed, cible){
    guessed = parseFloat(guessed);
    cible = parseFloat(cible);
    if (guessed-cible > 1){
        laCase.innerHTML = laCase.innerHTML + '&#8595&#8595';
    } else if (guessed-cible>0){
        laCase.innerHTML = laCase.innerHTML + '&#8595';
    } else if (guessed-cible < -1){
        laCase.innerHTML = laCase.innerHTML + '&#8593&#8593';
    } else if (guessed-cible < 0){
        laCase.innerHTML = laCase.innerHTML + '&#8593';
    };
};

modifStreakHTML = function(){
    //  console.log(streak);
    document.getElementById('streak').innerHTML = 'Streak : ' + streak.toString();
    document.getElementById('bestStreak').innerHTML = 'Best streak : ' + bestStreak.toString();
};


ajoutLigne = function(tableau, persoGuessed, cible){
    const container = document.getElementById('container');
    const validation = document.getElementById('Valider');
    const tableauParties = ["Nom", "Random", "Region", "Element", "Arme", "Version"];
    const longueurTableau = tableauParties.length;
    var persoGuessedInTab = false;

    for (const el of tableauGuessed){
        if (el==persoGuessed){
            persoGuessedInTab = true;
        }
    }

    if ((container.childElementCount < 6) && !(persoGuessedInTab)){
        /*Invalide le personnage pour le prochain guess */
        tableauGuessed.push(persoGuessed);

        /*Création de la nouvelle ligne*/
        const newLigne = document.createElement('div');
        newLigne.id = 'ligne' + container.childElementCount;
        newLigne.classList.add('ligne');
        newLigne.classList.add('ligneSpe');

        /*Case photo créée à part (toujours la même), à modifier + tard*/
        const newCasePhoto = document.createElement('div');
        newCasePhoto.id = 'boxPhoto' + container.childElementCount;
        newCasePhoto.classList.add('case');
        newCasePhoto.textContent = '?';
        newLigne.appendChild(newCasePhoto);

        /*Création des différentes cases de la ligne*/
        for (let i=0 ; i<longueurTableau ; i++){
            const newCase = document.createElement('div');
            newCase.id = 'box' + tableauParties[i] + container.childElementCount;
            newCase.classList.add('case');

            verif = function(indice){
                //console.log('On recommance');
                //console.log(cible);
                if (tableau[persoGuessed][indice] == tableau[cible][indice]){
                    newCase.classList.add('good');
                } else{
                    newCase.classList.add('wrong');
                }
            }
            var nvlIndice
            if (i<1){
                nvlIndice = i;
            } else if (i>1){
                nvlIndice = i+1;
            } else{
                if (aptitude){
                    nvlIndice = i;
                } else {
                    nvlIndice = i+1;
                }
            }
            newCase.textContent = tableau[persoGuessed][nvlIndice];
            verif(nvlIndice);
            if (i==longueurTableau-1){
                calculVersion(newCase, tableau[persoGuessed][longueurTableau], tableau[cible][longueurTableau])
            };
            newLigne.appendChild(newCase);
        };
        container.appendChild(newLigne);
        if (container.childElementCount === 6){
            validation.disabled = true;
            reset(tableau);
            streak = 0;
            modifStreakHTML();
        }
    };
};


reset = function(tableau){
    const btnSuivant = document.createElement('button');
    const validation = document.getElementById('Valider');
    const container = document.getElementById('container');
    const modifiable = document.getElementById('modifiable');
    const inputGuess = document.getElementById('Guess');

    btnSuivant.textContent = 'Reset';
    btnSuivant.id = 'Reset';
    btnSuivant.classList.add('bouton');
    validation.after(btnSuivant);
    modifiable.innerHTML = 'Le personnage à trouver était ' + tableau[nbRandom][0];

    btnSuivant.addEventListener('click', function(){
        nbRandom = Math.floor(Math.random()*(nbPersoTotal)+1);
        validation.disabled = false;
        for (let i=container.children.length-1 ; i>0 ; i -= 1){
            container.children[i].remove();
        }
        tableauGuessed = [];
        btnSuivant.remove();
        inputGuess.value = '';
        modifiable.innerHTML = '';
        remplirListeProp(tableau);
    })
};

remplirListeProp = function(tableau){
    const liste = document.getElementById('prop_noms');
    const inputGuess = document.getElementById('Guess');

    /*Pour supprimer ce qu'il y avait avant, avant de le remplacer par la nouvelle liste*/
    while (liste.firstChild){
        liste.removeChild(liste.firstChild);
    }
    for (let i=0 ; i<tableau.length ; i++) {
        if (tableau[i][0]!='NOM'){
            const input = document.createElement('input');
            input.type = 'Button';
            input.id = `nom${i}`;
            input.classList.add('propNom');
            input.value = tableau[i][0];
            if (liste.style.opacity==0){
                input.disabled = true;
            };
            liste.appendChild(input);
        };
    }

    /*Pour faire en sorte que N'IMPORTE QUAND, quand on clique sur un des buttons de proposition, il modifie la valeur de Guess*/
    for (const el of document.getElementsByClassName('propNom')){
        el.addEventListener('click', ()=>{
            console.log('Abracadabra');
            inputGuess.value = el.value;
        })
    };
};

suppIndiceListe = function(liste, indice){
    liste.splice(indice, 1);
    return liste;
}

updateProp = function(e, tableau){
    var nom = document.getElementById('Guess').value;
    const menuDeroulant = document.getElementById('prop_noms');
    var nvTableau = [...tableau];
    

    const taille = nvTableau.length;
    var tabTempo = [...nvTableau];
    var nbElementSupp = 0;
    for (i=0 ; i<taille ; i++){
        if (!(nvTableau[i][0].toUpperCase().includes(nom.toUpperCase()))){
            tabTempo = suppIndiceListe(tabTempo, i-nbElementSupp);
            nbElementSupp = nbElementSupp + 1;
        }
    }
    nvTableau = tabTempo;
    remplirListeProp(nvTableau);
}


loaded = function(){
    /*Les constantes du fichier HTML*/
    const inputGuess = document.getElementById('Guess');
    const modifiable = document.getElementById('modifiable');
    const validation = document.getElementById('Valider');
    const container = document.getElementById('container');
    const menuDeroulant = document.getElementById('prop_noms');

    /*Pour choper le Google Sheet en temps reel. Juste recuperer le txt brut en csv*/
    const urlGoogleSheets = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTO-XZspm2YPQx2wzcE9CCvAzLdSBmrWi5ikm7Z0LKPihm79bzQ0tur_DOadVq1vHmqNpR950un3mJP/pub?gid=0&single=true&output=csv";
    
    async function chargerDonnees(){
        try{
            const response = await fetch(urlGoogleSheets);
            const texteBrutCSV = await response.text();
            const tableauFinal = transformationTableauJS(texteBrutCSV);

            if (tableauFinal.length != nbPersoTotal+1){
                const difference = tableauFinal.length - (nbPersoTotal +1);
                document.getElementById('verifNbPerso').innerHTML = 'Il manque ' + difference+ ' personnage';
            }
            resteDuCode(tableauFinal);
        } catch (error){
            console.log('Erreur :', error);
        }
    };

    for (const i of document.getElementsByClassName('bouton')){
        i.addEventListener('click', function(){
            i.classList.add('clicked');
            setTimeout(() => {
                i.classList.remove('clicked');
            }, 300);
        })
    }
    
    /*Transformation en tableau pour JS*/
    transformationTableauJS = function(csv){
        const lignes = csv.split('\r\n');
        const tableauFinal = [];

        for (let i=0 ; i<lignes.length ; i++){ /*Ici pour intégrer ou pas la première ligne du tableau (noms catégories)*/
            const caseDeLaLigne = lignes[i].split(',');
            tableauFinal.push(caseDeLaLigne);
        }
        return tableauFinal
    }

    if (aptitude){
        document.getElementById('boxRandom').innerHTML = "Aptitude d'elevation";
    } else{
        document.getElementById('boxRandom').innerHTML = "Weekly Boss";
    }

    resteDuCode = function(tableau){
        function boutonValidation(){
            var nomValide = false;
            for (let i=1 ; i<tableau.length ; i++){ /*Ici aussi pour gérer répercutions sur tableau réel*/
                if (inputGuess.value.toUpperCase() == tableau[i][0].toUpperCase()){
                    nomValide = true;
                    ajoutLigne(tableau, i, nbRandom);
                    remplirListeProp(tableau);
                    if ((i===nbRandom) && !(container.childElementCount === 6)){
                        validation.disabled = true;
                        reset(tableau);
                        streak = streak+1;
                        if (streak>=bestStreak){
                            bestStreak=streak;
                        }
                        modifStreakHTML();
                    }
                }
            }
            if (nomValide){
                //modifiable.innerHTML = "C'est bon :)";
            } else {
                modifiable.innerHTML = 'Réécris bien fdp';
            }
        }
        validation.addEventListener("click", function(e){
            boutonValidation();
            e.target.blur();
            inputGuess.value = '';
        });
        document.addEventListener("keypress", function(e){
            if (e.code == "Enter" && !validation.disabled){
                boutonValidation();
                inputGuess.value = '';
            };
        });
        inputGuess.addEventListener('focus', ()=>{
            menuDeroulant.style.opacity = 1;
            setTimeout(()=>{
                for (i=0 ; i<menuDeroulant.children.length ; i++){
                    menuDeroulant.children[i].disabled = false;
                }
            },150);
        });
        inputGuess.addEventListener('focusout', ()=>{
            menuDeroulant.style.opacity = 0;
            setTimeout(()=>{
                for (i=0 ; i<menuDeroulant.children.length ; i++){
                    menuDeroulant.children[i].disabled = true;
                }
            },150);
        });
        inputGuess.addEventListener('keyup', (e)=>{
            updateProp(e,tableau)
        });
        console.log(tableau);
        remplirListeProp(tableau);
        /*for (const el of document.getElementsByClassName('propNom')){
            el.addEventListener('click', ()=>{
                console.log('Abracadabra');
                inputGuess.value = el.value;
            })
        };*/
    }

    

    chargerDonnees();
}
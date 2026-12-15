let taches = [
  { id: '1', texte: 'Réviser le HTML', faite: true },
  { id: '2', texte: 'Faire le TP', faite: false },
];

let filtre = 'toutes';

const formulaire = document.querySelector('#formulaire');
const saisie = document.querySelector('#saisie');
const liste = document.querySelector('#liste');
const vide = document.querySelector('#vide');
const compteur = document.querySelector('#compteur');
const boutonsFiltre = document.querySelectorAll('.filtre');

function afficher() {
  const visibles = taches.filter((t) => {
    if (filtre === 'actives') return !t.faite;
    if (filtre === 'terminees') return t.faite;
    return true;
  });

  liste.innerHTML = '';

  for (const t of visibles) {
    const li = document.createElement('li');
    li.className = t.faite ? 'tache faite' : 'tache';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.faite;
    checkbox.addEventListener('change', () => {
      t.faite = !t.faite;
      afficher();
    });

    const span = document.createElement('span');
    span.textContent = t.texte;

    const btnSupprimer = document.createElement('button');
    btnSupprimer.textContent = '✕';
    btnSupprimer.className = 'supprimer';
    btnSupprimer.setAttribute('aria-label', `Supprimer ${t.texte}`);
    btnSupprimer.addEventListener('click', () => {
      taches = taches.filter((item) => item.id !== t.id);
      afficher();
    });

    li.append(checkbox, span, btnSupprimer);
    liste.append(li);
  }

  const restantes = taches.filter((t) => !t.faite).length;
  compteur.textContent = `${restantes} tâche(s) restante(s)`;
  vide.hidden = visibles.length > 0;

  boutonsFiltre.forEach((btn) => {
    btn.classList.toggle('actif', btn.dataset.filtre === filtre);
  });
}

formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  const texte = saisie.value.trim();
  if (!texte) return;

  taches.push({ id: Date.now(), texte, faite: false });
  saisie.value = '';
  saisie.focus();
  afficher();
});

boutonsFiltre.forEach((btn) => {
  btn.addEventListener('click', () => {
    filtre = btn.dataset.filtre;
    afficher();
  });
});

document.querySelector('#effacer').addEventListener('click', () => {
  taches = taches.filter((t) => !t.faite);
  afficher();
});

afficher();
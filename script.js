'use strict';

const inventory = [];
const add = (path, group, status, purpose, kind = 'Java') => inventory.push({ path, group, status, purpose, kind });
const addMany = (base, group, status, entries, kind = 'Java') => entries.forEach(([file, purpose]) => add(`${base ? `${base}/` : ''}${file}`, group, status, purpose, kind));

addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro', 'Entrée & configuration', 'active', [
  ['App.java', 'Point d’entrée : traite les modes CLI, initialise le contexte et ouvre ClinicWindow sur l’EDT.'],
  ['config/ApplicationContext.java', 'Singleton d’assemblage actif : provider, schéma, repositories, services, contrôleur et fenêtre.'],
  ['config/ExternalConfiguration.java', 'Résout --config, propriété JVM, fichier voisin du JAR et surcharges CLINIC_DB_* sans embarquer les secrets.'],
  ['config/JdbcConnectionFactory.java', 'Fabrique JDBC de la génération initiale, conservée pour les anciens services à connexion partagée.']
]);
inventory.at(-1).status = 'legacy';

addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/domain', 'Domaine', 'legacy', [
  ['enums/GroupeSanguin.java', 'Énumération historique des groupes sanguins du dossier initial.'],
  ['enums/PrioriteAntecedent.java', 'Énumération historique de priorité d’un antécédent.'],
  ['enums/RoleType.java', 'Énumération historique des rôles ADMIN, MEDECIN et SECRETAIRE.'],
  ['enums/Sexe.java', 'Énumération historique de sexe utilisée par les formulaires patients.'],
  ['enums/TypeAntecedent.java', 'Énumération historique des catégories d’antécédents.'],
  ['patient/Antecedent.java', 'Entité historique d’un antécédent médical.'],
  ['patient/DossierMedical.java', 'Entité historique du dossier, avec actualisation de date de modification.'],
  ['patient/Patient.java', 'Entité historique comparable ; agrège dossier et antécédents.'],
  ['users/Admin.java', 'Spécialisation historique d’Utilisateur pour un administrateur.'],
  ['users/Medecin.java', 'Spécialisation historique de Staff pour un médecin.'],
  ['users/Role.java', 'Entité historique rôle et privilèges.'],
  ['users/Secretaire.java', 'Spécialisation historique de Staff pour une secrétaire.'],
  ['users/Staff.java', 'Base historique commune aux acteurs opérationnels.'],
  ['users/Utilisateur.java', 'Entité historique de compte et identité utilisateur.']
]);
add('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/domain/Money.java', 'Domaine', 'active', 'Valide et parse les montants BigDecimal à deux décimales ; interdit l’arithmétique monétaire en double.');

add('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/dto/clinic/ClinicDtos.java', 'DTO actifs', 'active', 'Contrats du workflow actif : commandes, projections par audience, états, rôles et codes d’erreur.', 'Java');
addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/dto', 'DTO historiques', 'legacy', [
  ['patient/mapper/PatientDtoMapper.java', 'Convertit les entités historiques patient, dossier et antécédent vers leurs DTO.'],
  ['patient/request/DossierMedicalUpdateRequest.java', 'Commande historique de modification du dossier médical.'],
  ['patient/request/PatientCreateRequest.java', 'Commande historique de création complète d’un patient.'],
  ['patient/request/PatientGroupField.java', 'Champs autorisés pour le regroupement patient historique.'],
  ['patient/request/PatientSortField.java', 'Liste blanche historique des tris patient.'],
  ['patient/request/PatientUpdateRequest.java', 'Commande historique de modification administrative.'],
  ['patient/request/SortDirection.java', 'Directions de tri admises par l’ancien module patient.'],
  ['patient/response/AntecedentDto.java', 'Projection historique d’un antécédent.'],
  ['patient/response/DossierMedicalDto.java', 'Projection historique du dossier médical.'],
  ['patient/response/PatientDetailsDto.java', 'Projection détaillée historique du patient.'],
  ['patient/response/PatientPageDto.java', 'Page historique de résultats patient.'],
  ['patient/response/PatientSummaryDto.java', 'Projection historique légère pour listes.'],
  ['security/authentication/AuthRequest.java', 'Commande historique de connexion.'],
  ['security/authentication/AuthResult.java', 'Résultat historique succès/échec avec erreurs par champ.'],
  ['security/authentication/PasswordChangeRequest.java', 'Commande historique de changement de mot de passe.'],
  ['security/authentication/UserPrincipal.java', 'Principal historique de session sans empreinte de mot de passe.'],
  ['security/authentication/UserProfileDto.java', 'Projection historique du profil connecté.'],
  ['security/authentication/UserProfileUpdateRequest.java', 'Commande historique de modification du profil.']
]);

addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/repository', 'Persistance active', 'active', [
  ['clinic/ClinicWorkflowRepository.java', 'Contrat complet de persistance du workflow actif, conçu pour recevoir la connexion transactionnelle.'],
  ['clinic/JdbcClinicRepository.java', 'Dépôt JDBC focalisé patient : recherche, création, modification et archivage avec projections sûres.'],
  ['clinic/WorkflowRepository.java', 'Implémentation JDBC du workflow : comptes, agenda, clinique, caisse, indicateurs et verrous.'],
  ['jdbc/ConnectionProvider.java', 'Abstraction d’ouverture d’une connexion par cas d’usage.'],
  ['jdbc/DriverManagerConnectionProvider.java', 'Ouvre des connexions DriverManager configurées avec délais et session UTC.'],
  ['jdbc/JdbcTransactions.java', 'Encadre les lectures/écritures READ COMMITTED avec commit et rollback explicites.'],
  ['jdbc/SchemaManager.java', 'Vérifie le schéma, initialise une base de démo autorisée et applique les migrations gardées.']
]);
addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/repository', 'Persistance historique', 'legacy', [
  ['api/CrudRepo.java', 'Contrat CRUD générique de la génération initiale.'],
  ['api/patient/AntecedentRepo.java', 'Contrat historique du référentiel d’antécédents.'],
  ['api/patient/DossierMedicalRepo.java', 'Contrat historique des dossiers médicaux.'],
  ['api/patient/PatientRepo.java', 'Contrat historique des patients.'],
  ['api/security/RoleRepo.java', 'Contrat historique rôles et privilèges.'],
  ['api/security/UserRepo.java', 'Contrat historique comptes utilisateurs.'],
  ['jdbc/JdbcUtil.java', 'Utilitaires historiques pour préparer/fermer des ressources et traduire les erreurs JDBC.'],
  ['jdbc/RowMappers.java', 'Mappeurs historiques ResultSet vers entités patient et sécurité.'],
  ['mySql/patient/AntecedentRepoImpl.java', 'Implémentation JDBC historique des antécédents et associations patient.'],
  ['mySql/patient/DossierMedicalRepoImpl.java', 'Implémentation JDBC historique du dossier médical.'],
  ['mySql/patient/PatientRepoImpl.java', 'Implémentation JDBC historique du CRUD patient.'],
  ['mySql/security/RoleRepoImpl.java', 'Implémentation JDBC historique des rôles, privilèges et affectations.'],
  ['mySql/security/UserRepoImpl.java', 'Implémentation JDBC historique des comptes et recherche par login.']
]);

addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/service/clinic', 'Services actifs', 'active', [
  ['api/AppointmentUseCases.java', 'Contrat de l’agenda : créneaux, statuts, arrivée et file d’attente.'],
  ['api/AuthUseCases.java', 'Contrat actif de session, profil, mots de passe, comptes et rôles.'],
  ['api/BillingUseCases.java', 'Contrat de facturation, encaissement, annulation et reçu.'],
  ['api/ClinicException.java', 'Erreur métier typée par ErrorCode, traduite proprement par le contrôleur.'],
  ['api/ClinicService.java', 'Façade unifiée exposée à l’interface pour tous les modules.'],
  ['api/ConsultationUseCases.java', 'Contrat clinique : brouillons, actes, clôture et historique autorisé.'],
  ['api/DashboardUseCases.java', 'Contrat des indicateurs bornés par période et permission.'],
  ['api/PatientUseCases.java', 'Contrat patient : pages, détail, création, modification et archivage.'],
  ['impl/AuthUseCasesImpl.java', 'Authentification BCrypt, session, permissions, comptes, rôles et garde du dernier admin.'],
  ['impl/ClinicServiceImpl.java', 'Façade métier : orchestre agenda, clinique, caisse et indicateurs, et délègue auth/patient.'],
  ['impl/DemoScenario.java', 'Crée puis vérifie un scénario reproductible de démonstration dans une base autorisée.'],
  ['impl/PatientUseCasesImpl.java', 'Règles actives patient : validation, dossier atomique, pages et archivage.']
]);
addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/service', 'Services historiques', 'legacy', [
  ['patient/api/AntecedentService.java', 'Contrat historique de gestion des antécédents.'],
  ['patient/api/DossierMedicalService.java', 'Contrat historique de lecture et modification du dossier.'],
  ['patient/api/PatientFormValidator.java', 'Contrat historique de validation des formulaires patient.'],
  ['patient/api/PatientRegistrationService.java', 'Contrat historique d’inscription transactionnelle complète.'],
  ['patient/api/PatientService.java', 'Contrat historique de recherche et CRUD patient.'],
  ['patient/impl/AntecedentServiceImpl.java', 'Service historique du référentiel et des associations.'],
  ['patient/impl/DossierMedicalServiceImpl.java', 'Service historique du dossier médical.'],
  ['patient/impl/PatientFormValidatorImpl.java', 'Validation historique des champs patient.'],
  ['patient/impl/PatientRegistrationServiceImpl.java', 'Création historique patient + dossier + antécédents en transaction.'],
  ['patient/impl/PatientServiceImpl.java', 'Recherche, tri, pagination et modifications de l’ancien module.'],
  ['security/authentication/api/AuthService.java', 'Contrat historique d’authentification et profil.'],
  ['security/authentication/api/LoginFormValidator.java', 'Contrat historique de validation de connexion.'],
  ['security/authentication/api/PasswordEncoder.java', 'Contrat historique d’encodage et vérification de mot de passe.'],
  ['security/authentication/impl/AuthServiceImpl.java', 'Service historique de session basé sur les anciens repositories.'],
  ['security/authentication/impl/BCryptPasswordEncoder.java', 'Adaptateur historique autour de jBCrypt.'],
  ['security/authentication/impl/LoginFormValidatorImpl.java', 'Validation historique du formulaire de connexion.'],
  ['shared/exception/ServiceException.java', 'Exception commune de la génération initiale.'],
  ['shared/transaction/JdbcTransactionManager.java', 'Gestionnaire de transaction historique autour d’une connexion partagée.'],
  ['shared/transaction/TransactionCallback.java', 'Callback historique exécuté dans JdbcTransactionManager.']
]);

addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro', 'Support historique', 'legacy', [
  ['shared/consoleLog/ConsoleLogger.java', 'Petit journaliseur console de la génération initiale.'],
  ['shared/RepositoryException.java', 'Exception historique traduisant les erreurs de repository.']
]);

addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/ui/modules/clinic', 'Interface active', 'active', [
  ['controller/ClinicController.java', 'Relie actions et vue, exécute les appels via SwingWorker et invalide les retours d’anciennes sessions.'],
  ['view/ClinicWindow.java', 'Fenêtre native principale : 12 écrans CardLayout, formulaires, tables, dialogues, reçu et impression.']
]);
addMany('CodeSource/DentalProAuth/src/main/java/ma/dentalPro/ui', 'Interface historique', 'legacy', [
  ['modules/authentication/controller/api/LoginController.java', 'Contrat historique du contrôleur de connexion.'],
  ['modules/authentication/controller/impl/LoginControllerImpl.java', 'Contrôleur historique reliant LoginUI et AuthService.'],
  ['modules/authentication/view/CurrentUserProfilePanel.java', 'Panneau historique du profil connecté.'],
  ['modules/authentication/view/LoginUI.java', 'Fenêtre historique de connexion.'],
  ['modules/authentication/view/PasswordChangeDialog.java', 'Dialogue historique de changement de mot de passe.'],
  ['modules/patient/controller/api/PatientController.java', 'Contrat historique du contrôleur patient.'],
  ['modules/patient/controller/impl/PatientControllerImpl.java', 'Contrôleur historique des vues patient.'],
  ['modules/patient/model/AntecedentTableModel.java', 'Modèle Swing historique de table d’antécédents.'],
  ['modules/patient/model/PatientTableModel.java', 'Modèle Swing historique de table patients.'],
  ['modules/patient/view/AntecedentFormDialog.java', 'Dialogue historique d’édition d’antécédent.'],
  ['modules/patient/view/AntecedentsView.java', 'Vue historique du référentiel d’antécédents.'],
  ['modules/patient/view/DossierMedicalFormDialog.java', 'Dialogue historique d’édition du dossier.'],
  ['modules/patient/view/MedicalRecordPanel.java', 'Panneau historique du dossier médical.'],
  ['modules/patient/view/PatientDetailsPanel.java', 'Panneau historique de détail patient.'],
  ['modules/patient/view/PatientFormPanel.java', 'Formulaire historique de création/modification patient.'],
  ['modules/patient/view/PatientsView.java', 'Vue historique de recherche et liste patients.'],
  ['modules/patient/view/PatientWorkspaceFrame.java', 'Fenêtre historique dédiée à l’espace patient.'],
  ['view/palette/alert/Alert.java', 'Composant réutilisable d’alerte Swing.'],
  ['view/palette/combos/CustomEnumComboBox.java', 'Combo Swing générique pour valeurs d’énumération.'],
  ['view/palette/fields/CustomDateField.java', 'Champ de date stylé de la palette initiale.'],
  ['view/palette/fields/CustomPasswordField.java', 'Champ mot de passe stylé de la palette initiale.'],
  ['view/palette/fields/CustomTextField.java', 'Champ texte stylé de la palette initiale.'],
  ['view/palette/fields/PasswordInputPanel.java', 'Composition historique de saisie de mot de passe.'],
  ['view/palette/icons/ToothLogoIcon.java', 'Icône vectorielle Java du logo dentaire.'],
  ['view/palette/layout/AppFooter.java', 'Pied de page Swing réutilisable.'],
  ['view/palette/layout/AppHeader.java', 'En-tête Swing réutilisable.'],
  ['view/palette/layout/AppSidebar.java', 'Barre latérale Swing principale de la palette.'],
  ['view/palette/layout/ContextSidebar.java', 'Barre latérale contextuelle de la palette.'],
  ['view/palette/table/DynamicDataTable.java', 'Table Swing générique stylée.'],
  ['view/palette/Theme.java', 'Constantes de thème de la palette historique.'],
  ['view/palette/utils/ImageTools.java', 'Utilitaires historiques de redimensionnement d’images.']
]);

addMany('CodeSource/DentalProAuth/src/test/java/ma/dentalPro', 'Tests & mesures', 'test', [
  ['ClinicGuiTest.java', 'Test Swing du rendu et des routes principales sur l’EDT.'],
  ['ClinicMySqlTest.java', 'Huit tests d’intégration réels : transactions, droits, verrous, caisse et persistance MySQL.'],
  ['ClinicRulesTest.java', 'Trois tests unitaires des règles pures et contrats métier.'],
  ['PerformanceProbe.java', 'Sonde manuelle bornée pour pages de 1 000 patients et requêtes sur 10 000 factures.']
]);

addMany('CodeSource/DentalProAuth/src/main/resources/db', 'SQL & migrations', 'active', [
  ['schema.sql', 'Schéma neuf MySQL 8.4 : tables, clés, contraintes, index et données structurelles sans DROP.'],
  ['reference.sql', 'Référentiel fonctionnel stable, notamment rôles et actes ; séparé des scénarios de démonstration.'],
  ['fixtures/demo.sql', 'Fixtures minimales de la démo locale, réservées aux bases *_demo ou *_test.'],
  ['fixtures/demo-clinic.sql', 'Jeu clinique complémentaire utilisé pour illustrer le workflow MVP.'],
  ['migrations/V2__clinic_mvp.sql', 'Migration additive du MVP : archivage, agenda, clinique, factures, paiements et réglages.'],
  ['migrations/V3__specialites.sql', 'Migration additive de spécialité utilisateur et registre schema_migrations.']
], 'SQL');
add('CodeSource/DentalProAuth/src/main/resources/db/legacy/schema-professeur.sql', 'SQL & migrations', 'legacy', 'Schéma original contenant des DROP ; référence historique, exclue du JAR et interdite sur une base à conserver.', 'SQL');

addMany('', 'Build & exécution', 'active', [
  ['pom.xml', 'POM agrégateur racine qui construit le module CodeSource/DentalProAuth.'],
  ['CodeSource/DentalProAuth/pom.xml', 'POM applicatif : Java, dépendances, compilation, tests, JAR ombré et profil JDK 21–26.'],
  ['mvnw', 'Wrapper Maven pour systèmes Unix.'],
  ['mvnw.cmd', 'Wrapper Maven pour Windows.'],
  ['start-demo.cmd', 'Lanceur Windows minimal qui délègue au script de préparation locale.'],
  ['scripts/start-local-demo.ps1', 'Télécharge/initialise MySQL natif local, construit, prépare la configuration et lance DentalPro.'],
  ['scripts/package-windows.ps1', 'Construit le JAR puis fabrique l’image Windows autonome avec jpackage.'],
  ['compose.yaml', 'Alternative MySQL 8.4 facultative, liée à localhost et alimentée par variables locales.']
], 'Outil');

addMany('', 'Documentation', 'doc', [
  ['MUST_READ.md', 'Référence de reprise complète : architecture réelle, règles, preuves, limites et commandes.'],
  ['README.md', 'Point d’entrée court du dépôt et renvoi vers le guide de reprise.'],
  ['docs/SOUTENANCE.md', 'Trame de soutenance, parcours de démonstration et intégration du livrable.'],
  ['docs/cas-utilisation.puml', 'Source PlantUML des acteurs, droits et cas d’utilisation.'],
  ['docs/parcours-global.mmd', 'Source Mermaid de la séquence fonctionnelle de bout en bout.'],
  ['Prompt_Codex_Cabinet_Medical_MVP.md', 'Cahier de travail textuel ayant cadré le MVP et ses invariants.'],
  ['CodeSource/DentalProAuth/src/main/resources/README.md', 'Documentation historique des modules Authentification et Patient.'],
  ['CodeSource/DentalProAuth/src/main/resources/assets/README.md', 'Convention des ressources graphiques facultatives.'],
  ['CodeSource/DentalProAuth/src/main/resources/assets/fonts/README.md', 'Emplacement documenté pour polices locales.'],
  ['CodeSource/DentalProAuth/src/main/resources/assets/media/README.md', 'Convention générale des médias locaux.'],
  ['CodeSource/DentalProAuth/src/main/resources/assets/media/audio/README.md', 'Convention des ressources audio.'],
  ['CodeSource/DentalProAuth/src/main/resources/assets/media/video/README.md', 'Convention des ressources vidéo.'],
  ['CodeSource/DentalProAuth/src/main/resources/assets/icons/lucide/LICENSE-LUCIDE.txt', 'Licence des icônes Lucide utilisées par le projet source.']
], 'Documentation');

add('CodeSource/DentalProAuth/src/main/resources/application.properties', 'Configuration', 'excluded', 'Nom de la configuration historique externe ; son contenu n’est pas reproduit et le POM l’exclut du JAR.', 'Configuration');

const titles = {
  'vue-ensemble': 'Comprendre DentalPro', choix: 'Justifier les choix techniques', explorateur: 'Explorer les sources',
  architecture: 'Lire l’architecture', donnees: 'Suivre les transactions', securite: 'Évaluer la sécurité',
  execution: 'Exécuter et vérifier', soutenance: 'Défendre le projet'
};

const tabs = [...document.querySelectorAll('[role="tab"][data-tab]')];
const panels = [...document.querySelectorAll('.tab-panel')];
function activateTab(id, focus = false) {
  tabs.forEach(tab => {
    const active = tab.dataset.tab === id;
    tab.setAttribute('aria-selected', active);
    tab.tabIndex = active ? 0 : -1;
    if (active && focus) tab.focus();
  });
  panels.forEach(panel => {
    const active = panel.id === id;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
  document.querySelector('#page-title').textContent = titles[id];
  document.querySelector('#nav-tabs').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
    activateTab(tabs[next].dataset.tab, true);
  });
});
document.querySelectorAll('.go-tab').forEach(button => button.addEventListener('click', () => activateTab(button.dataset.target)));
document.querySelector('.menu-toggle').addEventListener('click', event => {
  const nav = document.querySelector('#nav-tabs');
  nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', nav.classList.contains('open'));
});

const themeButton = document.querySelector('#theme-toggle');
const savedTheme = localStorage.getItem('dentalpro-guide-theme');
if (savedTheme === 'dark' || (!savedTheme && matchMedia('(prefers-color-scheme: dark)').matches)) document.body.classList.add('dark');
function updateThemeLabel() { themeButton.setAttribute('aria-label', document.body.classList.contains('dark') ? 'Activer le thème clair' : 'Activer le thème sombre'); }
updateThemeLabel();
themeButton.addEventListener('click', () => { document.body.classList.toggle('dark'); localStorage.setItem('dentalpro-guide-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); updateThemeLabel(); });

const flowContent = {
  view: ['01 — Interface', 'ClinicWindow collecte la saisie et affiche des projections adaptées au rôle.', 'La fenêtre utilise CardLayout pour les modules. Aucun SQL ni règle transactionnelle ne vit dans la vue ; les champs sensibles sont effacés après usage.'],
  controller: ['02 — Coordination', 'ClinicController traduit les actions et protège la réactivité Swing.', 'SwingWorker exécute le travail hors EDT ; les tickets de requête et l’epoch empêchent un ancien résultat de polluer une nouvelle session.'],
  service: ['03 — Métier', 'ClinicService applique droits, validations, états et limites transactionnelles.', 'L’utilisateur courant et ses rôles sont rechargés ; les auteurs sensibles ne viennent jamais des formulaires.'],
  repository: ['04 — Persistance', 'Les repositories portent le SQL préparé, les projections et les verrous.', 'Les colonnes de tri passent par une liste blanche. Une connexion distincte est ouverte par cas d’usage.'],
  db: ['05 — Stockage', 'MySQL garantit les relations, unicités et contrôles structurels.', 'FK restrictives, UNIQUE, CHECK, DECIMAL et index complètent les règles du service.']
};
document.querySelectorAll('.flow-node').forEach(node => node.addEventListener('click', () => {
  document.querySelectorAll('.flow-node').forEach(item => item.classList.toggle('selected', item === node));
  const [label, title, body] = flowContent[node.dataset.flow];
  document.querySelector('#flow-detail').innerHTML = `<span>${label}</span><strong>${title}</strong><p>${body}</p>`;
}));

const statusLabels = { active: 'actif', legacy: 'historique', test: 'test', doc: 'doc', excluded: 'externe' };
const filters = [
  ['all', 'Tout'], ['active', 'Actif'], ['legacy', 'Historique'], ['test', 'Tests'], ['doc', 'Docs']
];
const filterRoot = document.querySelector('#file-filters');
let activeFilter = 'all';
filters.forEach(([value, label], index) => {
  const button = document.createElement('button');
  button.type = 'button'; button.textContent = label; button.dataset.filter = value;
  button.classList.toggle('active', index === 0);
  button.addEventListener('click', () => { activeFilter = value; filterRoot.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === button)); renderTree(); });
  filterRoot.append(button);
});

function iconFor(item) { return item.kind === 'Java' ? 'J' : item.kind === 'SQL' ? 'S' : item.kind === 'Documentation' ? 'D' : item.kind === 'Configuration' ? 'C' : '◆'; }
function selectFile(item, button) {
  document.querySelectorAll('.file-button').forEach(b => b.classList.toggle('active', b === button));
  const statusText = item.status === 'legacy' ? 'Conservé, non assemblé au démarrage actif' : item.status === 'active' ? 'Dans le chemin actif ou la livraison' : item.status === 'test' ? 'Vérification / mesure' : item.status === 'excluded' ? 'Nom seulement, contenu non publié' : 'Documentation du projet';
  document.querySelector('#file-inspector').innerHTML = `<span class="inspector-type">${item.kind} · ${statusLabels[item.status]}</span><h3>${item.path}</h3><p>${item.purpose}</p><dl><dt>Groupe</dt><dd>${item.group}</dd><dt>Statut</dt><dd>${statusText}</dd><dt>Instantané</dt><dd>02/12/2026</dd></dl><p class="path-note">Chemin relatif au dépôt source. Le fichier n’est pas intégré à ce guide statique et ce libellé n’est pas un lien cassé.</p>`;
}
function renderTree() {
  const term = document.querySelector('#file-search').value.trim().toLocaleLowerCase('fr');
  const shown = inventory.filter(item => (activeFilter === 'all' || item.status === activeFilter) && (!term || `${item.path} ${item.group} ${item.purpose}`.toLocaleLowerCase('fr').includes(term)));
  const root = document.querySelector('#file-tree'); root.replaceChildren();
  const tree = { folders: new Map(), files: [] };
  shown.forEach(item => {
    const parts = item.path.split('/'); const filename = parts.pop(); let node = tree;
    parts.forEach(part => { if (!node.folders.has(part)) node.folders.set(part, { folders: new Map(), files: [] }); node = node.folders.get(part); });
    node.files.push({ ...item, filename });
  });
  const leafCount = node => node.files.length + [...node.folders.values()].reduce((sum, child) => sum + leafCount(child), 0);
  function appendNode(node, container, depth = 0) {
    [...node.folders.entries()].sort(([a], [b]) => a.localeCompare(b)).forEach(([name, child]) => {
      const details = document.createElement('details'); details.className = 'tree-group'; details.open = depth < 2 || Boolean(term);
      const summary = document.createElement('summary'); summary.innerHTML = `<span class="folder-icon" aria-hidden="true">▸</span>${name} <em>${leafCount(child)}</em>`; details.append(summary);
      const children = document.createElement('div'); children.className = 'tree-children'; appendNode(child, children, depth + 1); details.append(children); container.append(details);
    });
    [...node.files].sort((a, b) => a.filename.localeCompare(b.filename)).forEach(item => {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'file-button';
      button.innerHTML = `<span class="file-icon">${iconFor(item)}</span><span>${item.filename}</span><span class="file-status ${item.status}">${statusLabels[item.status]}</span>`;
      button.addEventListener('click', () => selectFile(item, button)); container.append(button);
    });
  }
  appendNode(tree, root);
  if (!shown.length) root.innerHTML = '<p class="empty">Aucun fichier ne correspond à cette recherche.</p>';
  document.querySelector('#file-count').textContent = `${shown.length} / ${inventory.length} fichiers`;
}
document.querySelector('#file-search').addEventListener('input', renderTree);
document.querySelector('#expand-all').addEventListener('click', event => {
  const groups = [...document.querySelectorAll('.tree-group')]; const shouldOpen = groups.some(group => !group.open);
  groups.forEach(group => { group.open = shouldOpen; }); event.currentTarget.textContent = shouldOpen ? 'Tout replier' : 'Tout déplier';
});
renderTree();

const transactions = {
  patient: { steps: [['1', 'Valider', 'Champs et droits'], ['2', 'Ouvrir', 'Une connexion'], ['3', 'Insérer fiche', 'Patient'], ['4', 'Insérer dossier', 'Relation 1–1'], ['5', 'Commit', 'Ou rollback total']], note: 'Invariant : un patient créé possède son dossier. L’échec du dossier annule la fiche.' },
  agenda: { steps: [['1', 'Verrou patient', 'Refus si archivé'], ['2', 'Verrou médecin', 'Ordre par identifiant'], ['3', 'Relire agenda', 'Sous transaction'], ['4', 'Tester overlap', 'Bornes strictes'], ['5', 'Créer', 'Créneaux adjacents permis']], note: 'Chevauchement : début_existant < fin_demandée ET fin_existante > début_demandé.' },
  consultation: { steps: [['1', 'Contrôler auteur', 'Médecin actif'], ['2', 'Verrouiller', 'RDV + consultation'], ['3', 'Ajouter actes', 'Prix et libellé figés'], ['4', 'Valider', 'Brouillon → validée'], ['5', 'Terminer RDV', 'Même transaction']], note: 'Seul l’auteur modifie son brouillon. La clôture rend les instantanés facturables immuables.' },
  paiement: { steps: [['1', 'Verrou facture', 'État validé'], ['2', 'Recalculer reste', 'Après verrou'], ['3', 'Vérifier UUID', 'Idempotence'], ['4', 'Insérer', 'Montant ≤ reste'], ['5', 'Commit', 'Ou conflit/rollback']], note: 'Même UUID et mêmes données : même résultat. UUID réutilisé différemment : conflit.' }
};
function showTransaction(key) {
  document.querySelectorAll('.transaction-tabs button').forEach(button => button.setAttribute('aria-selected', button.dataset.tx === key));
  const tx = transactions[key];
  document.querySelector('#transaction-view').innerHTML = `<div class="tx-flow">${tx.steps.map(([n, title, text]) => `<div class="tx-step"><span>${n}</span><b>${title}</b><small>${text}</small></div>`).join('')}</div><p class="tx-note">${tx.note}</p>`;
}
document.querySelectorAll('.transaction-tabs button').forEach(button => button.addEventListener('click', () => showTransaction(button.dataset.tx)));
showTransaction('patient');

document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = 'Copié'; }
  catch { button.textContent = 'Sélectionnez'; }
  setTimeout(() => { button.textContent = 'Copier'; }, 1500);
}));

const qaSearch = document.querySelector('#qa-search');
qaSearch.addEventListener('input', () => {
  const term = qaSearch.value.toLocaleLowerCase('fr');
  document.querySelectorAll('#qa-list details').forEach(item => { item.hidden = term && !`${item.textContent} ${item.dataset.keywords}`.toLocaleLowerCase('fr').includes(term); });
});
document.querySelector('#open-qa').addEventListener('click', event => {
  const visible = [...document.querySelectorAll('#qa-list details:not([hidden])')]; const open = visible.some(item => !item.open);
  visible.forEach(item => { item.open = open; }); event.currentTarget.textContent = open ? 'Tout fermer' : 'Tout ouvrir';
});
document.querySelectorAll('#glossary-list button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('#glossary-list button').forEach(item => item.classList.toggle('active', item === button));
  document.querySelector('#glossary-definition').innerHTML = `<strong>${button.textContent}</strong> — ${button.dataset.definition}`;
}));

const hash = location.hash.slice(1);
if (titles[hash]) activateTab(hash);

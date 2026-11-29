export const links={github:'https://github.com/HassanBarka',linkedin:'https://www.linkedin.com/in/hassan-barka-bichara/',email:'barka-bichara.hassan@ens.uvsq.fr'};
export const experiences=[
{company:'Oratio Technologies',date:'02/2025 – 07/2025',place:'Tunis, Tunisie',role:['Stage PFE — Data Engineer','Final-year internship — Data Engineer'],desc:['Architecture cloud scalable sur Azure, pipeline ETL automatisé, modélisation des textes juridiques et module RAG pour la recherche sémantique.','Scalable Azure cloud architecture, automated ETL, legal document modeling and a RAG module for semantic search.'],tech:['Azure','Python','MongoDB','Cosmos DB','Vector DB','RAG','GPT-4o']},
{company:'AvinyaBuild',date:'02/2025 – 04/2025',place:'Remote',role:['Stage à temps partiel — Cloud & Data Engineering','Part-time internship — Cloud & Data Engineering'],desc:['Déploiement de services AWS, infrastructure as code avec Terraform et Ansible, pipelines CI/CD, logging et monitoring.','AWS service deployment, infrastructure as code with Terraform and Ansible, CI/CD pipelines, logging and monitoring.'],tech:['AWS','EC2','Lambda','RDS','S3','Terraform','Ansible','FastAPI']},
{company:'Fondation Djagora',date:'06/2024 – 08/2024',place:'Sfax, Tunisie',role:['Stage de perfectionnement — IA & Data','Internship — AI & Data'],desc:['Système de recommandation d’offres d’emploi, collecte automatisée et extraction de compétences des candidats par NLP et OCR.','Job recommendation system, automated job collection and candidate skill extraction using NLP and OCR.'],tech:['Python','Airflow','Selenium','BeautifulSoup','PostgreSQL','YOLOv8','Streamlit']},
{company:'DK Soft',date:'02/2022 – 06/2022',place:'Sfax, Tunisie',role:['Stage PFE — Big Data','Final-year internship — Big Data'],desc:['Architecture Big Data hautement disponible, cluster Proxmox et automatisation de la configuration des composants avec Ansible.','Highly available Big Data architecture, Proxmox cluster and automated component configuration with Ansible.'],tech:['Hadoop','HBase','Spark','ZooKeeper','Proxmox','Ansible','Linux']}
];
export const projects=[
{title:'Real-time Data Pipeline',cat:'Data',type:'Academic',desc:['Pipeline de collecte et de traitement en temps réel dans un environnement Docker.','Real-time ingestion and processing pipeline in a Docker environment.'],tech:['Kafka','Spark','Airflow','Cassandra','PostgreSQL','Docker'],flow:['Sources','Kafka','Spark','Cassandra / PostgreSQL']},
{title:'Legal RAG Platform',cat:'AI',type:'Oratio Technologies',desc:experiences[0].desc,tech:experiences[0].tech,flow:['Documents','ETL','Vector DB','Azure OpenAI']},
{title:'Drought Prediction — MLOps',cat:'AI',type:'Academic',desc:['Prédiction de la sécheresse, ingénierie des features, suivi des expériences, versioning et déploiement.','Drought prediction, feature engineering, experiment tracking, versioning and deployment.'],tech:['Python','MLflow','DagsHub'],flow:['Data','Features','ML model','MLflow']},
{title:'Cloud Infrastructure Automation',cat:'Cloud',type:'AvinyaBuild',desc:experiences[1].desc,tech:experiences[1].tech,flow:['IaC','Terraform','AWS','Monitoring']},
{title:'Intelligent Job Recommendation',cat:'AI',type:'Fondation Djagora',desc:experiences[2].desc,tech:experiences[2].tech,flow:['Job offers','ETL','NLP / OCR','Matching']},
{title:'High Availability Big Data',cat:'Data',type:'DK Soft',desc:experiences[3].desc,tech:experiences[3].tech,flow:['Ansible','Proxmox','Hadoop HA','Spark / HBase']}
];
export const skills=[['Data & Big Data',['ETL','Apache Spark','Kafka','Airflow','Hadoop','HBase','Cassandra','PostgreSQL','MongoDB']],['Cloud & DevOps',['Azure','AWS','Docker','Terraform','Ansible','CI/CD','Proxmox','Linux','Git']],['AI & MLOps',['Machine Learning','Deep Learning','NLP','RAG','TensorFlow','PyTorch','MLflow','DagsHub']],['Languages & BI',['Python','SQL','Java','Scala','Power BI','Streamlit']]];
export const education=[{date:'09/2026 – présent',title:['Master 2 — DataScale','Master 2 — DataScale'],school:'Université Paris-Saclay / UVSQ',desc:['Gestion des données et extraction de connaissances à large échelle','Large-scale data management and knowledge extraction']},{date:'09/2022 – 09/2025',title:['Diplôme d’ingénieur','Engineering degree'],school:'ENET’Com · Sfax',desc:['Ingénierie des données et systèmes décisionnels','Data engineering and decision-making systems']},{date:'09/2019 – 06/2022',title:['Licence — Génie logiciel et systèmes d’information','Bachelor’s — Software Engineering and Information Systems'],school:'Université de Sfax · Tunisie',desc:['Mention Très Bien','Very Good distinction']}];
export const grades=[['2019–20',13.26,'2 / 72'],['2020–21',15.38,'1 / 55'],['2021–22',16.60,'1 / 42'],['2022–23',14.71,'4 / 53'],['2023–24',15.05,'6 / 56'],['2024–25',15.54,'']];
export const certifications = [
 ['Introduction to Data Engineering','Coursera','2024-03','data'],
 ['Introduction to MongoDB','Coursera','2024-02','db'],
 ['ETL in Python','DataCamp','2023-06','data'],
 ['Introduction to Importing Data in Python','DataCamp','2023-06','data'],
 ['Python-Introduction to Data Science and Machine learning A-Z','Udemy','2023-06','ai'],
 ['Introduction to Data Science in Python','DataCamp','2023-03','ai'],
 ['Introduction to Python','DataCamp','2023-03','code'],
 ['Python for Data Science and AI','Coursera','2021-10','ai'],
 ['Python for Absolute Beginners','Udemy','2021-04','code'],
 ['The complete Sql Bootcamp 2021: from zero to hero','Udemy','2021-04','db']
].map(([title,issuer,date,category])=>({title,issuer,date,category}));

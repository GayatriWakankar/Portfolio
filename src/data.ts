// All page content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Gayatri Wakankar',
  email: 'wakankargayatri2002@gmail.com',
  phone: '+91 77988 31838',
  phoneHref: 'tel:+917798831838',
  whatsapp: 'https://wa.me/917798831838',
  location: 'Maharashtra, India',
  linkedin: 'https://www.linkedin.com/in/gayatri-wakankar-21aa94280/',
  github: 'https://github.com/GayatriWakankar',
  resume: '/Gayatri-Wakankar-Resume.pdf',
}

export const nav = [
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  paragraphs: [
    'Fresher data analyst with internship experience on an HR analytics project in Azure: gathering requirements with stakeholders, building pipelines in Azure Data Factory, a Microsoft Fabric proof of concept, writing SQL transformations, unit testing and creating Power BI reports.',
    'Passionate about transforming data into actionable business insights.',
  ],
  keySkills: [
    'Writing SQL to clean, transform and report on data',
    'Building ingestion pipelines in Azure Data Factory',
    'Creating Power BI reports with DAX and Row Level Security',
    'Data cleaning, EDA and KPI tracking with Python and Excel',
    'Managing code with Git and Azure DevOps',
  ],
}

export const internship = {
  role: 'Data Analyst Intern',
  company: 'Skillected',
  place: 'Pune',
  dates: '10 January – 10 July 2026',
  project: 'People & Talent Platform (P360), Employee Management Module',
  stack: [
    'Azure Data Factory',
    'Azure SQL',
    'SQL',
    'Power BI',
    'DAX',
    'Azure DevOps',
    'Microsoft Fabric (POC)',
  ],
  phases: [
    {
      title: 'Understanding the need',
      points: [
        'Took part in requirement gathering sessions with HR business stakeholders, studied the BRDs to understand reporting needs, and got doubts clarified directly with the business.',
        'Identified gaps and missing details in requirements, discussed them with the team lead and stakeholders, and helped close them before development started.',
        'Helped prepare project documentation: requirement notes, KPI definitions, data dictionary and source-to-target mapping.',
      ],
    },
    {
      title: 'Building the pipeline',
      points: [
        'Followed the data model set by the solution architect, a star schema on a Medallion (Bronze, Silver, Gold) architecture, and built assigned tasks to that design.',
        'Created ingestion pipelines in Azure Data Factory to load CSV and JSON files from Blob Storage into the Bronze layer, using Linked Services, Copy, ForEach and parameterised datasets.',
        'Wrote SQL transformation scripts to clean, standardise and load data from Bronze to Silver and Gold, including SCD Type 2 handling for employee history.',
        'Configured pipeline dependencies and schedule triggers for nightly loads; monitored runs and re-ran or escalated failed activities.',
      ],
    },
    {
      title: 'Testing and review',
      points: [
        'Performed unit testing (row counts, null and duplicate checks, source-to-target reconciliation) and fixed bugs raised in testing and code reviews.',
        'Managed SQL scripts and pipeline code in Azure DevOps Repos (Git) with feature branches, commits and pull requests reviewed by the lead; tracked tasks on Azure Boards.',
        'Attended daily stand-ups and sprint reviews in an Agile setup and gave regular status updates to the lead.',
      ],
    },
    {
      title: 'Reporting and what comes next',
      points: [
        'Developed Power BI reports with DAX measures and Row Level Security on the Gold layer, following the BRD and wireframes shared by the BI lead.',
        'Built a proof of concept on Microsoft Fabric, recreating sample ingestion pipelines and a Warehouse layer to help the team evaluate a future migration from ADF.',
      ],
    },
  ],
}

export const project = {
  title: 'ERP Attendance Management System: analytics layer',
  year: '2024',
  stack: ['Python', 'MySQL', 'Power BI', 'Pandas', 'Excel'],
  points: [
    'Designed the SQL schema for employee attendance, leave and shift management data.',
    'Developed complex SQL queries using joins, GROUP BY, aggregations, subqueries and window functions for workforce reporting.',
    'Built Power BI dashboards to visualise attendance trends, department-wise leave and monthly absenteeism.',
    'Automated data extraction from MySQL into Pandas DataFrames and generated CSV and Excel reports for HR.',
    'Performed time-series analysis to identify peak absenteeism periods and support workforce planning decisions.',
  ],
}

export const skills = [
  { group: 'Programming and databases', items: ['Python', 'SQL (T-SQL, MySQL)', 'Azure SQL Database', 'SQLite'] },
  {
    group: 'Data analysis',
    items: ['Pandas', 'NumPy', 'EDA', 'Data cleaning', 'Data quality checks', 'Statistical analysis', 'Query optimization'],
  },
  {
    group: 'Visualization and BI',
    items: ['Power BI', 'DAX', 'Row Level Security', 'Excel', 'Matplotlib', 'Seaborn', 'KPI tracking', 'Dashboard development', 'Reporting'],
  },
  {
    group: 'Cloud and data engineering',
    items: ['Azure Data Factory', 'Azure SQL Database', 'Azure Blob Storage', 'Microsoft Fabric (POC)', 'Schedule triggers'],
  },
  {
    group: 'Concepts',
    items: ['Medallion architecture', 'Star schema', 'Fact and dimension tables', 'SCD Type 2', 'ETL/ELT', 'Unit testing', 'Agile'],
  },
  { group: 'Machine learning', items: ['Scikit-learn', 'Supervised learning', 'Unsupervised learning'] },
  {
    group: 'Tools and version control',
    items: ['Azure DevOps (Repos, Boards)', 'Git', 'SSMS', 'Jupyter Notebook', 'Visual Studio Code'],
  },
]

export const education = [
  {
    title: 'Graduation (Computer Science)',
    degree: 'Bachelor’s in Computer Science and Engineering, specialization in Data Science',
    school: 'Shreeyash College of Engineering and Technology',
    place: 'Chh. Sambhajinagar, Maharashtra',
    dates: 'July 2023 – July 2026',
    score: '8.5',
    scoreLabel: 'CGPA',
  },
  {
    title: 'Diploma (Computer Engineering)',
    degree: 'Diploma in Computer Engineering',
    school: 'Government College, Beed',
    place: 'Beed, Maharashtra',
    dates: 'June 2021 – June 2023',
    score: '76.74%',
    scoreLabel: 'Percentage',
  },
  {
    title: 'HSC (Class XII)',
    degreeLabel: 'Course',
    degree: 'Higher Secondary Certificate (HSC)',
    schoolLabel: 'School and college',
    school: 'Lonar Central Public School and College',
    place: 'Lonar, Maharashtra',
    dates: 'February 2020',
    score: '81.24%',
    scoreLabel: 'Percentage',
  },
  {
    title: 'SSC (Class X)',
    degreeLabel: 'Course',
    degree: 'Secondary School Certificate (SSC)',
    schoolLabel: 'School',
    school: 'Madyamik Vidyala Deonandra',
    place: 'Pathri, Maharashtra',
    dates: 'March 2018',
    score: '76%',
    scoreLabel: 'Percentage',
  },
]

export const certifications = [
  { name: 'Python Programming', issuer: 'Microsoft Skill Up' },
  { name: 'Power BI', issuer: 'Microsoft Skill Up' },
]

// Invented sample data for the interactive HR report: one entry per month of 2025.
export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const departments = [
  { name: 'Engineering', opening: 62, joined: [2, 1, 3, 2, 0, 1, 4, 2, 1, 3, 1, 0], left: [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1] },
  { name: 'Sales', opening: 48, joined: [1, 2, 0, 3, 1, 1, 0, 1, 2, 0, 1, 0], left: [1, 0, 2, 1, 1, 2, 1, 1, 3, 1, 1, 2] },
  { name: 'Operations', opening: 40, joined: [1, 0, 1, 1, 2, 0, 1, 0, 1, 2, 0, 1], left: [0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0] },
  { name: 'Finance', opening: 22, joined: [0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0], left: [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0] },
  { name: 'Human Resources', opening: 14, joined: [0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0], left: [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0] },
]

export const measures = {
  headcount: `Headcount =
VAR AsOf = MAX ( dim_date[date] )
RETURN
    CALCULATE (
        DISTINCTCOUNT ( dim_employee[emp_id] ),
        dim_employee[valid_from] <= AsOf,
        dim_employee[valid_to] >= AsOf
    )`,
  joiners: `Joiners =
CALCULATE (
    COUNTROWS ( fact_movement ),
    fact_movement[type] = "Join"
)`,
  leavers: `Leavers =
CALCULATE (
    COUNTROWS ( fact_movement ),
    fact_movement[type] = "Leave"
)`,
  attrition: `Attrition Rate =
DIVIDE (
    [Leavers],
    AVERAGEX (
        VALUES ( dim_date[year_month] ),
        [Headcount]
    )
)`,
}

export const dashboardProject = {
  title: 'HR Analytics Dashboard',
  stack: ['Power BI', 'Python', 'SQL'],
  points: [
    'Created a three-page interactive Power BI dashboard: HR overview, attrition analysis, and salary and experience.',
    'Tracked headcount, attrition count and rate, average age, monthly income, years at company and job satisfaction.',
    'Analysed attrition by job role, age group, overtime, job satisfaction, education, salary slab and years at company.',
    'Compared average income and attrition across job roles and departments, with department and gender filters.',
  ],
}

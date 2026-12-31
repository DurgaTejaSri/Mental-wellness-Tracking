create database jntu;
use jntu;
create table students(ID VARCHAR(255) PRIMARY KEY,NAME CHAR(50),COURSE CHAR(50));
CREATE TABLE COURSES(COURSEID VARCHAR(255),BRANCH CHAR(50));
INSERT INTO  COURSES VALUES("CO1","AIML"),("CO2","DS"),("CO3","C++");
SELECT * FROM COURSES;
DROP TABLE IF EXISTS COURSES;
CREATE TABLE COURSES(COURSEID VARCHAR(255),BRANCH CHAR(50));
ALTER TABLE COURSES ADD COLUMN PROFESSOR CHAR(50);
ALTER TABLE COURSES MODIFY BRANCH VARCHAR(255); 
ALTER TABLE COURSES DROP PROFESSOR;
ALTER TABLE COURSES RENAME COLUMN BRANCH TO COURSE;
DROP TABLE COURSES;
CREATE TABLE COURSES(COURSEID VARCHAR(255),BRANCH CHAR(50));
DROP TABLE IF EXISTS COURSES;
CREATE TABLE COURSES(COURSEID VARCHAR(255),BRANCH CHAR(50));
TRUNCATE TABLE COURSES;
INSERT INTO STUDENTS VALUES('101','UDAY','CSE'),
('102','BHANU','CSE'),('103','SIVA','AIML');
SELECT * FROM STUDENTS;
UPDATE STUDENTS SET COURSE="AIML" WHERE ID="101";
DELETE FROM students WHERE ID=103;
select * from mysql.user;
create user TEJASRI@LOCALHOST IDENTIFIED BY '1234567890';
GRANT ALL privileges ON *.* TO TEJASRI@LOCALHOST;
GRANT ALL privileges ON JNTU.STUDENTS TO TEJASRI@LOCALHOST; 
REVOKE ALL privileges ON *.* FROM  TEJASRI@LOCALHOST; 
UPDATE STUDENTS SET COURSE="ECE" WHERE ID=102; 
DROP TABLE STUDENTS;
CREATE TABLE EXAMS(ID VARCHAR(50),EXAM CHAR(50),FEE INT);
INSERT INTO EXAMS VALUES("J941","REG",810);
COMMIT;
select * FROM EXAMS;
START TRANSACTION;
INSERT INTO EXAMS VALUES("J970","REG",810);
COMMIT;
START TRANSACTION;
INSERT INTO EXAMS VALUES("J977","REG",810);
ROLLBACK;
START TRANSACTION;
INSERT INTO EXAMS VALUES("J000","REG",810);
SAVEPOINT A;
INSERT INTO EXAMS VALUES("J000","SUP1",410);
SAVEPOINT B;
INSERT INTO EXAMS VALUES("J000","SUP2",0);
SAVEPOINT C;
rollback TO B;
COMMIT; 
TRUNCATE TABLE EXAMS;

create table employee(emp_Id varchar(20) PRIMARY KEY,emp_name char(20),Salary Int);
select * from employee;
INSERT INTO EMPLOYEE VALUES('J091','DHANA',20000),('JO12','RAJA',30000),('J031','VENU','40000');
ALTER TABLE EMPLOYEE ADD COLUMN EMP_ROOM int;
UPDATE EMPLOYEE SET SALARY=50000 WHERE emp_Id='JO91'; 
DROP TABLE EMPLOYEE;
create table employee(emp_Id varchar(20) PRIMARY KEY,emp_name char(20),Salary Int);
INSERT INTO EMPLOYEE VALUES('J091','DHANA',20000),('JO12','RAJA',30000),('J031','VENU','40000');
UPDATE EMPLOYEE SET SALARY=500000 WHERE EMP_ID='J091';
DELETE FROM EMPLOYEE WHERE EMP_ID='JO12';
CREATE TABLE USERES(USER_ID INT PRIMARY KEY,USERNAME VARCHAR(50));
DROP TABLE USERES;
SELECT database();
USE COMPANY;
SHOW TABLES;
CREATE TABLE USERS(USER_ID INT PRIMARY KEY,USERNAME VARCHAR(50));
INSERT INTO USERS VALUES(1,'RAMESH'),(2,'RIYA'),('3','AKILA');
SELECT * FROM USERS;
SELECT * FROM USER_PROFILES;
CREATE TABLE USER_PROFILES(PROFILE_ID INT PRIMARY KEY,
USER_ID INT UNIQUE,
PROFILE_DATA VARCHAR(255),
foreign key (USER_ID) references USERS(USER_ID));
UPDATE USER_PROFILES SET PROFILE_DATA='KLU' WHERE PROFILE_ID=2; 
INSERT INTO USER_PROFILES VALUES(01,1,'XYZ'),(02,2,'ABC'),(03,3,'KLM');
CREATE TABLE DEPARTMENTS(DEPARTMENT_ID INT PRIMARY KEY,DEPARTMENT_NAME VARCHAR(50));
SELECT * FROM DEPARTMENTS; 
SELECT * FROM employees;
create table EMPLOYEES(EMPLOYEE_ID INT PRIMARY KEY, EMPLOYEE_NAME VARCHAR(50),DEPARTMENT_ID INT,foreign key (DEPARTMENT_ID) references DEPARTMENTS(DEPARTMENT_ID));
CREATE TABLE STUDENTS(
STUDENT_ID INT primary KEY,
STUDENT_NAME VARCHAR(50));
select * FROM STUDENTS;
SELECT * FROM COURSE;
SHOW TABLES;
INSERT INTO STUDENTS VALUES(4,'ALICE'),(4,'BOB'),(5,'CHARLIE');
CREATE TABLE COURSE(COURSE_ID INT PRIMARY KEY,COURSE_NAME VARCHAR(50));
CREATE TABLE STUDENT_COURSES(STUDENT_ID INT,COURSE_ID INT,PRIMARY KEY(STUDENT_ID,COURSE_ID),
foreign key(STUDENT_ID) REFERENCES STUDENTS(STUDENT_ID),
foreign key(COURSE_ID) REFERENCES COURSE(COURSE_ID));
SELECT * FROM STUDENT_COURSES;
CREATE TABLE TEACHERS( TEACHER_ID INT PRIMARY KEY,FIRST_NAME VARCHAR(255),LAST_NAME VARCHAR(255));
SELECT * FROM TEACHERS;
CREATE TABLE COURSES(
COURSE_ID INT PRIMARY KEY,
COURSE_NAME VARCHAR(255),
TEACHER_ID INT,
foreign key (TEACHER_ID) REFERENCES TEACHERS(TEACHER_ID));
SELECT * FROM COURSES;


SELECT CURRENT_DATE AS OnlyDate, NOW() AS TimestampWithZone;
create database instagram;
use instagram;
create table accounts3(username varchar(20),firstname varchar(20),posts int,country varchar(20));
insert into accounts3 values('vishnu123','vaishu sri nedi',25,'india'),('_JOHN123','JOHN',50,'US');
select * from accounts3 where posts=25
UNION
select * from accounts3 where posts=50;

DESCRIBE accounts3;
CREATE TABLE ACCOUNT4(USERNAME VARCHAR(50),
LIKES INT,COMMENTS INT);
INSERT INTO ACCOUNT4 VALUES('UDAY_123',66,44),('UDAY_123',24,77),('RAJU_24',72,99);
SELECT * FROM ACCOUNT4;
CREATE TABLE LIKES(USERNAME VARCHAR(50),LIKES INT,
COMMENTS INT);
INSERT INTO LIKES VALUES('_UDAY888',689,99),('_RAJESH',69,96);
SELECT * FROM ACCOUNT4
UNION ALL
SELECT * FROM LIKES;
CREATE TABLE ACCOUNTS6(USERNAME VARCHAR(50),FIRST_NAME VARCHAR(50));
INSERT INTO ACCOUNTS6 VALUES('UDAY12','UDAY'),('RAJ29','RAJ'),('SHIVA56','SHIVA');
SELECT * FROM ACCOUNTS6;
CREATE  TABLE LIKES1(USERNAME VARCHAR(50),
FIRSTNAME VARCHAR(50));
INSERT INTO LIKES1 VALUES('RAJ29','RAJ'),
('MIKE2','MIKE');
SELECT * FROM ACCOUNTS6
INTERSECT
SELECT * FROM LIKES1;
SELECT * FROM ACCOUNTS6
except
SELECT * FROM LIKES1;
create table accounts5(username varchar(20),firstname varchar(20),posts int,country varchar(20));
insert into accounts3 values('vishnu123','vaishu sri nedi',25,'india'),
('sriya_44','chitu',99,'usa');
create table likes9(username varchar(20),firstname varchar(20),posts int,country varchar(20));
insert into likes9 values('vishnu123','vaishu sri nedi',25,'india'),
('chandu_89','chitu',99,'usa');
create table accounts3(username varchar(20),firstname varchar(20),posts int,country varchar(20));
insert into accounts3 values('vishnu123','vaishu sri nedi',25,'india'),('_JOHN123','JOHN',50,'US'),('chandu_89','chitu',99,'usa');
describe likes9;
SHOW TABLES;
SELECT (select username from likes9 where accounts3.username=likes9.username)
FROM ACCOUNTs3
WHERE posts = 99;
select * from likes9;
DESC ACCOUNTs3;
SHOW TABLES;
SELECT *
FROM ACCOUNT4;
create table persons1(person_id varchar(50) primary key,person_name varchar(50),salary int);
select * from persons1;
insert into persons1 values('teju_143','tejasri',36000),('roja_249','dhana',32000);
update persons1 set salary=salary+4000 where person_id='teju_143';
describe persons1;
CREATE TABLE EMPLOYEES16(ID INT PRIMARY KEY,NAME VARCHAR(50),SALARY INT,DEPARTMENT VARCHAR(50),DOB INT);
INSERT INTO employeeS16 VALUES(101,'JACK',2000,'HR',26-12-2009),
(102,'JUNNU',40000,'HR',31-12-2009),
(103,'MACK',8000,'DEVELOPER',14-12-2009),(104,'LEO',10000,'TESTER',26-08-2009),
(105,'JAIN',4800,'HR',26-12-2009);
SELECT COUNT(*) AS TOTAL_EMPLOYEES FROM EMPLOYEES16;
SELECT COUNT(distinct(department)) AS TOTAL_DEPARTMENT FROM EMPLOYEES16;
SELECT SUM(SALARY)FROM EMPLOYEES16 WHERE department='HR';
SELECT AVG(SALARY) AS AVERAGE_SALARY FROM EMPLOYEES16;
SELECT MIN(DOB) FROM EMPLOYEES16;
SELECT MIN(NAME) FROM employeeS16;
SELECT MAX(SALARY) FROM EMPLOYEES16 WHERE DEPARTMENT='DEVELOPER';
CREATE TABLE EMPLOYEES17(EMP_NO INT NOT NULL,FIRST_NAME VARCHAR(20) NOT NULL,LAST_NAME VARCHAR(20) NOT NULL,SALARY INT,BIRTH_DATE DATE NOT NULL,GENDER ENUM('M','F') NOT NULL,JOINING_DATE DATE NOT NULL,DEPARTMENT VARCHAR(20),primary key(EMP_NO));

CREATE DATABASE mental_health;
USE mental_health;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

use mental_health;
select * from users;

describe users;
SHOW CREATE TABLE users;
INSERT INTO users (user_id, name, email, password)
VALUES (
    'USR_TEST1234',
    'Test User',
    'test@example.com',
    'password123'
);
USE mental_health;

CREATE TABLE mood_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(30) NOT NULL,
    mood VARCHAR(30) NOT NULL,
    intensity INT NOT NULL,
    energy INT NOT NULL,
    sleep_hours DECIMAL(3,1),
    mood_trigger VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
    REFERENCES users(user_id)
    ON DELETE CASCADE
);
SHOW TABLES;
drop table users1;
use mental_health;
select * from mood_logs;
CREATE TABLE journals (
    journal_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) NOT NULL,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);
SELECT * FROM journals;
SELECT journal_id, title, content
FROM journals;
SELECT COUNT(*) AS total_journals
FROM journals;
CREATE TABLE goals (
    goal_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Pending','Completed') DEFAULT 'Pending',
    target_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE
);
SELECT * FROM GOALS;
SHOW TABLES;
DESCRIBE mood_logs;
DESCRIBE journals;
DESCRIBE goals;
DESCRIBE journals;
DESCRIBE goals;
INSERT INTO goals (user_id, title, description, target_date)
VALUES
('USR_CCF7FB9F', 'Complete DSA', 'Solve 200 LeetCode problems', '2026-08-31'),
('USR_CCF7FB9F', 'Build Mental Health API', 'Finish backend APIs and testing', '2026-07-20'),
('USR_TEST1234', 'Learn React', 'Complete React course', '2026-09-15');
ALTER TABLE journals
ADD COLUMN status ENUM('Active', 'Disabled') DEFAULT 'Active';
DESCRIBE journals;
SELECT journal_id, title, status
FROM journals;
ALTER TABLE goals
ADD COLUMN record_status ENUM('Active','Disabled') DEFAULT 'Active';
DESC mood_logs;
ALTER TABLE mood_logs
ADD COLUMN record_status ENUM('Active','Disabled') DEFAULT 'Active';
CREATE TABLE assessments (
    assessment_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) NOT NULL,
    assessment_type ENUM('PHQ-9','GAD-7') NOT NULL,
    score INT NOT NULL,
    severity VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);
DESC assessments;
CREATE TABLE triggers (
    trigger_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) NOT NULL,
    trigger_type VARCHAR(100) NOT NULL,
    description TEXT,
    mood VARCHAR(30),
    intensity INT CHECK (intensity BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
SELECT * FROM triggers;
ALTER TABLE triggers
ADD COLUMN status ENUM('Active','Disabled') DEFAULT 'Active';
ALTER TABLE triggers
DROP COLUMN status;
SELECT
    COUNT(*) AS total_triggers,
    AVG(intensity) AS average_intensity,
    MAX(intensity) AS highest_intensity,
    MIN(intensity) AS lowest_intensity
FROM triggers
WHERE user_id = 'USR_CCF7FB9F'
AND status = 'Active';
SELECT
    trigger_type,
    COUNT(*) AS total
FROM triggers
WHERE user_id = 'USR_CCF7FB9F'
AND status = 'Active'
GROUP BY trigger_type;
SELECT
    mood,
    COUNT(*) AS total
FROM triggers
WHERE user_id = 'USR_CCF7FB9F'
GROUP BY mood;
DESC triggers;
SHOW COLUMNS FROM triggers;
SHOW CREATE TABLE triggers;
SELECT CONSTRAINT_NAME, CHECK_CLAUSE
FROM information_schema.CHECK_CONSTRAINTS
WHERE CONSTRAINT_SCHEMA = 'mental_health';
ALTER TABLE triggers
DROP CHECK triggers_chk_1;
ALTER TABLE triggers
ADD CONSTRAINT triggers_chk_1
CHECK (intensity BETWEEN 1 AND 10);
SELECT VERSION();
SELECT trigger_id, trigger_type, status
FROM triggers;
CREATE TABLE reminders (
    reminder_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(30) NOT NULL,
    title VARCHAR(100) NOT NULL,
    reminder_date DATE NOT NULL,
    reminder_time TIME NOT NULL,
    status ENUM('Pending', 'Completed') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
desc reminders;
CREATE TABLE emergency_contacts (
    contact_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(30) NOT NULL,
    contact_name VARCHAR(100) NOT NULL,
    relationship VARCHAR(50) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_deleted TINYINT(1) NOT NULL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
DESC emergency_contacts;
CREATE TABLE quotes (
    quote_id INT AUTO_INCREMENT PRIMARY KEY,
    quote TEXT NOT NULL,
    author VARCHAR(100),
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO quotes (quote, author, category) VALUES
('Believe in yourself and all that you are.', 'Christian D. Larson', 'Motivation'),

('You are stronger than you think.', 'Unknown', 'Mental Health'),

('Every day is a fresh start.', 'Unknown', 'Positivity'),

('Small progress is still progress.', 'Unknown', 'Motivation'),

('Take care of your mind. It is your greatest asset.', 'Unknown', 'Mental Health');
ALTER TABLE reminders
ADD COLUMN is_deleted TINYINT(1) NOT NULL DEFAULT 0;
ALTER TABLE users
ADD age INT,
ADD dob DATE,
ADD gender ENUM('male','female','other');
DESC USERS;
CREATE TABLE mental_health_details (
    detail_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) NOT NULL,

    depression ENUM('Yes','No') DEFAULT 'No',
    angry ENUM('Yes','No') DEFAULT 'No',
    short_temper ENUM('Yes','No') DEFAULT 'No',
    sleep_problem ENUM('Yes','No') DEFAULT 'No',
    self_harm ENUM('Yes','No') DEFAULT 'No',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(user_id)
);
SELECT email, password
FROM users
WHERE email = 'teju@gmail.com';
INSERT INTO assessments
(
    user_id,
    assessment_type,
    score,
    severity
)
VALUES
(
    'USR_CCF7FB9F',
    'Questionnaire',
    12,
    'High'
);
DESC assessments;
ALTER TABLE assessments
MODIFY assessment_type VARCHAR(50) NOT NULL;
SHOW CREATE TABLE assessments;
SHOW TABLES FROM MENTAL_HEALTH;
CREATE TABLE daily_activities (
    activity_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(30) NOT NULL,
    activity_date DATE NOT NULL,
    answers JSON NOT NULL,
    overall_score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);
SELECT * FROM daily_activities;
DESCRIBE reminders;
DESCRIBE assessments;
ALTER TABLE users
ADD COLUMN photo VARCHAR(255) NULL;
DESCRIBE daily_activities;
SHOW TABLES FROM mental_health;
CREATE TABLE ai_analysis (
    analysis_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    summary TEXT NOT NULL,
    coping_strategy TEXT,
    relaxation_exercise TEXT,
    improvement_goal TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user(user_id)
);
CREATE TABLE ai_analysis (
    analysis_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    summary TEXT NOT NULL,
    coping_strategy TEXT,
    relaxation_exercise TEXT,
    improvement_goal TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
USE mentalapi;
SHOW TABLES;
INSERT INTO ai_analysis
(
user_id,
summary,
coping_strategy,
relaxation_exercise,
improvement_goal
)
VALUES
(
'YOUR_USER_ID',
'You maintained a positive mood during most of the week. Your stress was mainly triggered during work or study sessions.',
'Practice deep breathing whenever stress increases.',
'Spend 10 minutes doing mindfulness meditation every evening.',
'Reduce stress level by improving sleep and exercising at least 20 minutes daily.'
);
SELECT * FROM AI_ANALYSIS;
SELECT user_id, name FROM users;
UPDATE ai_analysis
SET user_id = 'USR_CCF7FB9F'
WHERE analysis_id = 1;
USE mental_health;
CREATE TABLE end_of_day_checkins (
    checkin_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(100) NOT NULL,
    activity_date DATE NOT NULL,

    overall_mood VARCHAR(50) NOT NULL,

    difficult_moment TEXT,

    strongest_trigger TEXT,

    response_taken TEXT,

    helped TEXT,

    tomorrow_goal TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(user_id)
);
SHOW TABLES;
SELECT user_id, name
FROM users;
INSERT INTO end_of_day_checkins
(
user_id,
activity_date,
overall_mood,
difficult_moment,
strongest_trigger,
response_taken,
helped,
tomorrow_goal
)
VALUES
(
'USR_CCF7FB9F',
CURDATE(),
'Happy',
'Work pressure',
'Project Deadline',
'Took a walk',
'Deep breathing',
'Stay calm tomorrow'
);
select * from users;
select * from end_of_day_checkins;
CREATE TABLE emotional_assessment_sessions (
    session_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total_score INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
USE MENTAL_HEALTH;
CREATE TABLE emotional_assessment_answers (
    answer_id INT AUTO_INCREMENT PRIMARY KEY,
    session_id INT,
    stage INT,
    question TEXT,
    answer TEXT,
    score INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id)
        REFERENCES emotional_assessment_sessions(session_id)
);
CREATE TABLE emotional_assessment_summary (
    summary_id INT AUTO_INCREMENT PRIMARY KEY,
    session_id INT,

    primary_emotion VARCHAR(100),

    stress_level VARCHAR(50),

    anxiety_level VARCHAR(50),

    depression_level VARCHAR(50),

    wellbeing_level VARCHAR(50),

    recommendations TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(session_id)
    REFERENCES emotional_assessment_sessions(session_id)
);
SHOW TABLES;
DESCRIBE emotional_assessment_sessions;
SELECT * FROM users;
INSERT INTO emotional_assessment_sessions (user_id)
VALUES ('USR_CCF7FB9F');
ALTER TABLE emotional_assessment_sessions
MODIFY COLUMN user_id VARCHAR(20);
ALTER TABLE emotional_assessment_sessions
ADD COLUMN completed_at TIMESTAMP NULL,
ADD COLUMN status ENUM('IN_PROGRESS','COMPLETED') DEFAULT 'IN_PROGRESS',
ADD COLUMN summary TEXT NULL;
DESC emotional_assessment_sessions;
use mental_health;
desc users;
ALTER TABLE users
ADD COLUMN photo VARCHAR(255) NULL;
DESCRIBE emotional_assessment_sessions;
ALTER TABLE emotional_assessment_sessions
ADD COLUMN total_score INT DEFAULT 0;
SELECT * FROM daily_activities;
SELECT user_id, name, email, password
FROM users
WHERE email = 'Teju@gmail.com';
SELECT * FROM users;
SELECT user_id, COUNT(*) AS total
FROM mood_logs
GROUP BY user_id;
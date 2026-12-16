create table hosts(
    id INT PRIMARY KEY AUTO_INCREMENT,
    ip VARCHAR(15) NOT NULL UNIQUE,
    hostname VARCHAR(255)
);
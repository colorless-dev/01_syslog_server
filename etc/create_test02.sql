create table test02(
  id INT PRIMARY KEY AUTO_INCREMENT,
  src_ip VARCHAR(15) NOT NULL,
  msg VARCHAR(2000),
  received DATETIME,
  
  FOREIGN KEY (src_ip) REFERENCES hosts(ip)

);

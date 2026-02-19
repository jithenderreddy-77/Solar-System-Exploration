/* 
  Sample SQL Schema and Data for "Solar System Exploration"
  This file demonstrates how the current planet data would be structured in a relational database.
*/

-- Create the database
CREATE DATABASE SolarSystemDB;
USE SolarSystemDB;

-- Create table for Planets
CREATE TABLE Planets (
    planet_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    type VARCHAR(50), -- e.g., Terrestrial, Gas Giant, Ice Giant, Dwarf Planet
    distance_from_sun_au DECIMAL(5, 2),
    orbital_period_days DECIMAL(10, 2),
    diameter_km INT,
    moons_count INT,
    description TEXT
);

-- Create table for Moons
CREATE TABLE Moons (
    moon_id INT PRIMARY KEY AUTO_INCREMENT,
    planet_id INT,
    name VARCHAR(50) NOT NULL,
    diameter_km INT,
    FOREIGN KEY (planet_id) REFERENCES Planets(planet_id)
);

-- Create table for Feedback (Simulated)
CREATE TABLE Feedback (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL,
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create table for Visits (Simulated)
CREATE TABLE Visits (
    id INT PRIMARY KEY AUTO_INCREMENT,
    visitor_ip VARCHAR(45),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Data for Planets
INSERT INTO Planets (name, type, distance_from_sun_au, orbital_period_days, diameter_km, moons_count, description) VALUES
('Mercury', 'Terrestrial', 0.39, 88.0, 4879, 0, 'The smallest planet in the Solar System and the closest to the Sun.'),
('Venus', 'Terrestrial', 0.72, 224.7, 12104, 0, 'The hottest planet in the Solar System, with a thick atmosphere of carbon dioxide.'),
('Earth', 'Terrestrial', 1.00, 365.2, 12742, 1, 'Our home, the only planet known to harbor life.'),
('Mars', 'Terrestrial', 1.52, 687.0, 6779, 2, 'The Red Planet, known for its iron oxide dust and potential for future colonization.'),
('Jupiter', 'Gas Giant', 5.20, 4333.0, 139820, 95, 'The largest planet in the Solar System, a gas giant with a Great Red Spot.'),
('Saturn', 'Gas Giant', 9.54, 10759.0, 116460, 146, 'Famous for its prominent ring system, composed mainly of ice particles.'),
('Uranus', 'Ice Giant', 19.18, 30687.0, 50724, 27, 'An ice giant with a unique tilt, rotating on its side.'),
('Neptune', 'Ice Giant', 30.07, 60190.0, 49244, 14, 'The most distant major planet, known for its supersonic winds and deep blue color.'),
('Pluto', 'Dwarf Planet', 39.48, 90560.0, 2377, 5, 'A dwarf planet in the Kuiper Belt, once considered the ninth planet.');

-- Insert Major Moons
INSERT INTO Moons (planet_id, name, diameter_km) VALUES
(3, 'The Moon', 3474),
(4, 'Phobos', 22),
(4, 'Deimos', 12),
(5, 'Io', 3643),
(5, 'Europa', 3122),
(5, 'Ganymede', 5268),
(5, 'Callisto', 4821),
(6, 'Titan', 5150),
(6, 'Enceladus', 504),
(7, 'Titania', 1577),
(7, 'Oberon', 1523),
(8, 'Triton', 2707),
(9, 'Charon', 1212);

-- Example Query: Fetch distinct facts for Mars
/*
SELECT * FROM Planets WHERE name = 'Mars';
*/

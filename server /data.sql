INSERT INTO category(name, description, image)
VALUES 
('stuffed-animals', 'Your Furever friend!', '/images/stuffed-animal-banner.jpg'),
('dolls', 'Find the perfect doll', '/images/dolls-banner.jpg'),
('vehicles', 'Cool cars, good price', '/images/toy-cars-banner');

INSERT INTO toy(name, category_id, price, stock, description, image)
VALUES 
('Susie', 2, 9.99, 200, 'I am ready for my new forever home!', '/images/doll.jpg'),
('Helena', 2, 18.99, 14, 'Helena is the perfect fashion doll', '/images/doll-pink.jpg'),
('Rachel', 2, 4.99, 3, 'The perfect pocket-sized companion for long trips.', '/images/fabric-doll.jpg');
INSERT INTO category(name, description, image)
VALUES 
('stuffed-animals', 'Your Furever friend!', '/images/stuffed-animal-banner.jpg'),
('dolls', 'Find the perfect doll', '/images/dolls-banner.jpg'),
('vehicles', 'Cool cars, good price', '/images/toy-cars-banner');

INSERT INTO toy(name, category_id, price, stock, description, image)
VALUES 
('Susie', 2, 9.99, 200, 'I am ready for my new forever home!', '/images/doll.jpg'),
('Helena', 2, 18.99, 14, 'Helena is the perfect fashion doll', '/images/doll-pink.jpg'),
('Rachel', 2, 4.99, 3, 'The perfect pocket-sized companion for long trips.', '/images/fabric-doll.jpg'),
('Ollie The Octopus', 1, 7.99, 36, 'He is cute. He is mischievous. He is a lot of fun... Will you take him home? ', '/images/stuffed-octopus.jpg'),
('Flower The Bunny', 1, 5.99, 5, 'She is shy and sweet, but her friendship is hard to beat!', '/images/stuffed-bunny.jpg'),
('Cristopher The Bear', 1, 12.99, 0, 'The classic teddy bear we all love.', '/images/stuffed-teddy.jpg'),
('Red Race Car', 3, 1.99, 50, 'A cool race car for your racing enthusiast!', '/images/race-car-toy.jpg'),
('Pickup Truck Toy', 3, 2.99, 0, 'A pickup truck you will surely love', '/images/pickup-toy.jpg'),
('Yellow Toy Car', 3, 0.99, 67, 'Simple yet classic', '/images/yellow-toy-car.jpg');


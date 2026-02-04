INSERT INTO users (id, name, email, password_hash, virtual_balance, currency)
VALUES ('11111111-1111-1111-1111-111111111111', 'Demo Trader', 'demo@simutrade.com', '$2a$10$0zv1Es2Rr8TP1n4HR0VVpe6FDkE34I1XCoVRA9F1fT7gFX2vVoD7y', 5000, 'USD');

INSERT INTO portfolio (user_id, symbol, asset_type, quantity, average_price)
VALUES ('11111111-1111-1111-1111-111111111111', 'AAPL', 'stock', 5, 180),
       ('11111111-1111-1111-1111-111111111111', 'BTC', 'crypto', 0.15, 61000);

INSERT INTO trades (user_id, symbol, asset_type, side, quantity, price, fee, order_type)
VALUES ('11111111-1111-1111-1111-111111111111', 'AAPL', 'stock', 'buy', 5, 180, 1.35, 'limit'),
       ('11111111-1111-1111-1111-111111111111', 'BTC', 'crypto', 'buy', 0.15, 61000, 13.73, 'market');

INSERT INTO portfolio_snapshots (user_id, total_value, cash_value)
VALUES ('11111111-1111-1111-1111-111111111111', 7200, 5000);

INSERT INTO achievements (user_id, badge_key, badge_name)
VALUES ('11111111-1111-1111-1111-111111111111', 'first_trade', 'First Trade');

INSERT INTO leaderboard (user_id, score)
VALUES ('11111111-1111-1111-1111-111111111111', 7200);

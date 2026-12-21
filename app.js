const API_BASE=(location.hostname.endsWith('github.io')||location.hostname==='')?'https://sporty-backend-4bz5.onrender.com':'';
const STATIC_DATA = {"leagues":[{"key":"epl","name":"Premier League"},{"key":"laliga","name":"La Liga"},{"key":"seriea","name":"Serie A"},{"key":"ucl","name":"UEFA Champions League"},{"key":"uel","name":"UEFA Europa League"},{"key":"uecl","name":"UEFA Europa Conference League"},{"key":"unl","name":"UEFA Nations League"}],"events":[{"id":"fd-560689","sport_key":"epl","leagueName":"Premier League","commence_time":"2026-12-12T17:30:00Z","home_team":"Manchester City FC","away_team":"Chelsea FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Manchester City FC","probability":0.5064,"screening_score":0.5064,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564779","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-12T17:30:00Z","home_team":"Málaga CF","away_team":"FC Barcelona","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Barcelona","probability":0.5688,"screening_score":0.5688,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558490","sport_key":"seriea","leagueName":"Serie A","commence_time":"2026-12-12T19:45:00Z","home_team":"Como 1907","away_team":"Bologna FC 1909","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Como 1907","probability":0.5079,"screening_score":0.5079,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564785","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-12T20:00:00Z","home_team":"Real Betis Balompié","away_team":"Real Racing Club de Santander","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Betis Balompié","probability":0.7247,"screening_score":0.7247,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564787","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-13T13:00:00Z","home_team":"Club Atlético de Madrid","away_team":"Valencia CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Club Atlético de Madrid","probability":0.655,"screening_score":0.655,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-560685","sport_key":"epl","leagueName":"Premier League","commence_time":"2026-12-13T14:00:00Z","home_team":"Brighton & Hove Albion FC","away_team":"Everton FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Brighton & Hove Albion FC","probability":0.5575,"screening_score":0.5018,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558495","sport_key":"seriea","leagueName":"Serie A","commence_time":"2026-12-13T14:00:00Z","home_team":"FC Internazionale Milano","away_team":"Torino FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.7366,"screening_score":0.7366,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564786","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-13T17:30:00Z","home_team":"Real Sociedad de Fútbol","away_team":"Getafe CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Sociedad de Fútbol","probability":0.5917,"screening_score":0.5917,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday16-152-realmadridcf-caosasuna","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-13T19:00:00Z","home_team":"Real Madrid CF","away_team":"CA Osasuna","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Madrid CF","probability":0.8075,"screening_score":0.8075,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday16-153-rcdeportivolacoruña-athleticclub","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-13T19:00:00Z","home_team":"RC Deportivo La Coruña","away_team":"Athletic Club","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RC Deportivo La Coruña","probability":0.5329,"screening_score":0.5329,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T15:33:59Z","status_timestamp":1797089639,"generated_at_ts":1797089639}]}},{"id":"of-2026-27-es.1-matchday16-154-levanteud-deportivoalavés","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-13T19:00:00Z","home_team":"Levante UD","away_team":"Deportivo Alavés","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Levante UD","probability":0.5622,"screening_score":0.5622,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday16-155-elchecf-sevillafc","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-13T19:00:00Z","home_team":"Elche CF","away_team":"Sevilla FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Elche CF","probability":0.5562,"screening_score":0.5562,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T15:33:59Z","status_timestamp":1797089639,"generated_at_ts":1797089639}]}},{"id":"of-2026-27-es.1-matchday16-156-villarrealcf-rayovallecanodemadrid","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-13T19:00:00Z","home_team":"Villarreal CF","away_team":"Rayo Vallecano de Madrid","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Villarreal CF","probability":0.7202,"screening_score":0.7202,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-it.1-matchday15-147-juventusfc-acmonza","sport_key":"Serie A","leagueName":"Serie A","commence_time":"2026-12-13T19:00:00Z","home_team":"Juventus FC","away_team":"AC Monza","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Juventus FC","probability":0.6924,"screening_score":0.6924,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-it.1-matchday15-148-atalantabc-genoacfc","sport_key":"Serie A","leagueName":"Serie A","commence_time":"2026-12-13T19:00:00Z","home_team":"Atalanta BC","away_team":"Genoa CFC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Atalanta BC","probability":0.5197,"screening_score":0.5197,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558486","sport_key":"seriea","leagueName":"Serie A","commence_time":"2026-12-18T19:45:00Z","home_team":"US Lecce","away_team":"FC Internazionale Milano","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.538,"screening_score":0.538,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564797","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-19T13:00:00Z","home_team":"Sevilla FC","away_team":"Real Racing Club de Santander","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Sevilla FC","probability":0.6544,"screening_score":0.6544,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday16-151-brightonhovealbionfc-ipswichtownfc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2026-12-19T15:00:00Z","home_team":"Brighton & Hove Albion FC","away_team":"Ipswich Town FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Brighton & Hove Albion FC","probability":0.6232,"screening_score":0.5817,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday16-157-arsenalfc-manchesterunitedfc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2026-12-19T15:00:00Z","home_team":"Arsenal FC","away_team":"Manchester United FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Arsenal FC","probability":0.5586,"screening_score":0.5028,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday16-159-chelseafc-astonvillafc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2026-12-19T15:00:00Z","home_team":"Chelsea FC","away_team":"Aston Villa FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Chelsea FC","probability":0.5274,"screening_score":0.5274,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558481","sport_key":"seriea","leagueName":"Serie A","commence_time":"2026-12-19T19:45:00Z","home_team":"AS Roma","away_team":"Juventus FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AS Roma","probability":0.5758,"screening_score":0.5758,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564793","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-19T20:00:00Z","home_team":"FC Barcelona","away_team":"Real Sociedad de Fútbol","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Barcelona","probability":0.8333,"screening_score":0.8333,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564795","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-20T13:00:00Z","home_team":"Rayo Vallecano de Madrid","away_team":"Málaga CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Rayo Vallecano de Madrid","probability":0.6126,"screening_score":0.6126,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564789","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-20T17:30:00Z","home_team":"Getafe CF","away_team":"Levante UD","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Getafe CF","probability":0.5302,"screening_score":0.5302,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564790","sport_key":"laliga","leagueName":"La Liga","commence_time":"2026-12-20T17:30:00Z","home_team":"Deportivo Alavés","away_team":"Elche CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Deportivo Alavés","probability":0.5899,"screening_score":0.5899,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday17-160-athleticclub-realbetisbalompié","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-20T19:00:00Z","home_team":"Athletic Club","away_team":"Real Betis Balompié","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Athletic Club","probability":0.5923,"screening_score":0.5923,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday17-163-valenciacf-rcdespanyoldebarcelona","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-20T19:00:00Z","home_team":"Valencia CF","away_team":"RCD Espanyol de Barcelona","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Valencia CF","probability":0.5087,"screening_score":0.5087,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T15:33:59Z","status_timestamp":1797089639,"generated_at_ts":1797089639}]}},{"id":"of-2026-27-es.1-matchday17-164-caosasuna-villarrealcf","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-20T19:00:00Z","home_team":"CA Osasuna","away_team":"Villarreal CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"CA Osasuna","probability":0.5139,"screening_score":0.5139,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T15:33:59Z","status_timestamp":1797089639,"generated_at_ts":1797089639}]}},{"id":"of-2026-27-es.1-matchday17-166-rcceltadevigo-clubatléticodemadrid","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2026-12-20T19:00:00Z","home_team":"RC Celta de Vigo","away_team":"Club Atlético de Madrid","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RC Celta de Vigo","probability":0.5069,"screening_score":0.5069,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T15:33:59Z","status_timestamp":1797089639,"generated_at_ts":1797089639}]}},{"id":"of-2026-27-en.1-matchday17-161-evertonfc-sunderlandafc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2026-12-26T15:00:00Z","home_team":"Everton FC","away_team":"Sunderland AFC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Everton FC","probability":0.5275,"screening_score":0.5012,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday19-181-brightonhovealbionfc-manchesterunitedfc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-02T12:30:00Z","home_team":"Brighton & Hove Albion FC","away_team":"Manchester United FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Brighton & Hove Albion FC","probability":0.5993,"screening_score":0.5494,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558474","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-02T14:00:00Z","home_team":"Torino FC","away_team":"Venezia FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Torino FC","probability":0.5035,"screening_score":0.5035,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday19-182-brentfordfc-crystalpalacefc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-02T15:00:00Z","home_team":"Brentford FC","away_team":"Crystal Palace FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Brentford FC","probability":0.5903,"screening_score":0.5706,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday19-183-arsenalfc-ipswichtownfc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-02T15:00:00Z","home_team":"Arsenal FC","away_team":"Ipswich Town FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Arsenal FC","probability":0.575,"screening_score":0.5271,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564800","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-02T15:15:00Z","home_team":"Levante UD","away_team":"Valencia CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Levante UD","probability":0.5253,"screening_score":0.5253,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558471","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-02T17:00:00Z","home_team":"AS Roma","away_team":"Frosinone Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AS Roma","probability":0.6332,"screening_score":0.6332,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564799","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-02T17:30:00Z","home_team":"Real Sociedad de Fútbol","away_team":"CA Osasuna","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Sociedad de Fútbol","probability":0.6211,"screening_score":0.6211,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558476","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-03T11:30:00Z","home_team":"FC Internazionale Milano","away_team":"US Sassuolo Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.7305,"screening_score":0.7305,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564806","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-03T13:00:00Z","home_team":"Villarreal CF","away_team":"Sevilla FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Villarreal CF","probability":0.6644,"screening_score":0.6644,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558470","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-03T14:00:00Z","home_team":"Como 1907","away_team":"US Lecce","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Como 1907","probability":0.6174,"screening_score":0.6174,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564798","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-03T15:15:00Z","home_team":"Real Madrid CF","away_team":"Getafe CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Madrid CF","probability":0.7607,"screening_score":0.7607,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday18-175-realbetisbalompié-deportivoalavés","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2027-01-03T19:00:00Z","home_team":"Real Betis Balompié","away_team":"Deportivo Alavés","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Betis Balompié","probability":0.6273,"screening_score":0.6273,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558461","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-05T17:30:00Z","home_team":"Genoa CFC","away_team":"AC Monza","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Genoa CFC","probability":0.508,"screening_score":0.508,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558464","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-05T19:45:00Z","home_team":"AC Milan","away_team":"ACF Fiorentina","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AC Milan","probability":0.6806,"screening_score":0.6806,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558465","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-06T11:30:00Z","home_team":"Juventus FC","away_team":"Torino FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Juventus FC","probability":0.6409,"screening_score":0.6409,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-it.1-matchday18-174-sscnapoli-cagliaricalcio","sport_key":"Serie A","leagueName":"Serie A","commence_time":"2027-01-06T19:00:00Z","home_team":"SSC Napoli","away_team":"Cagliari Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"SSC Napoli","probability":0.5698,"screening_score":0.5698,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558458","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-09T17:00:00Z","home_team":"AS Roma","away_team":"AC Milan","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AS Roma","probability":0.58,"screening_score":0.58,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564808","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"Athletic Club","away_team":"Villarreal CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Athletic Club","probability":0.5729,"screening_score":0.5729,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564809","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"Elche CF","away_team":"Getafe CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Elche CF","probability":0.5568,"screening_score":0.5568,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564810","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"Real Madrid CF","away_team":"Levante UD","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Madrid CF","probability":0.7675,"screening_score":0.7675,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564812","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"RC Deportivo La Coruña","away_team":"Rayo Vallecano de Madrid","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RC Deportivo La Coruña","probability":0.5456,"screening_score":0.5456,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564813","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"Club Atlético de Madrid","away_team":"Real Racing Club de Santander","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Club Atlético de Madrid","probability":0.7932,"screening_score":0.7932,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564814","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"Deportivo Alavés","away_team":"Real Sociedad de Fútbol","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Deportivo Alavés","probability":0.5875,"screening_score":0.5875,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564817","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-10T00:00:00Z","home_team":"Valencia CF","away_team":"Málaga CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Valencia CF","probability":0.5374,"screening_score":0.5374,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-it.1-matchday19-184-fcinternazionalemilano-juventusfc","sport_key":"Serie A","leagueName":"Serie A","commence_time":"2027-01-10T19:00:00Z","home_team":"FC Internazionale Milano","away_team":"Juventus FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.6177,"screening_score":0.6177,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday21-202-chelseafc-sunderlandafc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-16T15:00:00Z","home_team":"Chelsea FC","away_team":"Sunderland AFC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Chelsea FC","probability":0.5568,"screening_score":0.5568,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564819","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"FC Barcelona","away_team":"Elche CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Barcelona","probability":0.8266,"screening_score":0.8266,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564820","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"Villarreal CF","away_team":"Deportivo Alavés","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Villarreal CF","probability":0.6852,"screening_score":0.6852,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564821","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"Real Racing Club de Santander","away_team":"CA Osasuna","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Racing Club de Santander","probability":0.6016,"screening_score":0.6016,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564822","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"Levante UD","away_team":"RCD Espanyol de Barcelona","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Levante UD","probability":0.5063,"screening_score":0.5063,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564823","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"RC Celta de Vigo","away_team":"Valencia CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RC Celta de Vigo","probability":0.5308,"screening_score":0.5308,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564825","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"Rayo Vallecano de Madrid","away_team":"Sevilla FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Rayo Vallecano de Madrid","probability":0.5416,"screening_score":0.5416,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564826","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"Real Betis Balompié","away_team":"RC Deportivo La Coruña","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Betis Balompié","probability":0.5397,"screening_score":0.5397,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564827","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-17T00:00:00Z","home_team":"Club Atlético de Madrid","away_team":"Real Sociedad de Fútbol","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Club Atlético de Madrid","probability":0.6889,"screening_score":0.6889,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558439","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-17T00:00:00Z","home_team":"AC Milan","away_team":"Torino FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AC Milan","probability":0.6627,"screening_score":0.6627,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558440","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-17T00:00:00Z","home_team":"Parma Calcio 1913","away_team":"FC Internazionale Milano","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.5051,"screening_score":0.5051,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558441","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-17T00:00:00Z","home_team":"Juventus FC","away_team":"Genoa CFC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Juventus FC","probability":0.6119,"screening_score":0.6119,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558444","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-17T00:00:00Z","home_team":"US Sassuolo Calcio","away_team":"AC Monza","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"US Sassuolo Calcio","probability":0.5545,"screening_score":0.5545,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558445","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-17T00:00:00Z","home_team":"SSC Napoli","away_team":"ACF Fiorentina","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"SSC Napoli","probability":0.5842,"screening_score":0.5842,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday22-215-leedsunitedfc-chelseafc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-23T15:00:00Z","home_team":"Leeds United FC","away_team":"Chelsea FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Leeds United FC","probability":0.5186,"screening_score":0.5186,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564828","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-24T00:00:00Z","home_team":"Real Madrid CF","away_team":"Real Betis Balompié","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Madrid CF","probability":0.7106,"screening_score":0.7106,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564829","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-24T00:00:00Z","home_team":"Getafe CF","away_team":"CA Osasuna","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Getafe CF","probability":0.5668,"screening_score":0.5668,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564831","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-24T00:00:00Z","home_team":"Elche CF","away_team":"Rayo Vallecano de Madrid","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Elche CF","probability":0.5561,"screening_score":0.5561,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564833","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-24T00:00:00Z","home_team":"Real Sociedad de Fútbol","away_team":"Málaga CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Sociedad de Fútbol","probability":0.6278,"screening_score":0.6278,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564835","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-24T00:00:00Z","home_team":"Athletic Club","away_team":"Levante UD","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Athletic Club","probability":0.6542,"screening_score":0.6542,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558430","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-24T00:00:00Z","home_team":"Juventus FC","away_team":"Cagliari Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Juventus FC","probability":0.6367,"screening_score":0.6367,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558431","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-24T00:00:00Z","home_team":"FC Internazionale Milano","away_team":"Venezia FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.7516,"screening_score":0.7516,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558434","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-24T00:00:00Z","home_team":"AS Roma","away_team":"Udinese Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AS Roma","probability":0.6894,"screening_score":0.6894,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558437","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-24T00:00:00Z","home_team":"Como 1907","away_team":"SSC Napoli","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Como 1907","probability":0.5015,"screening_score":0.5015,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-575304","sport_key":"ucl","leagueName":"UEFA Champions League","commence_time":"2027-01-27T20:00:00Z","home_team":"Borussia Dortmund","away_team":"PAE AEK","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Borussia Dortmund","probability":0.5698,"screening_score":0.5698,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday23-221-brentfordfc-manchesterunitedfc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-30T15:00:00Z","home_team":"Brentford FC","away_team":"Manchester United FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Brentford FC","probability":0.5812,"screening_score":0.5521,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-en.1-matchday23-226-chelseafc-nottinghamforestfc","sport_key":"Premier League","leagueName":"Premier League","commence_time":"2027-01-30T15:00:00Z","home_team":"Chelsea FC","away_team":"Nottingham Forest FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Chelsea FC","probability":0.506,"screening_score":0.506,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564838","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-31T00:00:00Z","home_team":"Real Betis Balompié","away_team":"Elche CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Betis Balompié","probability":0.6217,"screening_score":0.6217,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564840","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-31T00:00:00Z","home_team":"Club Atlético de Madrid","away_team":"RCD Espanyol de Barcelona","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Club Atlético de Madrid","probability":0.6433,"screening_score":0.6433,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564841","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-31T00:00:00Z","home_team":"RC Celta de Vigo","away_team":"Getafe CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RC Celta de Vigo","probability":0.5915,"screening_score":0.5915,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564842","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-31T00:00:00Z","home_team":"Villarreal CF","away_team":"Real Racing Club de Santander","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Villarreal CF","probability":0.7899,"screening_score":0.7899,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564843","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-31T00:00:00Z","home_team":"Levante UD","away_team":"Real Sociedad de Fútbol","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Levante UD","probability":0.5399,"screening_score":0.5399,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564844","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-01-31T00:00:00Z","home_team":"FC Barcelona","away_team":"Valencia CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Barcelona","probability":0.7943,"screening_score":0.7943,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558419","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-31T00:00:00Z","home_team":"AC Milan","away_team":"Juventus FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AC Milan","probability":0.5375,"screening_score":0.5375,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558426","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-31T00:00:00Z","home_team":"Atalanta BC","away_team":"ACF Fiorentina","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Atalanta BC","probability":0.5531,"screening_score":0.5531,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558427","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-01-31T00:00:00Z","home_team":"SS Lazio","away_team":"Venezia FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"SS Lazio","probability":0.5713,"screening_score":0.5713,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564848","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"Athletic Club","away_team":"CA Osasuna","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Athletic Club","probability":0.7011,"screening_score":0.7011,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564849","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"Deportivo Alavés","away_team":"RC Celta de Vigo","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Deportivo Alavés","probability":0.5016,"screening_score":0.5016,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564850","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"Real Betis Balompié","away_team":"Sevilla FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Real Betis Balompié","probability":0.6063,"screening_score":0.6063,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564851","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"Elche CF","away_team":"Levante UD","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Elche CF","probability":0.5416,"screening_score":0.5416,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564852","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"RCD Espanyol de Barcelona","away_team":"Rayo Vallecano de Madrid","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RCD Espanyol de Barcelona","probability":0.5409,"screening_score":0.5409,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564854","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"RC Deportivo La Coruña","away_team":"Málaga CF","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"RC Deportivo La Coruña","probability":0.5692,"screening_score":0.5598,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-564856","sport_key":"laliga","leagueName":"La Liga","commence_time":"2027-02-07T00:00:00Z","home_team":"Valencia CF","away_team":"Real Racing Club de Santander","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Valencia CF","probability":0.5769,"screening_score":0.5769,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558409","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-02-07T00:00:00Z","home_team":"Juventus FC","away_team":"US Sassuolo Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Juventus FC","probability":0.635,"screening_score":0.635,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558410","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-02-07T00:00:00Z","home_team":"FC Internazionale Milano","away_team":"Cagliari Calcio","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Internazionale Milano","probability":0.7318,"screening_score":0.7318,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558411","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-02-07T00:00:00Z","home_team":"Como 1907","away_team":"AC Monza","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"Como 1907","probability":0.6753,"screening_score":0.6753,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"fd-558414","sport_key":"seriea","leagueName":"Serie A","commence_time":"2027-02-07T00:00:00Z","home_team":"AS Roma","away_team":"Torino FC","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"AS Roma","probability":0.6965,"screening_score":0.6965,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}},{"id":"of-2026-27-es.1-matchday23-229-fcbarcelona-clubatléticodemadrid","sport_key":"La Liga","leagueName":"La Liga","commence_time":"2027-02-07T19:00:00Z","home_team":"FC Barcelona","away_team":"Club Atlético de Madrid","requestedMarkets":[],"prediction":{"published":true,"picks":[],"forecasts":[{"market":"h2h","market_label":"Match result · 1X2","selection":"FC Barcelona","probability":0.7317,"screening_score":0.7317,"screening_floor":0.5,"forecast_method":"venue_poisson","forecast_source":"saved season results (no odds yet)","peer_bookmaker_count":0,"xg_source":"not_used","condition":null,"generatedAt":"2026-12-12T16:24:22Z","status_timestamp":1797092662,"generated_at_ts":1797092662}]}}],"quota":{"remaining":"static demo"},"football":{},"built":"Sat 12 Dec 2026, 18:23 WAT"};
const STATIC_RESULTS = {"today":"2026-12-12","yesterday":"2026-12-11","matches":[{"sport":"soccer_spain_la_liga","date":"31-10-25 21:00","kickoff":"31-10-25 21:00T00:00:00Z","home":"Getafe CF","away":"Girona FC","noForecast":true,"displayScore":{"fullTime":{"home":2,"away":1},"source":"Saved season results import","fetchedAt":"31-10-25 21:00T00:00:00Z"}},{"sport":"soccer_spain_la_liga","date":"31-08-26 21:30","kickoff":"31-08-26 21:30T00:00:00Z","home":"FC Barcelona","away":"Rayo Vallecano de Madrid","noForecast":true,"displayScore":{"fullTime":{"home":5,"away":2},"source":"Saved season results import","fetchedAt":"31-08-26 21:30T00:00:00Z"}},{"sport":"soccer_italy_serie_a","date":"31-08-26 20:45","kickoff":"31-08-26 20:45T00:00:00Z","home":"Atalanta BC","away":"Bologna FC 1909","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":0},"source":"Saved season results import","fetchedAt":"31-08-26 20:45T00:00:00Z"}},{"sport":"soccer_epl","date":"31-08-26 20:00","kickoff":"31-08-26 20:00T00:00:00Z","home":"Aston Villa FC","away":"Arsenal FC","noForecast":true,"displayScore":{"fullTime":{"home":0,"away":1},"source":"Saved season results import","fetchedAt":"31-08-26 20:00T00:00:00Z"}},{"sport":"soccer_spain_la_liga","date":"31-08-26 19:30","kickoff":"31-08-26 19:30T00:00:00Z","home":"CA Osasuna","away":"Getafe CF","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":0},"source":"Saved season results import","fetchedAt":"31-08-26 19:30T00:00:00Z"}},{"sport":"soccer_italy_serie_a","date":"31-08-26 18:30","kickoff":"31-08-26 18:30T00:00:00Z","home":"US Lecce","away":"AS Roma","noForecast":true,"displayScore":{"fullTime":{"home":0,"away":4},"source":"Saved season results import","fetchedAt":"31-08-26 18:30T00:00:00Z"}},{"sport":"soccer_spain_la_liga","date":"31-08-25 21:30","kickoff":"31-08-25 21:30T00:00:00Z","home":"Rayo Vallecano de Madrid","away":"FC Barcelona","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":1},"source":"Saved season results import","fetchedAt":"31-08-25 21:30T00:00:00Z"}},{"sport":"soccer_italy_serie_a","date":"31-08-25 20:45","kickoff":"31-08-25 20:45T00:00:00Z","home":"SS Lazio","away":"Hellas Verona FC","noForecast":true,"displayScore":{"fullTime":{"home":4,"away":0},"source":"Saved season results import","fetchedAt":"31-08-25 20:45T00:00:00Z"}},{"sport":"soccer_italy_serie_a","date":"31-08-25 20:45","kickoff":"31-08-25 20:45T00:00:00Z","home":"FC Internazionale Milano","away":"Udinese Calcio","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":2},"source":"Saved season results import","fetchedAt":"31-08-25 20:45T00:00:00Z"}},{"sport":"soccer_epl","date":"31-08-25 19:00 UTC+1","kickoff":"31-08-25 19:00 UTC+1T00:00:00Z","home":"Aston Villa","away":"Crystal Palace","noForecast":true,"displayScore":{"fullTime":{"home":0,"away":3},"source":"Saved season results import","fetchedAt":"31-08-25 19:00 UTC+1T00:00:00Z"}},{"sport":"soccer_epl","date":"31-08-25 15:30 UTC+0","kickoff":"31-08-25 15:30 UTC+0T00:00:00Z","home":"Liverpool","away":"Arsenal","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":0},"source":"Saved season results import","fetchedAt":"31-08-25 15:30 UTC+0T00:00:00Z"}},{"sport":"soccer_epl","date":"31-08-25 14:00 UTC+1","kickoff":"31-08-25 14:00 UTC+1T00:00:00Z","home":"Brighton & Hove Albion","away":"Manchester City","noForecast":true,"displayScore":{"fullTime":{"home":2,"away":1},"source":"Saved season results import","fetchedAt":"31-08-25 14:00 UTC+1T00:00:00Z"}},{"sport":"soccer_uefa_nations_league","date":"31-03-26 18:00","kickoff":"31-03-26 18:00T00:00:00Z","home":"Luxembourg","away":"Malta","noForecast":true,"displayScore":{"fullTime":{"home":3,"away":0},"source":"Saved season results import","fetchedAt":"31-03-26 18:00T00:00:00Z"}},{"sport":"soccer_uefa_nations_league","date":"31-03-26 18:00","kickoff":"31-03-26 18:00T00:00:00Z","home":"Latvia","away":"Gibraltar","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":0},"source":"Saved season results import","fetchedAt":"31-03-26 18:00T00:00:00Z"}},{"sport":"soccer_uefa_nations_league","date":"29-03-22 18:00","kickoff":"29-03-22 18:00T00:00:00Z","home":"Cyprus","away":"Estonia","noForecast":true,"displayScore":{"fullTime":{"home":2,"away":0},"source":"Saved season results import","fetchedAt":"29-03-22 18:00T00:00:00Z"}},{"sport":"soccer_uefa_nations_league","date":"29-03-22 16:00","kickoff":"29-03-22 16:00T00:00:00Z","home":"Kazakhstan","away":"Moldova","noForecast":true,"displayScore":{"fullTime":{"home":0,"away":1},"source":"Saved season results import","fetchedAt":"29-03-22 16:00T00:00:00Z"}},{"sport":"soccer_uefa_champs_league","date":"2026-12-09 20:00","kickoff":"2026-12-09 20:00T00:00:00Z","home":"PSV","away":"Club Atlético de Madrid","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":1},"source":"Saved season results import","fetchedAt":"2026-12-09 20:00T00:00:00Z"}},{"sport":"soccer_uefa_champs_league","date":"2026-12-09 20:00","kickoff":"2026-12-09 20:00T00:00:00Z","home":"Liverpool FC","away":"FC Porto","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":2},"source":"Saved season results import","fetchedAt":"2026-12-09 20:00T00:00:00Z"}},{"sport":"soccer_uefa_champs_league","date":"2026-12-09 20:00","kickoff":"2026-12-09 20:00T00:00:00Z","home":"Borussia Dortmund","away":"FC Internazionale Milano","noForecast":true,"displayScore":{"fullTime":{"home":2,"away":1},"source":"Saved season results import","fetchedAt":"2026-12-09 20:00T00:00:00Z"}},{"sport":"soccer_uefa_champs_league","date":"2026-12-09 20:00","kickoff":"2026-12-09 20:00T00:00:00Z","home":"Arsenal FC","away":"Real Madrid CF","noForecast":true,"displayScore":{"fullTime":{"home":2,"away":4},"source":"Saved season results import","fetchedAt":"2026-12-09 20:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_conference_league","date":"2025-05-28 19:00","kickoff":"2025-05-28 19:00T00:00:00Z","home":"Real Betis","away":"Chelsea","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":4},"source":"Saved season results import","fetchedAt":"2025-05-28 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_league","date":"2025-05-21 19:00","kickoff":"2025-05-21 19:00T00:00:00Z","home":"Tottenham","away":"Manchester United","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":0},"source":"Saved season results import","fetchedAt":"2025-05-21 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_league","date":"2025-05-08 19:00","kickoff":"2025-05-08 19:00T00:00:00Z","home":"Manchester United","away":"Athletic Club","noForecast":true,"displayScore":{"fullTime":{"home":4,"away":1},"source":"Saved season results import","fetchedAt":"2025-05-08 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_conference_league","date":"2025-05-08 19:00","kickoff":"2025-05-08 19:00T00:00:00Z","home":"Fiorentina","away":"Real Betis","noForecast":true,"displayScore":{"fullTime":{"home":2,"away":2},"source":"Saved season results import","fetchedAt":"2025-05-08 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_conference_league","date":"2025-05-08 19:00","kickoff":"2025-05-08 19:00T00:00:00Z","home":"Chelsea","away":"Djurgardens IF","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":0},"source":"Saved season results import","fetchedAt":"2025-05-08 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_league","date":"2025-05-08 19:00","kickoff":"2025-05-08 19:00T00:00:00Z","home":"Bodo/Glimt","away":"Tottenham","noForecast":true,"displayScore":{"fullTime":{"home":0,"away":2},"source":"Saved season results import","fetchedAt":"2025-05-08 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_league","date":"2025-05-01 19:00","kickoff":"2025-05-01 19:00T00:00:00Z","home":"Tottenham","away":"Bodo/Glimt","noForecast":true,"displayScore":{"fullTime":{"home":3,"away":1},"source":"Saved season results import","fetchedAt":"2025-05-01 19:00T00:00:00Z"}},{"sport":"soccer_uefa_europa_conference_league","date":"2025-05-01 19:00","kickoff":"2025-05-01 19:00T00:00:00Z","home":"Djurgardens IF","away":"Chelsea","noForecast":true,"displayScore":{"fullTime":{"home":1,"away":4},"source":"Saved season results import","fetchedAt":"2025-05-01 19:00T00:00:00Z"}}],"note":"Final scores below are saved season results; forecast outcomes settle only on the live backend."};
const STATIC_RESEARCH = {"backtest":{"first_test_date":"static demo","last_test_date":"static demo","market":{}},"live":{"published":0,"markets":{}},"coverage":{"note":"Static demo snapshot: market coverage needs the live backend.","groups":[]},"forecast_backtest":{}};
var staticRendered = false;
'use strict';
const state = {tab:'board', day:'today', league:'all', phase:'all', data:null, error:null, slip:[], stake:1000, openDetails:{}, openHistory:{}, details:{}, detailLoading:{}, research:null, results:null, resultsError:null, resultsFilter:'today', resultsShareNote:'', historyShareNote:'', todayShareNote:'', todayShareDate:null, saveFallback:null, shareId:null, shareNote:''};
const dkDeepLink=new URLSearchParams(location.search).get('desk')==='v2';if(dkDeepLink)state.tab='desk';
window.state=state;
const app=document.querySelector('#app'), nav=document.querySelector('#nav');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const price=n=>Number(n).toFixed(2);
// Old or missing timestamps are not evidence of an executable quote.
const APP_VER='Beta 1.0';
const staleQuote=value=>{const at=Date.parse(value);return !Number.isFinite(at)||at>Date.now()+300000||Date.now()-at>3600000};
const tierLabel=t=>String(t||'').replace(/^Tier 1\b/,'Safe').replace(/^Tier 2\b/,'Standard').replace(/^Tier 3\b/,'Higher risk');
const dateTime=s=>s?new Date(typeof s==='number'?s*1000:s).toLocaleString(undefined,{weekday:'short',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Africa/Lagos',timeZoneName:'short'}):'Not yet available';
const kickedOff=e=>Date.parse(e.commence_time)<=Date.now();
const PLAYED_AFTER_MS = 9000000; // 2.5h past kickoff with no live data counts as played
const longPast = e => kickedOff(e) && Date.now() - Date.parse(e.commence_time) > PLAYED_AFTER_MS;
function matchStatus(e){
 const s=e.scoreData, code=s?.statusCode;
 if(s?.completed===true)return 'finished';
 if(code){
   if(['1H','HT','2H','ET','BT','P','LIVE'].includes(code))return 'inplay';
   if(['NS','TBD'].includes(code))return kickedOff(e)?(longPast(e)?'played':'unknown'):'upcoming';
   return 'unknown';
 }
 if(s?.completed===false && Array.isArray(s.scores) && s.scores.length)return 'inplay';
 return kickedOff(e)?(longPast(e)?'played':'unknown'):'upcoming';
}
function statusText(e){
 const status=matchStatus(e), s=e.scoreData;
 if(status==='finished')return 'Finished';
 if(status==='inplay')return (s?.statusLong||'In play')+(s?.elapsed!=null?' · '+s.elapsed+"′":'')+' at last check';
 if(status==='unknown')return s?.statusCode&&!['NS','TBD'].includes(s.statusCode)?(s.statusLong||'Status unconfirmed')+' at last check':'Status unconfirmed';
 if(status==='played')return 'Likely finished (time est. · no score update yet)';
 return 'Upcoming';
}
function scoreLine(e){
 const s=e.scoreData;if(!Array.isArray(s?.scores))return null;
 const h=s.scores.find(x=>x.name===e.home_team),a=s.scores.find(x=>x.name===e.away_team);
 return h&&a?`${h.score} - ${a.score}`:null;
}
function bookmaker(e){
  const books=(e.bookmakers||[]).filter(b=>(b.markets||[]).some(m=>m.key==='h2h'&&m.outcomes?.length));
  return books.find(b=>b.markets.some(m=>m.key==='h2h' && m.outcomes.some(o=>o.name==='Draw'))) || books[0];
}
function options(e){
  const book=bookmaker(e); if(!book) return [];
  const market=book.markets.find(m=>m.key==='h2h');
  return [e.home_team,'Draw',e.away_team].map(n=>market.outcomes.find(o=>o.name===n)).filter(o=>o&&Number.isFinite(Number(o.price))&&Number(o.price)>1).map(o=>({name:o.name,price:Number(o.price),book:book.title,updated:market.last_update||book.last_update}));
}
const lagosDate=value=>{const date=new Date(value);return Number.isFinite(date.getTime())?new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Lagos',year:'numeric',month:'2-digit',day:'2-digit'}).format(date):''};
function dayMatch(e){
 const eventDay=lagosDate(e.commence_time), today=lagosDate(Date.now());
 if(state.day==='today')return eventDay===today;
 if(state.day.startsWith('date:'))return eventDay===state.day.slice(5);
 if(state.day==='tomorrow'){const d=new Date(today+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);return eventDay===d.toISOString().slice(0,10)}
 if(state.day==='weekend'){const dow=new Date(eventDay+'T00:00:00Z').getUTCDay();return dow===0||dow===6}
 return true;
}
function header(){return `<header class="head"><div><div class="brand">Sporty<span class="green">Analytics</span><span class="small mono muted" style="font-size:10px;margin-left:7px;letter-spacing:.08em">${APP_VER}</span></div><div class="status"><span class="dot"></span> FIXTURES, ODDS & SCORES</div></div><div class="topright small mono muted">${esc(dateTime(Date.now()/1000))}<br><span class="gold">Lagos time · UK odds</span><br><a href="${API_BASE}/admin" style="color:#76e9a9">Admin panel</a></div></header>`}
function dataBanner(){
 if(!state.data)return `<div class="banner ${state.error?'warn':''}">${state.error?esc(state.error):'<span class="spinner"></span> Loading saved fixtures, odds and scores…'}</div>`;
 const leagues=state.data.leagues, oddsTimes=leagues.filter(l=>l.fetchedAt).map(l=>l.fetchedAt), football=state.data.football||{};
 const failed=leagues.filter(l=>l.error||l.stale||!l.fetchedAt), issues=[...(football.errors||[]),...failed.map(l=>l.name+' odds not loading')];if(football.collectorCredentials?.configured===false)issues.unshift('Match scores feed is not connected yet');if(state.data.oddsCollectorCredentials?.enabled===true&&state.data.oddsCollectorCredentials?.configured===false)issues.unshift('Live odds feed is not connected yet');if(oddsTimes.length&&Date.now()/1000-Math.min(...oddsTimes)>3600)issues.push('Saved odds are over an hour old, so picks are on pause');
 return `<div class="banner ${issues.length||state.error?'warn':''}"><strong>${issues.length||state.error?'Some data may be delayed':'Live fixtures & odds'}</strong> · ${state.error?esc(state.error):issues.length?esc(issues.join(' · ')):'Data updates automatically.'}<br><span class="small">Scores checked: ${esc(dateTime(football.liveFetchedAt))} · Odds updated: ${esc(dateTime(oddsTimes.length?Math.min(...oddsTimes):null))}<br>Fixtures refresh every 15 minutes; odds update a few times a day to save data credit.</span></div>`;
}
function infoMeta(r){
 if(!r)return '<div class="small muted">Not available.</div>';
 const stamp=r.fetchedAt?'Last checked '+esc(dateTime(r.fetchedAt)):'Not checked';
 return `<div class="footnote">${stamp}${r.error?' · <span style="color:var(--gold)">'+esc(r.error)+'</span>':''}</div>`;
}
function section(title,content,meta){return `<section class="detail-section"><div class="detail-title">${esc(title)}</div><div class="detail-body">${content}</div>${meta===false?'':infoMeta(meta)}</section>`}
function formatCoach(r){
 const values=(r?.data||[]).map(x=>x.name).filter(Boolean);
 return values.length?esc(values.join(' · ')):'<span class="muted">No coach records returned.</span>';
}
function formatStats(r){
 const v=r?.data?.[0];if(!v)return '<span class="muted">No team statistics returned.</span>';
 const f=v.fixtures||{},g=v.goals||{};
 const num=x=>x===null||x===undefined?'—':esc(x);
 return `Played: home ${num(f.played?.home)}, away ${num(f.played?.away)}<br>Wins: home ${num(f.wins?.home)}, away ${num(f.wins?.away)}<br>Goals for: home ${num(g.for?.total?.home)}, away ${num(g.for?.total?.away)}<br>Goals against: home ${num(g.against?.total?.home)}, away ${num(g.against?.total?.away)}`;
}
function formatStandings(r,home,away){
 const rows=(r?.data||[]).flatMap(x=>(x.league?.standings||[]).flat());
 const selected=rows.filter(x=>x.team?.id===home.id||x.team?.id===away.id);
 if(!selected.length)return '<span class="muted">No standings returned for these teams.</span>';
 return selected.map(x=>`<div style="margin-bottom:8px"><b>${esc(x.team.name)}</b> · Rank ${esc(x.rank??'—')} · ${esc(x.points??'—')} pts<br>Home ${esc(x.home?.win??'—')}W ${esc(x.home?.draw??'—')}D ${esc(x.home?.lose??'—')}L · Away ${esc(x.away?.win??'—')}W ${esc(x.away?.draw??'—')}D ${esc(x.away?.lose??'—')}L</div>`).join('');
}
function formatLineups(r){
 const list=r?.data||[];if(!list.length)return '<span class="muted">Lineups not returned yet. They may only be available near kickoff.</span>';
 return list.map(x=>`<div style="margin-bottom:10px"><b>${esc(x.team?.name||'Team')}</b> · ${esc(x.formation||'Formation unavailable')}${x.coach?.name?' · Coach '+esc(x.coach.name):''}<br><span class="muted">Starting XI:</span> ${esc((x.startXI||[]).map(v=>v.player?.name).filter(Boolean).join(', ')||'Unavailable')}<br><span class="muted">Substitutes:</span> ${esc((x.substitutes||[]).map(v=>v.player?.name).filter(Boolean).join(', ')||'Unavailable')}</div>`).join('');
}
function formatInjuries(r){
 const all=r?.data||[], seen=new Set(), list=all.filter(x=>{const key=[x.team?.id,x.player?.id,x.player?.type,x.player?.reason].join('|');if(seen.has(key))return false;seen.add(key);return true});
 if(!list.length)return '<span class="muted">No availability records returned; this does not confirm a full squad.</span>';
 return list.map(x=>`<div>• ${esc(x.team?.name||'Team')} · ${esc(x.player?.name||'Unknown player')} — ${esc(x.player?.reason||x.player?.type||'Unavailable')}</div>`).join('');
}
function formatFootballOdds(r){
 const match=r?.data?.[0];if(!match)return '<span class="muted">No API-Football odds returned for this fixture.</span>';
 const books=(match.bookmakers||[]).filter(b=>(b.bets||[]).some(x=>x.name==='Match Winner')).slice(0,3);
 if(!books.length)return '<span class="muted">No match-winner prices returned.</span>';
 return `<div class="footnote" style="margin-top:0;margin-bottom:8px">Provider odds update: ${esc(dateTime(match.update))} · Not guaranteed current.</div>`+books.map(b=>{
  const bets=b.bets||[], winner=bets.find(x=>x.name==='Match Winner'), btts=bets.find(x=>x.name==='Both Teams Score'), totals=bets.find(x=>x.name==='Goals Over/Under');
  const line=x=>(x?.values||[]).map(v=>`${esc(v.value)} ${esc(v.odd)}`).join(' · ');
  return `<div class="odds-detail"><b>${esc(b.name)}</b><div class="mono small">1X2: ${line(winner)}</div>${btts?`<div class="mono small">BTTS: ${line(btts)}</div>`:''}${totals?`<div class="mono small">Goals: ${line({...totals,values:(totals.values||[]).filter(v=>/2\.5/.test(v.value))})||'2.5 unavailable'}</div>`:''}</div>`;
 }).join('');
}
function seasonSection(fd){
 if(!fd)return section('Current season · football-data.org','<span class="muted">No current-season data loaded.</span>',null);
 if(fd.error)return section('Current season · football-data.org',`<span class="muted">${esc(fd.error)}</span>`,{fetchedAt:fd.tableFetchedAt,error:fd.error});
 const season=fd.season?.startDate?.slice(0,4)||'current';
 const row=(team,venue)=>{
  if(!team||team.error)return `<div class="muted">${esc(team?.error||'Team data unavailable.')}</div>`;
  const format=r=>`${r.played}P · ${r.won}W ${r.draw}D ${r.lost}L · ${r.goalsFor} GF / ${r.goalsAgainst} GA`;
  const quality=team.complete?'Complete for reported standings games':`Incomplete or inconsistent: ${team.derivedMatches} of ${team.played??'?'} reported games; totals do not fully match the table`;
  return `<div class="season-team"><b>${esc(team.name)}</b> · Rank ${esc(team.rank??'—')} · ${esc(team.points??'—')} pts<br><span class="muted">Season overall:</span> ${esc(team.played??'—')}P · ${esc(team.won??'—')}W ${esc(team.draw??'—')}D ${esc(team.lost??'—')}L · ${esc(team.goalsFor??'—')} GF / ${esc(team.goalsAgainst??'—')} GA<br>${fd.hasMatches?`<span class="muted">Home:</span> ${format(team.home)}<br><span class="muted">Away:</span> ${format(team.away)}<br><span class="footnote">${esc(quality)}. ${esc(team.splitSource||'derived from saved completed results')}.${team.lastFive?' Latest results (newest first): '+esc(team.lastFive):''}</span>`:'<span class="muted">Home/away breakdown unavailable.</span>'}</div>`;
 };
 const meta={fetchedAt:fd.tableFetchedAt,error:(fd.warnings||[]).join(' · ')};
 return section('Current season standings & team records · football-data.org',`<div class="footnote" style="margin:0 0 9px">Season starting ${esc(season)} · Completed results checked ${esc(dateTime(fd.matchesFetchedAt))}. Based on completed match results.</div>${row(fd.home,'home')}${row(fd.away,'away')}`,meta);
}
// Saved picks can expire while a page is open. Recheck the time gates locally;
// the server has already enforced the model, injury, market and edge gates.
function visiblePicks(e,p=e.prediction){
 if(!p?.published||!Array.isArray(p.picks)||kickedOff(e)||matchStatus(e)!=='upcoming')return [];
 const now=Date.now()/1000;
 // Picks stay on the card until kickoff even when a saved quote or factor is
 // a few hours old: the odds line below says exactly how old, so hiding the
 // whole card over a slow odds sweep hid good matches for hours at a time.
 return p.picks.filter(x=>Number.isFinite(x.kickoff_timestamp)&&Math.abs(x.kickoff_timestamp-Date.parse(e.commence_time)/1000)<=1&&now<x.kickoff_timestamp);
}
function pickRows(picks,e){
 return picks.map(x=>{
  const label=x.market_label+' · '+x.selection,onSlip=e&&state.slip.some(s=>String(s.eventId)===String(e.id)&&s.name===label),canPick=e&&!kickedOff(e)&&matchStatus(e)==='upcoming',priced=(Number(x.odds)||0)>0;
  return `<div class="prediction-row"><div class="prediction-name"><strong>${esc(x.market_label)} · ${esc(x.selection)}</strong><span class="tier ${String(x.tier).startsWith('Tier 3')?'risk':''}">${esc(tierLabel(x.tier))}</span></div><div class="prediction-metrics"><span>Probability <b>${(x.probability*100).toFixed(1)}%</b></span><span>Odds <b>${x.odds?price(x.odds):'&mdash;'}</b></span><span>Value <b>${x.edge==null?'&mdash;':'+'+(x.edge*100).toFixed(1)+'%'}</b></span><span>Confidence <b>${(x.confidence*100).toFixed(1)}%</b></span></div><div class="footnote">${esc(x.bookmaker)} · Odds checked ${esc(dateTime(x.odds_timestamp))}${Number.isFinite(x.odds_timestamp)&&(Date.now()/1000-x.odds_timestamp)>3600?' <span class="gold">Price is over an hour old. Double-check the bookmaker before you bet.</span>':''}</div><div style="margin-top:8px">${canPick?`<button class="btn secondary" style="padding:8px 14px"data-action="slip-pred" data-event="${esc(e.id)}" data-name="${esc(label)}" data-sel="${esc(x.selection)}" data-mkt="${esc(x.market_label)}" data-price="${Number(x.odds)||0}" data-book="${esc(x.bookmaker||'')}" data-updated="${Number(x.odds_timestamp)||0}" data-match="${esc(e.home_team+' vs '+e.away_team)}" data-kick="${Math.round(Date.parse(e.commence_time)/1000)||0}">${onSlip?'✓ On slip':'Add to slip'}</button>`:''}</div></div>`}).join('');
}
function visibleForecasts(e,p=e.prediction){
 if(!Array.isArray(p?.forecasts)||kickedOff(e)||matchStatus(e)!=='upcoming')return [];
 const now=Date.now()/1000;
 return p.forecasts.filter(x=>{
  const floor=x.adaptive_screening===true?x.screening_floor:.5;
  // Forecasts stay visible pre-kickoff even when their snapshot is a few
  // hours old; the stamps are shown honestly instead of hiding the row.
  return Number.isFinite(x.kickoff_timestamp)&&Math.abs(x.kickoff_timestamp-Date.parse(e.commence_time)/1000)<=1&&now<x.kickoff_timestamp&&Number.isFinite(x.probability)&&x.probability>=0&&x.probability<=1&&Number.isFinite(x.screening_score)&&Number.isFinite(floor)&&floor>=0&&floor<=.5&&x.screening_score>=floor;
 });
}
function forecastRows(forecasts){
 if(!forecasts.length)return '';
 return `<div class="prediction-empty"><div class="experimental-label">MODEL FORECASTS</div>${forecasts.map(x=>`<div class="prediction-row"><div class="prediction-name"><strong>${esc(x.market_label)} · ${esc(x.selection)}</strong><span class="gold">${(x.probability*100).toFixed(1)}% ${x.condition?'conditional':'estimated'}</span></div>${x.condition?`<div class="footnote">${esc(x.condition)} Verify the bookmaker’s rules.</div>`:''}<div class="footnote">Model estimate · computed ${esc(dateTime(x.generatedAt))}${x.condition?` · ${esc(x.condition)}`:''}${x.status_verified===false?' · fixture status unconfirmed':''}</div></div>`).join('')}</div>`;
}

// Requested market only: never treat an unavailable option as a forecast or pick.
function requestedMarketOptions(e){
 if(kickedOff(e)||matchStatus(e)!=='upcoming')return [];
 const hasProxy=visibleForecasts(e).some(f=>f.market==='no_goal_first_5_minutes');
 return (e.requestedMarkets||[]).filter(x=>x?.market==='no_goal_first_5_minutes'&&x.status==='unavailable'&&!hasProxy);
}
function requestedMarketRows(e){
 return requestedMarketOptions(e).map(x=>`<div class="prediction-row"><div class="prediction-name"><strong>${esc(x.label)}</strong><span class="muted">Unavailable</span></div><div class="footnote">${esc(x.reason)} Exact timing and settlement depend on the bookmaker.</div></div>`).join('');
}
function predictionCard(e,p=e.prediction){
 const picks=visiblePicks(e,p),forecasts=visibleForecasts(e,p);
 return `<div class="prediction-box"><div class="prediction-heading"><span>PREDICTIONS</span><span class="small muted">${picks.length?`${picks.length} ${picks.length===1?'pick':'picks'}`:'No pick yet'}</span></div>${picks.length?pickRows(picks,e):'<div class="prediction-empty">No pick for this match yet.</div>'}${forecastRows(forecasts)}${requestedMarketRows(e)}</div>`;
}
function predictionSection(e,p){
 const picks=visiblePicks(e,p),forecasts=visibleForecasts(e,p);
 if(!picks.length){const text=p?.error||'No pick for this match yet.';return section('Picks',`<span class="muted">${esc(text)}</span>`+forecastRows(forecasts)+requestedMarketRows(e),false)}
 return section('Best picks · up to 5',pickRows(picks,e)+forecastRows(forecasts)+requestedMarketRows(e),false);
}

function renderDetails(e){
 const id=e.id, result=state.details[id];
 if(state.detailLoading[id])return '<div class="detail-panel"><span class="spinner"></span> Loading and saving match data…</div>';
 if(!result)return '<div class="detail-panel small muted">Details are not loaded.</div>';
 if(result.error)return `<div class="detail-panel small gold">${esc(result.error)} <button class="btn secondary" data-action="retryDetails" data-fixture="${esc(id)}" data-lookup="${e.footballId?'fb-'+e.footballId:esc(id)}">Try again</button></div>`;
 const d=result.details,h=result.home,a=result.away;
 return `<div class="detail-panel"><div class="small muted" style="margin-bottom:12px">API-Football details · read from saved scheduled data. Last-reported daily detail usage: ${result.detailsUsedToday}/${result.detailsDailyCap}. Published predictions must pass every configured gate; otherwise a reason is shown.</div>`+
 section('Injuries & suspensions',formatInjuries(d.injuries),d.injuries)+section('Lineups',formatLineups(d.lineups),d.lineups)+
 section('Coaches · '+h.name,formatCoach(d.coachHome),d.coachHome)+section('Coaches · '+a.name,formatCoach(d.coachAway),d.coachAway)+
 seasonSection(result.tableData)+predictionSection(e,result.prediction)+
 section('API-Football bookmaker odds',formatFootballOdds(d.odds),d.odds)+
 `<button class="btn secondary" data-action="retryDetails" data-fixture="${esc(id)}" data-lookup="${e.footballId?'fb-'+e.footballId:esc(id)}">Check saved data / retry unavailable</button></div>`;
}
async function loadDetails(id,lookup=id){
 if(state.detailLoading[id])return;
 state.detailLoading[id]=true;render();
 try{const r=await fetch(API_BASE+'/api/match?event='+encodeURIComponent(lookup));if(!r.ok)throw new Error('Could not load match details.');state.details[id]=await r.json()}
 catch(error){state.details[id]={error:error.message}}
 finally{state.detailLoading[id]=false;render()}
}
function card(e){
 const opts=options(e), when=dateTime(e.commence_time), selected=state.slip.find(s=>String(s.eventId)===String(e.id)&&opts.some(o=>o.name===s.name)), score=scoreLine(e), status=matchStatus(e);
 const scoreInfo=e.scoreData?`${esc(e.scoreData.source||'Saved score')} checked: ${esc(dateTime(e.scoreData.fetchedAt))}${e.scoreData.lastUpdate?' · Provider update: '+esc(dateTime(e.scoreData.lastUpdate)):''}`:e.fixtureSource?`${esc(e.fixtureSource)} · fixture checked ${esc(dateTime(e.fixtureFetchedAt))} · score unavailable`:'Score unavailable';
 const canPick=!kickedOff(e)&&status==='upcoming';
 const movement=(e.oddsMovement||[]).filter(x=>x.bookmaker===opts[0]?.book).slice(0,3).map(x=>`${esc(x.name)} ${price(x.previous)} → ${price(x.current)}`).join(' · ');
 return `<article class="card" data-event-card="${esc(e.id)}"><div class="card-top small"><span class="badge mono">${esc(e.leagueName)}</span><span class="muted mono">${esc(when)}</span></div><div class="small ${status==='finished'?'muted':'gold'}" style="margin-top:10px">${esc(statusText(e))}</div><div class="teams"><div class="team">${esc(e.home_team)}</div><span class="${score?'gold mono':'vs'}">${score?esc(score):'VS'}</span><div class="team">${esc(e.away_team)}</div></div><div class="odds-box"><div class="odds-head"><span class="label gold">Match winner · 1X2</span><span class="small muted">${opts.length?esc(opts[0].book):'No 1X2 prices'}</span></div><div class="odds-grid">${opts.map(o=>`<button class="odd ${selected?.name===o.name?'selected':''}" data-action="pick" data-event="${esc(e.id)}" data-name="${esc(o.name)}" ${canPick?'':'disabled title="Selections disabled after scheduled kickoff"'}><span class="small muted">${o.name===e.home_team?'Home':o.name===e.away_team?'Away':'Draw'}</span><strong class="mono">${price(o.price)}</strong></button>`).join('')||'<span class="muted small">Odds unavailable</span>'}</div></div>${predictionCard(e)}<div class="footnote">${scoreInfo}<br>${opts.length?'Bookmaker updated: '+esc(dateTime(opts[0]?.updated))+' · '+(e.cacheStale?'Older odds':'Odds updated '+esc(dateTime(e.cacheFetchedAt))):'No 1X2 prices stored for this fixture yet.'}<br>${movement?'Saved price movement: '+movement+'<br>':''}${opts.length&&staleQuote(opts[0].updated)?'<span class="gold">Price is over an hour old. Double-check the bookmaker before you bet.</span><br>':''}${!opts.length?'No 1X2 prices available right now.':canPick?'Choose an outcome to add it to your slip.':'Odds may no longer be available after kickoff.'}</div><button class="btn secondary" style="margin-top:12px" data-action="details" data-fixture="${esc(e.id)}" data-lookup="${e.footballId?'fb-'+e.footballId:esc(e.id)}">${state.openDetails[e.id]?'Hide match data':'Match data & more odds'}</button> <button class="btn" style="margin-top:12px" data-action="share-open" data-event="${esc(e.id)}">Share image</button>${state.openDetails[e.id]?renderDetails(e):''}</article>`;
}

function dedupeEvents(list){
 const best=new Map(),order=[];
 const score=e=>((e.bookmakers||[]).length*10)+(e.prediction?2:0)+(e.footballId?1:0)+(e.scoreData?1:0);
 for(const e of list||[]){
  const k=[e.home_team,e.away_team,e.commence_time].map(x=>String(x||'').trim().toLowerCase()).join('|');
  if(!best.has(k)){best.set(k,e);order.push(e)}
  else{const prev=best.get(k);if(score(e)>score(prev)){const i=order.indexOf(prev);order[i]=e;best.set(k,e)}}
 }
 return order;
}
function dedupeData(d){if(d&&d.events)d.events=dedupeEvents(d.events);return d}
function board(){
 const data=state.data, events=data?.events||[];
 const visible=events.filter(e=>!['finished','played'].includes(matchStatus(e))&&dayMatch(e)&&(state.league==='all'||state.league.split(',').includes(e.sport_key))&&(state.phase==='all'||matchStatus(e)===state.phase)).sort((a,b)=>{const order={inplay:0,upcoming:1,unknown:2,played:3,finished:4};const diff=order[matchStatus(a)]-order[matchStatus(b)];if(diff)return diff;const dt=new Date(a.commence_time)-new Date(b.commence_time);return matchStatus(a)==='finished'?-dt:dt});
 const days=[['all','All dates'],['today','Today'],['tomorrow','Tomorrow'],['weekend','Weekend']];
 if(state.day.startsWith('date:'))days.push([state.day,'Shared date · '+state.day.slice(5)]);
 const todayList=todayFixtures(data),today=lagosDate(Date.now());
 const lgMap=new Map();for(const l of (data?.leagues||[]))lgMap.set(l.name,(lgMap.get(l.name)||[]).concat(l.key));const CANON=[['Premier League','premier-league,soccer_epl'],['La Liga','la-liga,soccer_spain_la_liga'],['Serie A','serie-a,soccer_italy_serie_a'],['UEFA Champions League','uefa-champions-league'],['UEFA Europa League','uefa-europa-league,soccer_uefa_europa_league'],['UEFA Europa Conference League','uefa-europa-conference-league,soccer_uefa_europa_conference_league'],['UEFA Nations League','uefa-nations-league,soccer_uefa_nations_league']];const COREKS=new Set(['soccer_epl','soccer_spain_la_liga','soccer_italy_serie_a','soccer_uefa_champs_league','soccer_uefa_europa_league','soccer_uefa_europa_conference_league','soccer_uefa_nations_league']);const cnt=new Map();for(const e of events){const k=String(e.sport_key||'');if(!k.startsWith('soccer_')||COREKS.has(k))continue;const cur=cnt.get(k)||[e.leagueName||k,0];cur[1]++;cnt.set(k,cur)}const extra=[...cnt.entries()].map(([k,v])=>[k,v[0],v[1]]).sort((x,y)=>y[2]-x[2]).slice(0,10).map(([k,n])=>[k,n]);const leagues=[['all','All leagues'],...CANON.map(([n,base])=>{const ks=[...new Set(base.split(',').concat(lgMap.get(n)||[]))].filter(Boolean);return [ks.join(','),n]}),...extra];
 const phases=[['all','All fixtures'],['upcoming','Upcoming'],['inplay','In play at update'],['unknown','Status unknown'],['played','Played (est.)']];
 return header()+dataBanner()+`<div class="chips">${days.map(([v,n])=>`<button class="chip ${state.day===v?'active':''}" data-action="day" data-value="${v}">${n}</button>`).join('')}</div><div class="chips">${leagues.map(([v,n])=>`<button class="chip ${state.league===v?'active':''}" data-action="league" data-value="${esc(v)}">${esc(n)}</button>`).join('')}</div><div class="chips">${phases.map(([v,n])=>`<button class="chip ${state.phase===v?'active':''}" data-action="phase" data-value="${v}">${n}</button>`).join('')}</div><div class="card today-share-card"><div class="row"><div><strong>Share today’s fixtures</strong><div class="small muted">${todayList.length} saved fixtures · ${esc(today)} · Lagos time</div></div><div class="share-actions" style="margin-top:0"><button class="btn" data-action="share-today-open" ${todayList.length?'':'disabled'}>Share image</button><button class="btn secondary" data-action="share-today-download" ${todayList.length?'':'disabled'}>Download PNG</button></div></div><div class="footnote">One image for today’s remaining fixtures, regardless of filters. Finished matches are in Results. Forecasts may update; the image is a snapshot.</div>${state.todayShareNote?`<div class="share-note" role="status">${esc(state.todayShareNote)}</div>`:''}${saveHelp('today:'+today)}</div><div class="section"><div><h1>Match <span class="green">Feed</span></h1><p class="small muted">Real fixtures, cached odds and scores</p></div><span class="small mono muted">${visible.length} fixtures</span></div>${visible.length?(()=>{const gs=[],gm=new Map();for(const e of visible){const k=e.leagueName||e.sport_key||'Other';if(!gm.has(k)){gm.set(k,[]);gs.push(k)}gm.get(k).push(e)}return gs.map(g=>`<div style="margin:20px 0 4px"><div style="font-size:14px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#8df5b6;margin-bottom:8px">${esc(g)} <span style="color:#8b95a3;font-weight:600;text-transform:none;letter-spacing:0">\u00b7 ${gm.get(g).length}</span></div><div class="grid">${gm.get(g).map(card).join('')}</div></div>`).join('')})():`<div class="card notice">${state.data?'No fixtures available for these filters.':'Waiting for fixtures.'}</div>`}<div class="footer">Scores can be delayed; prices are saved snapshots, not live quotes. Times shown in Lagos time (WAT). 18+ · Bet responsibly.</div>`;
}
function renderTop(){
 const rows=(state.data?.events||[]).map(e=>({e,picks:visiblePicks(e)})).filter(x=>x.picks.length)
  .sort((a,b)=>b.picks[0].confidence-a.picks[0].confidence||b.picks[0].edge-a.picks[0].edge||Date.parse(a.e.commence_time)-Date.parse(b.e.commence_time)).slice(0,20);
 const content=rows.map(({e,picks},i)=>`<article class="card top-match"><div class="top-match-header"><span class="rankno mono">${String(i+1).padStart(2,'0')}</span><div class="grow"><div class="rank-title">${esc(e.home_team)} vs ${esc(e.away_team)}</div><div class="small muted">${esc(e.leagueName)} · ${esc(dateTime(e.commence_time))} · ${esc(statusText(e))}</div></div></div>${predictionCard(e,{published:true,picks})}<button class="btn" style="margin-top:12px" data-action="share-open" data-event="${esc(e.id)}">Share image</button></article>`).join('');
 const forecasts=(state.data?.events||[]).map(e=>({e,forecasts:visibleForecasts(e)})).filter(x=>x.forecasts.length&&!visiblePicks(x.e).length).sort((a,b)=>b.forecasts[0].screening_score-a.forecasts[0].screening_score||Date.parse(a.e.commence_time)-Date.parse(b.e.commence_time)).slice(0,20);
 const unpriced=forecasts.map(({e,forecasts})=>`<article class="card top-match"><div class="rank-title">${esc(e.home_team)} vs ${esc(e.away_team)}</div><div class="small muted">${esc(e.leagueName)} · ${esc(dateTime(e.commence_time))}</div>${forecastRows(forecasts)}${requestedMarketRows(e)}<button class="btn" style="margin-top:12px" data-action="share-open" data-event="${esc(e.id)}">Share image</button></article>`).join('');
 return header()+dataBanner()+`<div class="section"><div><h1>Top <span class="green">20 Matches</span></h1><p class="small muted">Matches ranked by the model's confidence</p></div><span class="small mono muted">${rows.length} matches</span></div><div class="stack">${content||'<div class="card notice"><strong>No pick yet.</strong><p>No matches pass the model checks right now.</p></div>'}</div>${unpriced?`<div class="section"><div><h2>Model forecasts</h2><p class="small muted">Extra model estimates beyond the top picks.</p></div></div><div class="stack">${unpriced}</div>`:''}<div class="footer">Prices and data update throughout the day. Higher-risk picks need extra care. 18+ · Play responsibly.</div>`;
}
function slipLegProb(s){
 let prob=null;
 const e=(state.data?.events||[]).find(x=>x.id===s.eventId);
 if(e){
  for(const p of visiblePicks(e)){
   const label=String(p.market_label||'').toLowerCase();
   if((label.includes('1x2')||label.includes('winner')||label.includes('match result'))&&p.selection===s.name&&Number.isFinite(p.probability)){prob=p.probability;break}
  }
 }
 if(!Number.isFinite(prob)||prob<=0)prob=1/Math.max(1.01,s.price);
 return Math.min(.99,Math.max(.02,prob));
}

function slipLegsForCode(){
 return state.slip.filter(s=>{const parts=String(s.match||'').split(' vs ');return parts.length===2&&String(s.name||'');}).map(s=>{
  const [home,away]=String(s.match).split(' vs ');
  const ev=state.data?.events.find(x=>String(x.id)===String(s.eventId));
  const ko=Math.round(Date.parse(ev&&ev.commence_time?ev.commence_time:'')/1000)||Number(s.kickoffSec)||0;
  const sel=String(s.sel||''),n=String(s.name||'');
  const pick=(sel===home||n===home)?'1':((sel==='Draw'||n==='Draw')?'2':((sel===away||n===away)?'3':'0'));
  if(pick!=='0')return {home,away,pick,kickoff_ms:ko*1000};
  const mkt=s.mkt||(sel&&n.endsWith(sel)?n.slice(0,n.length-(sel.length+3)):'');
  return {home,away,market:mkt,selection:sel||n,kickoff_ms:ko*1000};
 });
}
function slipCodeCard(){
 if(!state.slip.length)return '';
 const r=state.codegen&&state.codegen.result;
 const legs=r&&r.legs?r.legs.map(l=>`<div class="row"><span class="small muted">${esc(l.home)} v ${esc(l.away)} · ${esc(l.pick||'')}</span><b class="mono gold">${price(l.odds)}</b></div>`).join(''):'';
 const missing=r&&r.missing&&r.missing.length?`<div class="small gold" style="margin-top:8px">${r.missing.length} pick${r.missing.length===1?'':'s'} not on SportyBet right now (kept off the code): ${esc(r.missing.join(', '))}</div>`:'';
 return `<div class="card" style="margin-top:12px">
 <h2 style="font-size:18px;font-weight:800;color:#fff;margin:0 0 8px">SportyBet <span class="gold">code</span></h2>
 <p class="small muted" style="margin:0 0 12px">Turns this slip into a real SportyBet booking code: load it in the SportyBet app or open it straight on SportyBet, then stake there.</p>
 <div class="row"><button class="btn" data-action="codegen">${state.codegen&&state.codegen.loading?'Creating…':r&&r.shareCode?'Create a new code':'Create code'}</button>${r&&r.shareCode?'<button class="btn secondary" data-action="copy-code">Copy code</button>':''}</div>${state.slip.length>=3?'<div class="row" style="margin-top:8px"><button class="btn secondary" data-action="slip-split">'+(state.slipsplit&&state.slipsplit.loading?'Splitting… (can take up to 2 min)':'Split into 3 tickets')+'</button></div>':''}
 ${state.codegen&&state.codegen.loading?'<div class="footnote" style="margin-top:10px">Creating your code from live SportyBet prices…</div>':''}
 ${state.codegen&&state.codegen.error?`<div class="small gold" style="margin-top:10px">${esc(state.codegen.error)}</div>`:''}
 ${r&&r.shareCode?`<div style="margin-top:14px;padding:14px;border:2px solid var(--g);border-radius:14px;text-align:center;background:rgba(0,229,113,.08)"><div class="label green">SPORTYBET BOOKING CODE</div><div class="mono" style="font-size:30px;font-weight:900;color:var(--g);letter-spacing:5px;margin:8px 0;animation:codepulse 1.6s ease-in-out infinite">${esc(r.shareCode)}</div>${r.expiry?`<div class="small muted">Valid until ${esc(dateTime(r.expiry))}</div>`:''}</div>${legs?`<div style="margin-top:10px">${legs}</div>`:''}${r.unmapped&&r.unmapped.length?`<div class="small gold" style="margin-top:8px">${r.unmapped.length} pick${r.unmapped.length===1?'':'s'} not on SportyBet for that game yet (kept off the code): ${esc(r.unmapped.map(u=>u.pick+' ('+u.match+')').join(', '))}</div>`:''}${missing}${r.shareURL?`<a class="btn" style="display:inline-block;margin-top:12px;text-decoration:none" href="${esc(r.shareURL)}" target="_blank" rel="noopener">Open on SportyBet</a>`:''}<div class="share-actions" style="margin-top:12px"><button class="btn" data-action="slip-card-share">Share card</button><button class="btn secondary" data-action="slip-card-download">Download PNG</button></div>`:''}
 <div class="footnote" style="margin-top:10px">Every pick on this slip goes into the code when SportyBet offers that market for the game; anything SportyBet doesn't have yet stays on this slip only. Saved prices are indicative; SportyBet's own prices apply when the code loads.</div>${slipSplitHtml()}
 </div>`;
}

function slipSplitHtml(){
 var sp=state.slipsplit;
 if(!sp||sp.loading)return '';
 if(sp.error)return '<div class="small gold" style="margin-top:10px">'+esc(sp.error)+'</div>';
 var ts=sp.tickets||[];
 if(!ts.length)return '';
 var card=function(t){
  if(!t.shareCode)return '<div style="margin-top:10px;padding:12px;border:1px solid #2a3a48;border-radius:12px"><b>'+esc(t.label||'Ticket')+'</b><div class="small gold" style="margin-top:6px">'+esc(t.error||'SportyBet no gree mint this one - try again.')+'</div></div>';
  var legs=(t.legs||[]).map(function(l){return '<div class="row"><span class="small muted">'+esc(l.home)+' v '+esc(l.away)+' · '+esc(l.pick||'')+'</span><b class="mono gold">'+price(l.odds)+'</b></div>';}).join('');
  return '<div style="margin-top:10px;padding:12px;border:2px solid var(--g);border-radius:12px;background:rgba(0,229,113,.06)"><div class="row"><span class="label green">'+esc(t.label||'')+'</span><b class="mono gold">'+(t.totalOdds?price(t.totalOdds)+' odds':'')+'</b></div><div class="mono" style="font-size:24px;font-weight:900;color:var(--g);letter-spacing:4px;margin:6px 0">'+esc(t.shareCode)+'</div><div class="row"><button class="btn secondary" data-action="copy-split" data-code="'+esc(t.shareCode)+'">Copy code</button>'+(t.shareURL?'<a class="btn secondary" style="text-decoration:none" href="'+esc(t.shareURL)+'" target="_blank" rel="noopener">Open on SportyBet</a>':'')+'</div>'+(legs?'<div style="margin-top:8px">'+legs+'</div>':'')+'</div>';
 };
 var out='<div style="margin-top:14px"><h2 style="font-size:16px;font-weight:800;color:#fff;margin:0 0 6px">Split tickets <span class="gold">· 3 codes</span></h2><p class="small muted" style="margin:0 0 4px">Split by how sharp each pick reads: sharpest legs book together, middle in the second, riskiest in the third, so one cut only takes its own small ticket down.</p>'+ts.map(card).join('');
 if(sp.started&&sp.started.length)out+='<div class="small muted" style="margin-top:8px">'+sp.started.length+' game'+(sp.started.length===1?'':'s')+' already started stayed off the split.</div>';
 return out+'</div>';
}

function slipCardCanvas(){
 if(!state.slip.length)return null;
 const withCode=!!(state.codegen&&state.codegen.result&&state.codegen.result.shareCode);
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=Math.max(620,340+120*state.slip.length+(withCode?220:0));const c=canvas.getContext('2d');
 const text=(v,x,y,font,color,maxW)=>{c.font=font;c.fillStyle=color;c.fillText(String(v==null?'':v),x,y,maxW)};
 const clip=(v,n)=>String(v==null?'':v).length>n?String(v).slice(0,n-1)+'…':String(v==null?'':v);
 const total=state.slip.reduce((t,x)=>t*(Number(x.price)||1),1);
 c.fillStyle='#09111b';c.fillRect(0,0,1080,canvas.height);c.fillStyle='#10382f';c.fillRect(0,0,1080,12);
 text('SPORTY ANALYTICS',60,84,'700 30px sans-serif','#00ff87');
 text('SMART SLIP',60,160,'900 64px sans-serif','#ffffff');
 text(state.slip.length+' selection'+(state.slip.length===1?'':'s')+' · combined odds '+price(total),60,208,'500 28px sans-serif','#8aa0b4');
 let y=280;
 for(const s of state.slip){
  c.fillStyle='rgba(255,255,255,0.04)';c.fillRect(50,y-36,980,66);
  text(clip(s.match,34),80,y,'700 27px sans-serif','#ffffff');
  c.textAlign='right';text('@ '+price(s.price),1000,y,'800 27px sans-serif','#ffd54a');c.textAlign='left';
  y+=94;
 }
 if(withCode){
  text('SPORTYBET CODE',60,y+34,'700 26px sans-serif','#8aa0b4');
  c.fillStyle='rgba(0,255,135,0.10)';c.fillRect(50,y+58,980,90);
  c.textAlign='center';text(String(state.codegen.result.shareCode),540,y+120,'900 50px sans-serif','#00ff87');c.textAlign='left';
  y+=190;
 }
 text('Odds from saved snapshots · check the bookmaker before you bet',60,canvas.height-56,'500 22px sans-serif','#8aa0b4');
 return canvas;
}
function slip(){
 let total=state.slip.reduce((t,x)=>t*(Number(x.price)||1),1);
 const legs=state.slip.map(s=>({s,prob:slipLegProb(s)}));
 const ranked=legs.slice().sort((a,b)=>a.prob-b.prob);
 const weakest=legs.length>=2?ranked[0]:null;
 const naira=v=>'\u20a6'+Math.round(v).toLocaleString();
 const saver=legs.length>=2?`<div class="card"><h2 style="font-size:18px;font-weight:800;color:#fff;margin:0 0 8px">Cut-one <span class="gold">saver</span></h2><p class="small muted" style="margin:0 0 12px">One game cut ticket, the whole money go. See the leg wey carry the most risk before you stake.</p><div class="prediction-row"><div class="prediction-name"><strong>Weakest leg: ${esc(weakest.s.match)} · ${esc(weakest.s.name)}</strong><span class="tier">${(weakest.prob*100).toFixed(0)}% chance</span></div><div class="footnote">${weakest.prob>=.5?'The model rate this one pass every other leg, but na still the lowest for the ticket.':'Na this leg dey most likely to cut the ticket.'}</div></div><div class="row" style="margin-top:10px"><span class="small muted">All ${legs.length} legs land</span><b class="mono green">${naira(total*state.stake)}</b></div><div class="row"><span class="small muted">Drop the weak leg, same stake</span><b class="mono gold">${naira((weakest.s.price?total/weakest.s.price:0)*state.stake)}</b></div><div class="footnote" style="margin-top:8px">If the weak leg cut, the full ticket pays \u20a60. Same stake on the other ${legs.length-1} leg${legs.length-1===1?'':'s'} pays ${naira(total/weakest.s.price*state.stake)} at combined odds ${weakest.s.price?price(total/weakest.s.price):"—"}.</div><div style="margin-top:12px">${legs.map(l=>`<div class="row"><span class="small muted">${esc(l.s.name)} · ${(l.prob*100).toFixed(0)}%</span><span class="small mono muted">drop am \u2192 ${naira((l.s.price?total/l.s.price:0)*state.stake)}</span></div>`).join('')}</div><div style="margin-top:12px"><button class="btn" data-action="remove-weakest">Remove the weak leg</button></div><div class="footnote">Model estimates and saved bookmaker prices, indicative only. Odds may have changed; settlement depends on the bookmaker. No bet is placed here.</div></div>`:'';
 return header()+`<div class="section"><div><h1>Smart <span class="gold">Slip</span></h1><p class="small muted">Selections from saved bookmaker prices</p></div><span class="small mono muted">${state.slip.length} selections</span></div><div class="stack">${state.slip.map(s=>`<div class="card row"><div><div class="small muted">${esc(s.match)}</div><strong>${esc(s.name)}</strong><div class="small muted">${esc(s.book)} · ${esc(dateTime(s.updated))}</div>${staleQuote(s.updated)?'<div class="small gold">Older price · check the bookmaker</div>':''}</div><div class="row"><b class="gold mono">${s.price?price(s.price):'&mdash;'}</b><button class="btn secondary danger" data-action="remove" data-event="${esc(s.eventId)}" data-name="${esc(s.name)}" aria-label="Remove ${esc(s.name)}">×</button></div></div>`).join('')||'<div class="card notice">Your slip is empty. Choose a bookmaker outcome on the Match Feed.</div>'}${state.slip.length?`<div class="card"><div class="row"><span class="small muted">Combined odds</span><b class="mono gold">${price(total)}</b></div><hr class="divider"><label class="row"><span class="small muted">Stake (NGN)</span><input class="stake mono" id="stake" type="number" min="0" step="any" value="${esc(state.stake)}"></label><hr class="divider"><div class="row"><span class="small muted">Potential return</span><b id="return" class="mono green">₦${Math.round(total*state.stake).toLocaleString()}</b></div><div class="footnote">Indicative only. Odds may have changed; accumulator availability and settlement depend on the bookmaker. No bet is placed here.</div><div style="margin-top:14px"><button class="btn secondary danger" data-action="clear">Clear slip</button></div></div>`:''}${saver}${slipCodeCard()}</div>`;
}
function renderResults(){
 const data=state.results;
 if(!data)return header()+`<div class="section"><h1>Prediction <span class="green">Results</span></h1></div><div class="card notice">${state.resultsError?esc(state.resultsError):'Loading saved forecast results…'}</div>`;
 const selectedDate=state.resultsFilter==='today'?(data.today||lagosDate(Date.now())):state.resultsFilter==='yesterday'?data.yesterday:state.resultsFilter;
 const matches=(data.matches||[]).filter(m=>selectedDate==='all'?!m.noForecast:m.date===selectedDate&&(state.resultsFilter!=='today'||!!(m.score||m.displayScore)));
 const yesterdayMatches=(data.matches||[]).filter(m=>m.date===data.yesterday);
 const historyShareCard=state.resultsFilter==='all'?`<div class="card results-share-card" style="margin:14px 0"><h2 style="font-size:20px;font-weight:800;color:#fff;margin:0">Share all saved history</h2><p class="small muted">All ${matches.length} saved fixtures in one image, including earlier saved versions. Summary counts latest versions only.</p><div class="share-actions"><button class="btn" data-action="share-history-open" ${matches.length?'':'disabled'}>Share image</button><button class="btn secondary" data-action="share-history-download" ${matches.length?'':'disabled'}>Download PNG</button></div>${state.historyShareNote?`<div class="share-note" role="status">${esc(state.historyShareNote)}</div>`:''}${saveHelp('history')}</div>`:'';
 const counts={win:0,loss:0,void:0,pending:0};for(const m of matches)for(const f of m.forecasts||[])counts[f.outcome]=(counts[f.outcome]||0)+1;
 const monitor=data.monitor||{};
 const monitorWarning=data.footballIssue||(!monitor.running?'Results are not updating automatically right now.':!monitor.footballConfigured&&(!monitor.oddsConfigured||!monitor.oddsEnabled)?'Results are paused; the scores feed is not connected yet.':null);
 const summary=`<div class="results-summary"><span><b class="green">${counts.win}</b> wins</span><span><b class="result-loss">${counts.loss}</b> losses</span><span><b>${counts.void}</b> voids</span><span><b class="gold">${counts.pending}</b> pending</span></div>`;
 const cards=matches.map(m=>{
  const shown=m.score||m.displayScore,score=shown?.fullTime,scoreText=score?`${score.home} – ${score.away}`:'Score unconfirmed';
  const scoresource=shown?`Final score: ${esc(shown.source)} · checked ${esc(dateTime(shown.fetchedAt))}${shown.halfTimeConflict?' · half-time scores conflict; half-based outcomes remain pending':''}${m.displayScore?' · provider-reported, not independently verified; forecast outcomes pending':''}`:esc(m.pendingReason||'Awaiting a verified final score.');
  const formatRows=forecasts=>(forecasts||[]).map(f=>{const name=f.outcome==='win'?'WIN':f.outcome==='loss'?'LOSS':f.outcome==='void'?'VOID':'PENDING';const color=f.outcome==='win'?'green':f.outcome==='loss'?'result-loss':f.outcome==='void'?'muted':'gold';
   const pending=f.outcome==='pending'?(f.market==='no_goal_first_5_minutes'?' · requires verified goal-time data':m.score?' · awaiting verified market statistics or half-time score':m.displayScore?' · awaiting verified regulation-time score':' · awaiting final score'):'';
   const statNote=f.market==='no_goal_first_5_minutes'&&m.goalTiming?` · ${esc(m.goalTiming.source)}: recorded minutes 1–5 inclusive; seconds unavailable`:f.market?.startsWith('corners_')&&m.statistics?.HC!=null&&m.statistics?.AC!=null?` · corners ${esc(m.statistics.HC)} + ${esc(m.statistics.AC)}`:'';
   return `<div class="result-row"><div><div><strong>${esc(f.market_label)}: ${esc(f.selection)}</strong></div><div class="small muted">${esc(f.method||'Forecast')} · ${f.probability==null?'':(Number(f.probability)*100).toFixed(1)+'%'}${statNote}${pending}${f.condition?' · '+esc(f.condition):''}</div></div><b class="${color}">${name}</b></div>`}).join('');
  const earlier=m.earlierSnapshots?.length?`<details class="detail-section" data-history-key="${esc(m.event_key)}" ${state.openHistory[m.event_key]?'open':''} style="margin-top:12px"><summary>Earlier saved versions (${m.earlierSnapshots.length})</summary>${m.earlierSnapshots.map(v=>`<div class="small muted" style="margin-top:12px">Saved ${esc(dateTime(v.generatedAt))}${v.recovered?' · recovered':''}</div>${formatRows(v.forecasts)}`).join('')}</details>`:'';
  return `<article class="card"><div class="card-top small"><span class="badge">${esc(m.sport==='soccer_epl'?'Premier League':m.sport==='soccer_spain_la_liga'?'La Liga':m.sport==='soccer_italy_serie_a'?'Serie A':m.sport==='soccer_uefa_champs_league'?'Champions League':m.sport==='soccer_uefa_europa_league'?'Europa League':m.sport==='soccer_uefa_europa_conference_league'?'Conference League':m.sport==='soccer_uefa_nations_league'?'UEFA Nations League':m.sport)}</span><span class="muted">${esc(dateTime(m.kickoff))}</span></div><div class="result-match"><strong>${esc(m.home)}</strong><b class="gold">${esc(scoreText)}</b><strong>${esc(m.away)}</strong></div><div class="small muted">${scoresource}<br>${m.noForecast?'No saved forecast':`Forecast saved ${esc(dateTime(m.generatedAt))}${m.recovered?' · restored':''}`}</div><div class="result-rows">${formatRows(m.forecasts)}</div>${earlier}</article>`;
 }).join('');
 return header()+`<div class="section"><div><h1>Prediction <span class="green">Results</span></h1><p class="small muted">Latest saved pre-kickoff forecasts · Lagos time</p></div></div><div class="banner">Outcomes settle against reported final results as they come in; unclear scores stay pending. A void is not a loss.</div>${monitorWarning?`<div class="banner"><strong>${data.footballIssue?'Results notice:':'Results update paused:'}</strong> ${esc(monitorWarning)}</div>`:''}<div class="chips"><button class="chip ${state.resultsFilter==='today'?'active':''}" data-action="results-filter" data-value="today">Today · ${esc(data.today||lagosDate(Date.now()))}</button><button class="chip ${(state.resultsFilter==='yesterday'||state.resultsFilter===data.yesterday)?'active':''}" data-action="results-filter" data-value="yesterday">Yesterday · ${esc(data.yesterday)}</button><button class="chip ${state.resultsFilter==='all'?'active':''}" data-action="results-filter" data-value="all">All saved history</button>${!['all','yesterday','today'].includes(state.resultsFilter)&&state.resultsFilter!==data.yesterday?`<button class="chip active" data-action="results-filter" data-value="${esc(state.resultsFilter)}">Shared date · ${esc(state.resultsFilter)}</button>`:''}<button class="chip" data-action="results-refresh">Refresh results</button></div>${summary}${historyShareCard}<div class="grid">${cards||'<div class="card notice">No reported final results for this period yet.</div>'}</div><div class="footer">${esc(data.note)} Results update automatically as reported finals come in.</div><div class="card results-share-card"><h2 style="font-size:20px;font-weight:800;color:#fff;margin:0">Share yesterday’s results</h2><p class="small muted">All ${yesterdayMatches.length} saved ${yesterdayMatches.length===1?'fixture':'fixtures'} for ${esc(data.yesterday)} in one image, including wins, losses and pending outcomes.</p><div class="share-actions"><button class="btn" data-action="share-results-open" ${yesterdayMatches.length?'':'disabled'}>Share image</button><button class="btn secondary" data-action="share-results-download" ${yesterdayMatches.length?'':'disabled'}>Download PNG</button></div>${yesterdayMatches.length?'':'<div class="footnote">No saved forecasts for yesterday to share yet.</div>'}${state.resultsShareNote?`<div class="share-note" role="status">${esc(state.resultsShareNote)}</div>`:''}${saveHelp('daily:'+data.yesterday)}</div>`;
}

function parseResultDay(s){const t=String(s||'');let m=t.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[1]+'-'+m[2]+'-'+m[3];m=t.match(/^(\d{2})-(\d{2})-(\d{2})/);if(m)return '20'+m[3]+'-'+m[2]+'-'+m[1];return null}
function trackStats(data){const s={win:0,loss:0,void:0,pending:0,fixtures:0,days:new Map()};for(const m of(data?.matches||[])){if(!m.forecasts||!m.forecasts.length)continue;s.fixtures++;const day=parseResultDay(m.date||m.kickoff);const counts={win:0,loss:0,void:0,pending:0};for(const f of m.forecasts){const o=['win','loss','void','pending'].includes(f.outcome)?f.outcome:'pending';counts[o]++;s[o]++}if(day&&(counts.win||counts.loss)){const d=s.days.get(day)||{win:0,loss:0};d.win+=counts.win;d.loss+=counts.loss;s.days.set(day,d)}}const settled=s.win+s.loss;s.rate=settled?Math.round(s.win/settled*100):null;return s}
function recordView(){
 const data=state.results;
 if(!data)return `<div class="card notice">Loading the record…</div>`;
 const s=trackStats(data),settled=s.win+s.loss;
 const days=[...s.days.entries()].sort((a,b)=>a[0]<b[0]?1:-1).slice(0,10);
 const dayChips=days.map(([d,c])=>`<button class="chip" data-action="results-date" data-value="${esc(d)}">${esc(d)} · ${c.win}W ${c.loss}L</button>`).join('');
 const summary=`<div class="results-summary"><span><b class="green">${s.win}</b> wins</span><span><b class="result-loss">${s.loss}</b> losses</span><span><b>${s.void}</b> voids</span><span><b class="gold">${s.pending}</b> pending</span></div>`;
 const hero=settled?`<div class="small muted">of settled picks won</div>`:'';
 const rate=settled?`<div class="record-rate">${s.rate}%</div>`:'';
 const daysCard=days.length?`<div class="card"><h2 style="font-size:18px;font-weight:800;color:#fff;margin:0 0 10px">Recent settled days</h2><div class="chips" style="margin-bottom:0">${dayChips}</div><div class="footnote">Tap a day to see every pick and how it finished.</div></div>`:`<div class="card notice">No settled days yet. The record builds as reported final scores come in.</div>`;
 return header()+`<div class="section"><div><h1>Track <span class="green">record</span></h1><p class="small muted">Every saved pick, settled against reported final scores</p></div><span class="small mono muted">${settled} settled</span></div><div class="card record-hero"><div class="label green">SETTLED PICK RECORD</div>${rate}${hero}${summary}<div class="footnote">Based on ${s.fixtures} fixture${s.fixtures===1?'':'s'} with saved forecasts. Only picks saved before kickoff count. A void is not a loss; pending picks are not counted as losses.</div></div>${daysCard}<div class="footer">Every number here comes from saved pre-kickoff forecasts on this site. Results update automatically as reported finals come in. 18+ · Play responsibly.</div>`;
}


async function gameSubmitForm(){
 const name=document.querySelector('#game-name'),phone=document.querySelector('#game-phone');
 if(!name||!phone)return;
 const picks={};
 for(const sel of document.querySelectorAll('select.gsel')){const id=sel.dataset.gm;picks[id]=picks[id]||{};picks[id][sel.dataset.side]=Number(sel.value)}
 if(!name.value.trim()){state.gameNote='Enter your name first.';render();return}
 if(!phone.value.trim()){state.gameNote='Enter the phone number wey go receive the airtime.';render();return}
 const btn=document.querySelector('[data-action=game-submit]');if(btn)btn.disabled=true;
 try{
  const r=await fetch(API_BASE+'/api/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.value.trim(),phone:phone.value.trim(),picks})});
  const j=await r.json();
  if(!r.ok)throw new Error(j.error||'Entry no go through. Try again.');
  try{localStorage.setItem('sportyGame-'+(state.game?.roundId||j.roundId||''),JSON.stringify({name:name.value.trim(),phone:phone.value.trim()}))}catch(e){}
  state.gameNote=null;await loadGame();
 }catch(e){state.gameNote=e.message;if(btn)btn.disabled=false;render()}
}
async function loadGame(){try{const r=await fetch(API_BASE+'/api/game');if(!r.ok)throw new Error('Game feed is not connected yet. Refresh in a moment.');state.game=await r.json();state.gameError=null}catch(e){state.gameError=e.message}if(state.tab==='game')render()}
function gameReceipt(roundId){try{return JSON.parse(localStorage.getItem('sportyGame-'+roundId)||'null')}catch(e){return null}}
function gameView(){
 const data=state.game;
 if(state.gameError&&!data)return header()+`<div class="section"><div><h1>Airtime <span class="green">game</span></h1></div></div><div class="card notice">${esc(state.gameError)}</div>`;
 if(!data)return header()+`<div class="section"><div><h1>Airtime <span class="green">game</span></h1></div></div><div class="card notice">Loading the game…</div>`;
 if(!data.roundId)return header()+`<div class="section"><div><h1>Airtime <span class="green">game</span></h1><p class="small muted">Free to play · no staking</p></div></div><div class="card notice">No game round is running yet. The next round opens soon, right here.</div>`;
 const receipt=gameReceipt(data.roundId);
 const entered=!!receipt;
 const closes=dateTime(data.closesAt);
 const head=header()+`<div class="section"><div><h1>Airtime <span class="green">game</span></h1><p class="small muted">Exact score challenge · free to play</p></div><span class="small mono muted">${data.entries} ${data.entries===1?'entry':'entries'}</span></div>`;
 const prize=`<div class="card"><div class="label green">THE PRIZE</div><div class="row" style="margin-top:8px"><div><strong style="font-size:18px">₦1,000 airtime each · top 3</strong><div class="small muted">Predict the exact score for every match. Exact score correct = 3 points, right winner or draw = 1 point. To collect, you must reach at least ${data.minPoints==null?'':data.minPoints} points when the round settle.</div></div></div><div class="footnote">Round closes ${esc(closes)} Lagos time. One entry per phone number. Free to play, nothing to stake. 18+.</div></div>`;
 if(!data.matches.length)return head+prize+`<div class="card notice">The next round is being set up. Check back shortly.</div>`;
 if(data.closed||entered){
  const rows=(data.leaderboard||[]).map((e,i)=>{const win=data.winners&&data.winners.some(w=>w.phone===e.phone);const pts=e.points==null?'pending':e.points;return `<div class="game-row"><div class="row"><div class="rank"><span class="rankno">${win?'🏆':(i+1)}</span><div class="grow"><div class="rank-title">${esc(e.name)}</div><div class="small muted">${e.settled} of ${data.matches.length} matches settled</div></div></div><b class="mono ${pts==='pending'?'muted':win?'green':''}">${esc(String(pts))}</b></div></div>`}).join('');
  const winnersNote=data.winners&&data.winners.length?`<div class="banner">Winners are in. Top 3 carry ₦1,000 airtime each, and the numbers go get their airtime direct. Congrats!</div>`:
   data.closed?`<div class="banner">Round don close. Scores dey settle as final results come in; winners show here once every match finish. No be free money: you need at least ${data.minPoints==null?'':data.minPoints} points to collect, so if nobody reach am, the round no pay.</div>`:
   `<div class="banner">Your entry don enter for this round ✓ We go contact you here if you make top 3.</div>`;
  const yourEntry=receipt?`<div class="small muted" style="margin-top:8px">Your entry: ${esc(receipt.name)} · ${esc(receipt.phone)}</div>`:'';
  return head+prize+winnersNote+yourEntry+`<div class="card"><h2 style="font-size:18px;font-weight:800;color:#fff;margin:0 0 10px">Leaderboard</h2>${rows||'<div class="small muted">No entries yet.</div>'}<div class="footnote">Exact score correct = 3 points · right winner or draw = 1 point · minimum to collect: ${data.minPoints==null?'':data.minPoints} pts · ties break by earliest entry.</div></div>`;
 }
 const cards=data.matches.map(m=>`<div class="card"><div class="card-top small"><span class="badge">Exact score</span><span class="muted">${esc(dateTime(m.kickoff))}</span></div><div class="teams"><div class="team">${esc(m.home)}</div><span class="vs">VS</span><div class="team">${esc(m.away)}</div></div><div class="row"><span class="small muted">Your prediction</span><div class="row" style="gap:8px"><select class="gsel" data-gm="${esc(m.eventId)}" data-side="h" aria-label="${esc(m.home)} goals">${[0,1,2,3,4,5,6,7,8,9].map(n=>`<option ${n===1?'selected':''}>${n}</option>`).join('')}</select><span class="muted">–</span><select class="gsel" data-gm="${esc(m.eventId)}" data-side="a" aria-label="${esc(m.away)} goals">${[0,1,2,3,4,5,6,7,8,9].map(n=>`<option ${n===1?'selected':''}>${n}</option>`).join('')}</select></div></div></div>`).join('');
 return head+prize+`<div class="stack">${cards}</div><div class="card"><h2 style="font-size:18px;font-weight:800;color:#fff;margin:0 0 10px">Your details</h2><label class="small muted" for="game-name">Name</label><input class="gin" id="game-name" type="text" maxlength="40" autocomplete="name" placeholder="Your name"><label class="small muted" for="game-phone" style="margin-top:10px">Phone number (airtime goes here)</label><input class="gin" id="game-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08031234567"><div style="margin-top:14px"><button class="btn" data-action="game-submit">Enter the round</button></div><div class="footnote">Free to play. One entry per phone number. If you make top 3 AND reach at least ${data.minPoints==null?'':data.minPoints} points when every match settle, we load ₦1,000 airtime on the number you enter.</div>${state.gameNote?`<div class="share-note" role="status">${esc(state.gameNote)}</div>`:''}</div>`;
}

async function loadResults(){try{const r=await fetch(API_BASE+'/api/results');if(!r.ok)throw new Error('Could not load saved forecast results.');state.results=await r.json();state.resultsError=null}catch(e){if(STATIC_RESULTS){state.results=STATIC_RESULTS;state.resultsError=null}else{state.resultsError=e.message}}if(state.tab==='results')render()}
function placeholder(which){return header()+board()}
async function loadResearch(){try{const r=await fetch(API_BASE+'/api/research');if(r.ok)state.research=await r.json()}catch(e){}}
function render(){
 if(state.tab==='wall'||state.tab==='lab')state.tab='board';
 // Preserve expanded history while cache refreshes replace the view.
 for(const details of app.querySelectorAll('details[data-history-key]'))state.openHistory[details.dataset.historyKey]=details.open;
 if(state.tab==='nba'&&window.renderNba)window.renderNba();else if(state.tab==='desk'&&window.renderDesk)window.renderDesk();else app.innerHTML=(state.tab==='board'?board():state.tab==='top'?renderTop():state.tab==='slip'?slip():state.tab==='results'?renderResults():state.tab==='record'?recordView():state.tab==='game'?gameView():placeholder(state.tab))+shareModal();
 nav.innerHTML=[['board','Board'],['nba','Basket'],['desk','Desk'],['top','Top 20'],['record','Record'],['results','Results'],['game','Game'],['slip',`Slip (${state.slip.length})`]].map(([id,label])=>`<button class="${state.tab===id?'active':''}" data-action="tab" data-value="${id}" ${state.tab===id?'aria-current="page"':''}>${label}</button>`).join('');
 if(state.shareId)refreshSharePreview();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const {action,value,event:eventId,name,fixture,lookup}=b.dataset;
 if(action.startsWith('share-')){handleShare(action,eventId,value);return}
 if(action==='details'){state.openDetails[fixture]=!state.openDetails[fixture];if(state.openDetails[fixture]){if(!state.details[fixture])loadDetails(fixture,lookup)}render();return}
 if(action==='retryDetails'){loadDetails(fixture,lookup);return}
 if(action==='game-submit'){gameSubmitForm();return}
if(action==='tab'){state.tab=value;if(value==='nba'&&window.loadNba)window.loadNba();if(value==='desk'&&window.loadDesk)window.loadDesk();if(value==='results'||value==='record')loadResults();if(value==='game')loadGame();window.scrollTo(0,0)}
 else if(action==='results-filter')state.resultsFilter=value;
 else if(action==='results-refresh')loadResults();
else if(action==='results-date'){state.tab='results';state.resultsFilter=value;render();window.scrollTo(0,0)}
 else if(action==='day')state.day=value;
 else if(action==='league')state.league=value;
 else if(action==='phase')state.phase=value;
 else if(action==='clear')state.slip=[];
 else if(action==='remove')state.slip=state.slip.filter(s=>!(String(s.eventId)===String(eventId)&&s.name===name));
 else if(action==='remove-weakest'){const r=state.slip.map(s=>({s,p:slipLegProb(s)})).sort((a,b)=>a.p-b.p);if(r.length>1)state.slip=state.slip.filter(x=>!(String(x.eventId)===String(r[0].s.eventId)&&x.name===r[0].s.name));}
 else if(action==='pick'){
  const event=state.data?.events.find(x=>x.id===eventId), opt=event&&options(event).find(x=>x.name===name); if(!event||!opt||kickedOff(event)||matchStatus(event)!=='upcoming')return;
  const existing=state.slip.find(s=>String(s.eventId)===String(eventId)&&s.name===name);
  state.slip=state.slip.filter(s=>!(String(s.eventId)===String(eventId)&&s.name===name));
  if(!existing)state.slip.push({eventId,name,price:opt.price,book:opt.book,updated:opt.updated,match:event.home_team+' vs '+event.away_team});
 }
 else if(action==='slip-pred'){
  const event=state.data?.events.find(x=>x.id===eventId);
  if(!event||kickedOff(event)||matchStatus(event)!=='upcoming')return;
  const ex=state.slip.find(s=>String(s.eventId)===String(eventId)&&s.name===name);
  state.slip=state.slip.filter(s=>!(String(s.eventId)===String(eventId)&&s.name===name));
  if(!ex)state.slip.push({eventId,name,sel:b.dataset.sel||'',price:Number(b.dataset.price)||0,book:b.dataset.book||'',updated:Number(b.dataset.updated)||0,match:b.dataset.match||'',kickoffSec:Number(b.dataset.kick)||0,mkt:b.dataset.mkt||''});
 }
 else if(action==='codegen'){
  const legs=slipLegsForCode();
  if(!legs.length)state.codegen={error:'Add a pick to the slip first, then cut the code.'};
  else{state.codegen={loading:true};fetch(API_BASE+'/api/booking/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({picks:legs})}).then(r=>r.json()).then(d=>{state.codegen=d&&d.error?{error:d.error}:{result:d};render()}).catch(()=>{state.codegen={error:'Could not reach SportyBet through the site. Try again in a minute.'};render()});}
 }
 else if(action==='copy-code'&&state.codegen&&state.codegen.result&&state.codegen.result.shareCode){try{navigator.clipboard.writeText(state.codegen.result.shareCode)}catch(e){}}
 else if(action==='slip-split'){
  const legs=slipLegsForCode();
  if(legs.length<3)state.slipsplit={error:'Split needs at least 3 games on the slip - add more games first.'};
  else{state.slipsplit={loading:true};render();const show=(d)=>{state.slipsplit=d&&d.error?{error:d.error}:{tickets:(d&&d.tickets)||[],started:(d&&d.started)||[]};render()};const poll=(job,tries)=>fetch(API_BASE+'/api/booking/split-status?key='+encodeURIComponent(job)).then(r=>r.json()).then(d=>{if(d&&d.tickets)show(d);else if(d&&d.status==='running'&&tries<240)setTimeout(()=>poll(job,tries+1),1500);else if(d&&(d.status==='error'||d.error)){state.slipsplit={error:d.error||'Split no complete. Try again in a minute.'};render()}else{state.slipsplit={error:'Split take too long this time. Try again in a minute.'};render()}}).catch(()=>{if(tries<240)setTimeout(()=>poll(job,tries+1),1500);else{state.slipsplit={error:'Could not reach the split. Try again in a minute.'};render()}});const goSplit=(first)=>fetch(API_BASE+'/api/booking/split',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({picks:legs})}).then(r=>r.json()).then(d=>{if(d&&d.job&&(d.status==='started'||d.status==='running'))poll(d.job,0);else if(d&&d.tickets)show(d);else if(d&&d.error){state.slipsplit={error:d.error};render()}else{state.slipsplit={error:'Split no start. Try again in a minute.'};render()}}).catch(()=>{if(first)setTimeout(()=>goSplit(false),3000);else{state.slipsplit={error:'Could not reach the split. Try again in a minute.'};render()}});goSplit(true);}
 }
 else if(action==='copy-split'&&e.target&&e.target.dataset&&e.target.dataset.code){try{navigator.clipboard.writeText(e.target.dataset.code)}catch(err){}}
 else if(action==='slip-card-share'||action==='slip-card-download'){
  const canvas=slipCardCanvas();
  if(!canvas)return;
  canvas.toBlob(blob=>{
   if(!blob){state.shareNote='Could not build the card image. Try again.';render();return}
   const file=new File([blob],'sporty-smart-slip.png',{type:'image/png'});
   if(action==='slip-card-share'&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:'My Smart Slip'}).catch(()=>{})}
   else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sporty-smart-slip.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  },'image/png');
 }
 saveSlip();
 render();
});
document.addEventListener('change',e=>{if(e.target.id==='stake')render()});
window.addToSlip=function(entry){if(!entry||!entry.eventId||!entry.name)return null;const ex=state.slip.find(s=>String(s.eventId)===String(entry.eventId)&&s.name===entry.name);state.slip=state.slip.filter(s=>!(String(s.eventId)===String(entry.eventId)&&s.name===entry.name));if(!ex){state.slip.push(entry);saveSlip();render();return 'added';}saveSlip();render();return 'removed';};
window.slipHas=function(eventId,name){return state.slip.some(s=>String(s.eventId)===String(eventId)&&s.name===name);};
function saveSlip(){try{localStorage.setItem('sportySlip',JSON.stringify({slip:state.slip,stake:state.stake}))}catch(e){}}
document.addEventListener('input',e=>{if(e.target.id==='stake'){state.stake=Math.max(0,Number(e.target.value)||0);document.querySelector('#return').textContent='₦'+Math.round(state.stake*state.slip.reduce((t,x)=>t*(Number(x.price)||1),1)).toLocaleString();saveSlip()}});
let refreshing=false, lastChecked=0, expiryTimer=null, linkedMatchHandled=false;
function schedulePickExpiry(){
 clearTimeout(expiryTimer);const now=Date.now()/1000, deadlines=[];
 for(const e of state.data?.events||[]){
  for(const p of visiblePicks(e)){deadlines.push(p.kickoff_timestamp,p.odds_timestamp+3600,p.injury_timestamp+43200,p.lineup_timestamp+43200);if(!p.experimental_market_consensus)deadlines.push(p.results_timestamp+86400);}
  for(const f of visibleForecasts(e)){deadlines.push(f.kickoff_timestamp,f.generatedAt+43200,f.status_timestamp+43200);deadlines.push(['market_consensus','first5_poisson_proxy'].includes(f.forecast_method)?f.quote_snapshot_timestamp+43200:f.results_timestamp+86400);}
 }
 const next=Math.min(...deadlines.filter(t=>t>now));
 if(Number.isFinite(next))expiryTimer=setTimeout(()=>{render();schedulePickExpiry()},Math.max(50,Math.min((next-now)*1000+100,2147483647)));
}
async function refreshData(){
 if(refreshing)return;
 refreshing=true;lastChecked=Date.now();
 try{const r=await fetch(API_BASE+'/api/fixtures');if(!r.ok)throw new Error('The fixtures service is unavailable.');state.data=dedupeData(await r.json());state.error=null;schedulePickExpiry()}
 catch(e){state.error='Could not update the feed. Showing saved data where available.';if(!state.data||!state.data.events||!state.data.events.length)state.data=STATIC_DATA;}
 finally{
  refreshing=false;if(!(state.tab==='slip'&&document.activeElement?.id==='stake'))render();
  if(!linkedMatchHandled&&state.data){
   linkedMatchHandled=true;const linked=new URLSearchParams(location.search).get('match');
   if(linked){const card=[...document.querySelectorAll('[data-event-card]')].find(x=>x.dataset.eventCard===linked);if(card){card.scrollIntoView({block:'center'});card.style.outline='2px solid #00ff87';}}
  }
 }
}
const sharedResultsDate=new URLSearchParams(location.search).get('resultsDate');
const sharedResultsAll=new URLSearchParams(location.search).get('resultsScope')==='all';
if(sharedResultsDate&&/^\d{4}-\d{2}-\d{2}$/.test(sharedResultsDate)){state.tab='results';state.resultsFilter=sharedResultsDate;loadResults()}else if(sharedResultsAll){state.tab='results';state.resultsFilter='all';loadResults()}
// Shared match links may point outside today; keep their existing deep-link behavior.
if(new URLSearchParams(location.search).get('match')&&!sharedResultsDate&&!sharedResultsAll)state.day='all';
const sharedFixtureDate=new URLSearchParams(location.search).get('fixturesDate');
if(sharedFixtureDate&&/^\d{4}-\d{2}-\d{2}$/.test(sharedFixtureDate)&&!sharedResultsDate&&!sharedResultsAll){state.tab='board';state.day='date:'+sharedFixtureDate}
try{const _savedSlip=JSON.parse(localStorage.getItem('sportySlip')||'null');if(_savedSlip){if(Array.isArray(_savedSlip.slip))state.slip=_savedSlip.slip;if(Number(_savedSlip.stake)>0)state.stake=Number(_savedSlip.stake);}}catch(e){}
render();refreshData();
if(dkDeepLink)document.addEventListener('DOMContentLoaded',function(){if(window.loadDesk)window.loadDesk();});
// Refreshes read local snapshots only; upstream collection is scheduled server-side.
// Refreshes read the local server only, not the football provider.
setInterval(()=>{if(document.visibilityState==='visible'&&!state.shareId){refreshData();if(state.tab==='results')loadResults()}},60*1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!state.shareId&&Date.now()-lastChecked>=60*1000){refreshData();if(state.tab==='results')loadResults()}});

// Image sharing is generated locally from the saved fixture and its currently
// visible predictions. No credentials or provider requests leave the browser.
function shareModal(){
 const daily=state.shareId==='__daily_results__',today=state.shareId==='__today_fixtures__',history=state.shareId==='__history_results__',multi=daily||today||history;const event=multi?null:state.data?.events.find(x=>x.id===state.shareId);if(!event&&!multi)return '';
 const title=daily?'DAILY RESULTS':today?'TODAY’S FIXTURES':history?'ALL SAVED HISTORY':'MATCH CARD',subtitle=daily?('All saved forecasts · '+state.results?.yesterday):today?('All saved fixtures · '+state.todayShareDate):history?('All saved matches and versions · '+(state.results?.matches?.length||0)+' fixtures'):(event.home_team+' vs '+event.away_team);
 return `<div class="share-overlay" role="presentation"><section class="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title"><div class="row"><div><div class="label green">${esc(title)}</div><h2 id="share-title" style="margin:4px 0;font-size:18px">Share as an image</h2></div><button class="btn secondary share-close" data-action="share-close" aria-label="Close share dialog">×</button></div><p class="small muted">${esc(subtitle)}</p>${multi?'<div class="share-preview-scroll"><img id="share-preview" class="share-preview daily-preview" alt="Preview of the generated share image"></div><div class="small muted">Scroll the preview to see every fixture.</div>':'<img id="share-preview" class="share-preview" alt="Preview of the generated share image">'}<div class="share-actions"><button class="btn" data-action="share-native">Share image</button><button class="btn secondary" data-action="share-download">Download PNG</button></div><div class="share-actions"><button class="btn secondary" data-action="share-platform" data-value="whatsapp">WhatsApp</button><button class="btn secondary" data-action="share-platform" data-value="x">X</button><button class="btn secondary" data-action="share-platform" data-value="facebook">Facebook</button></div><div class="footnote">On a phone, every share button here opens the phone's share sheet with the image attached: pick WhatsApp, X or Facebook and the image itself goes with it, not a link. On a computer it downloads the PNG and opens the platform; attach the image manually.</div>${state.shareNote?`<div class="share-note" role="status">${esc(state.shareNote)}</div>`:''}${saveHelp(daily?'daily:'+state.results?.yesterday:today?'today:'+state.todayShareDate:history?'history':'match:'+event.id)}</section></div>`;
}
function shareCanvas(event){
 const picks=visiblePicks(event),forecasts=visibleForecasts(event),isPick=picks.length>0;
 const rows=(picks.length?[...picks.slice(0,5),...forecasts.filter(x=>x.forecast_method==='first5_poisson_proxy')]:forecasts.slice(0,5)).concat(requestedMarketOptions(event).map(x=>({unavailable:true,label:x.label})));
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=790+112*Math.max(1,rows.length);const c=canvas.getContext('2d');
 const rect=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}};
 const text=(s,x,y,font,color,maxWidth)=>{c.font=font;c.fillStyle=color;c.fillText(String(s??''),x,y,maxWidth)};
 const clip=(s,n)=>String(s??'').length>n?String(s).slice(0,n-1)+'…':String(s??'');
 c.fillStyle='#09111b';c.fillRect(0,0,1080,canvas.height);c.fillStyle='#10382f';c.fillRect(0,0,1080,12);
 rect(42,42,996,canvas.height-84,26,'#101b28','#25463b');
 text('SPORTY',76,110,'800 36px system-ui','#f6fff9');text('ANALYTICS',228,110,'800 36px system-ui','#41ee9b');
 text('MATCH SNAPSHOT',77,151,'700 20px system-ui','#90a8a4');
 rect(75,182,930,310,18,'#102923','#245b45');
 text(clip(event.leagueName||'Football',40).toUpperCase(),104,228,'700 21px system-ui','#8df5b6',850);
 text(clip(event.home_team,34),104,292,'800 44px system-ui','#ffffff',850);
 text('VS',104,336,'800 22px system-ui','#6a9b87');
 text(clip(event.away_team,34),104,392,'800 44px system-ui','#ffffff',850);
 text(clip(dateTime(event.commence_time),48)+'  •  '+clip(statusText(event),28),104,450,'500 19px system-ui','#b5c9bf',850);
 const score=scoreLine(event);if(score)text('Last reported score: '+score,104,477,'600 18px system-ui','#f5b623',850);
 text(isPick?'MODEL PICKS':'MODEL FORECASTS',78,548,'800 22px system-ui',isPick?'#70efa4':'#f5b623',900);
 if(!rows.length){
  rect(76,579,928,130,14,'#182331','#2b3d49');
  text('No forecast available for this match.',100,635,'700 28px system-ui','#e8f3ee',850);
  text('Check back closer to kickoff.',100,675,'500 20px system-ui','#a6b9b4',850);
 }
 rows.forEach((p,i)=>{
  const y=574+i*112;rect(76,y,928,98,13,'#162631','#294639');
  if(p.unavailable){
   text(clip(p.label,70),99,y+39,'700 25px system-ui','#edf8f1',670);
   text('UNAVAILABLE',790,y+42,'800 21px system-ui','#a8beb3',195);
   text('Not offered right now',99,y+75,'600 17px system-ui','#a8beb3',850);
   return;
  }
  const label=clip((p.market_label||'Forecast')+' · '+(p.selection||''),70);
  text(label,99,y+39,'700 25px system-ui','#edf8f1',630);
  text((Number(p.probability)*100).toFixed(1)+'%'+(p.condition?'*':''),842,y+42,'800 28px system-ui','#84efac',145);
  const detail=isPick&&p.forecast_method!=='first5_poisson_proxy'?`Odds ${price(p.odds)} · ${p.bookmaker||'Bookmaker'}`:(p.condition?`* ${p.condition.toUpperCase()}`:'MODEL ESTIMATE');
  text(clip(detail,78),99,y+75,'600 17px system-ui','#a8beb3',850);
 });
 const footerY=canvas.height-160;
 text('18+ · Play responsibly.',78,footerY,'600 19px system-ui','#cfddd4',920);
 text('Prices and fixtures can change; double-check before you bet.',78,footerY+32,'500 19px system-ui','#a1b8ad',920);
 const consensus=rows.find(x=>x.forecast_method==='market_consensus');
 text(consensus?'Consensus prices saved: '+dateTime(consensus.quote_snapshot_timestamp):'Image created: '+dateTime(Date.now()/1000),78,footerY+65,'500 17px system-ui','#8ca69c',920);
 text('18+  ·  PLAY RESPONSIBLY',78,footerY+94,'700 18px system-ui','#68d996');
 return canvas;
}
// One complete, locally generated image for every saved forecast yesterday.
function yesterdayResults(data){return (data?.matches||[]).filter(m=>m.date===data.yesterday)}
function dailyResultsCanvas(data){
 const matches=yesterdayResults(data);if(!matches.length)throw new Error('No saved results for yesterday.');
 const canvas=document.createElement('canvas'),measure=canvas.getContext('2d');if(!measure)throw new Error('Canvas is unavailable.');
 function wrap(s,font,width){
  measure.font=font;const lines=[];let line='';
  for(const word of String(s??'').split(/\s+/).filter(Boolean)){
   if(line&&measure.measureText(line+' '+word).width>width){lines.push(line);line=''}
   if(measure.measureText(word).width>width){
    for(const ch of Array.from(word)){if(line&&measure.measureText(line+ch).width>width){lines.push(line);line=''}line+=ch}
   }else line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);return lines.length?lines:[''];
 }
 const counts={win:0,loss:0,void:0,pending:0};
 const sections=matches.map(m=>{
  const title=wrap((m.home||'Home')+'  vs  '+(m.away||'Away'),'800 32px system-ui',660);
  const rows=(m.forecasts||[]).map(f=>{
   const status=['win','loss','void','pending'].includes(f.outcome)?f.outcome:'pending';counts[status]++;
   const label=wrap((f.market_label||'Forecast')+' · '+(f.selection||''),'700 25px system-ui',680);
   const prob=typeof f.probability==='number'&&Number.isFinite(f.probability)?(f.probability*100).toFixed(1)+'% · ':'';
   const method=(f.method||'Model estimate');
   const cornerNote=f.market?.startsWith('corners_')&&m.statistics?.HC!=null&&m.statistics?.AC!=null?' · corners '+m.statistics.HC+' + '+m.statistics.AC+' (API-Football)':'';
   const timingNote=f.market==='no_goal_first_5_minutes'&&m.goalTiming?' · API-Football goal minutes 1–5; seconds unavailable':'';
   const note=prob+method+cornerNote+timingNote+(f.condition?' · '+f.condition:'');
   const details=wrap(note,'500 18px system-ui',680);
   return {label,details,status,height:Math.max(76,18+label.length*32+details.length*23)};
  });
  const shown=m.score||m.displayScore,ht=m.score?.halfTime;const source=shown?.source?('Final score: '+shown.source+' · checked '+dateTime(shown.fetchedAt)+(ht?' · half-time '+ht.home+'–'+ht.away:'')+(m.displayScore?' · regulation time unverified; outcomes pending':'')):(m.pendingReason||'Awaiting verified final score.');
  const sourceLines=wrap(source,'500 18px system-ui',830);
  const saved=wrap('Forecast saved: '+dateTime(m.generatedAt)+(m.recovered?' · restored':''),'500 18px system-ui',830);
  const headerHeight=70+title.length*39+sourceLines.length*23+saved.length*23+16;
  return {match:m,title,rows,sourceLines,saved,headerHeight,height:headerHeight+rows.reduce((n,r)=>n+r.height,0)+22};
 });
 const footerLines=[
  'Outcomes settle against reported final results.',
  'Draw-no-bet draws are void. Pending means the score is not yet reported.',
  '18+ · Play responsibly.'
 ].flatMap(s=>wrap(s,'500 20px system-ui',910));
 const height=340+sections.reduce((n,s)=>n+s.height+20,0)+footerLines.length*27+105;
 // Keep an exceptionally long single image within common mobile canvas limits.
 // Scale the entire layout rather than dropping any match or forecast.
 const scale=Math.min(1,Math.sqrt(12000000/(1080*height)),15000/height);
 canvas.width=Math.max(1,Math.floor(1080*scale));canvas.height=Math.max(1,Math.ceil(height*scale));
 const c=canvas.getContext('2d');if(!c)throw new Error('Canvas is unavailable.');c.scale(scale,scale);
 const rect=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}};
 const text=(s,x,y,font,color)=>{c.font=font;c.fillStyle=color;c.fillText(String(s??''),x,y)};
 const drawLines=(ls,x,y,dy,font,color)=>{for(const line of ls){text(line,x,y,font,color);y+=dy}return y};
 c.fillStyle='#09111b';c.fillRect(0,0,1080,height);c.fillStyle='#10382f';c.fillRect(0,0,1080,12);
 text('SPORTY',54,76,'800 36px system-ui','#f6fff9');text('ANALYTICS',206,76,'800 36px system-ui','#41ee9b');
 text('YESTERDAY’S FORECAST RESULTS',54,122,'800 25px system-ui','#b9ddd0');
 text(data.yesterday+'  ·  LAGOS TIME',54,164,'700 24px system-ui','#f5b623');
 text(matches.length+' '+(matches.length===1?'FIXTURE':'FIXTURES')+'  ·  LATEST SAVED SNAPSHOT',54,199,'600 20px system-ui','#a6b9b4');
 rect(46,225,988,76,15,'#102923','#245b45');
 const summary=[counts.win+' WINS',counts.loss+' LOSSES',counts.void+' VOIDS',counts.pending+' PENDING'];
 const colors=['#73eaa3','#ff9e9e','#bac8c4','#f5b623'];summary.forEach((s,i)=>text(s,70+i*230,273,'800 24px system-ui',colors[i]));
 let y=325;
 const sportName=s=>({'soccer_epl':'PREMIER LEAGUE','soccer_spain_la_liga':'LA LIGA','soccer_italy_serie_a':'SERIE A','soccer_uefa_champs_league':'CHAMPIONS LEAGUE','soccer_uefa_europa_league':'EUROPA LEAGUE','soccer_uefa_europa_conference_league':'CONFERENCE LEAGUE','soccer_uefa_nations_league':'UEFA NATIONS LEAGUE'}[s]||'FOOTBALL');
 for(const section of sections){
  const m=section.match;rect(46,y,988,section.height,18,'#101b28','#294639');
  text(sportName(m.sport),72,y+36,'700 19px system-ui','#8df5b6');
  let pos=drawLines(section.title,72,y+78,39,'800 32px system-ui','#f6fff9');
  const score=(m.score||m.displayScore)?.fullTime;const scoreText=score?score.home+' – '+score.away:'PENDING';
  c.font='800 32px system-ui';c.fillStyle=score?'#f5b623':'#c1ccca';c.textAlign='right';c.fillText(scoreText,1002,y+78);c.textAlign='left';
  pos=drawLines(section.sourceLines,72,pos+3,23,'500 18px system-ui','#a8beb3');
  pos=drawLines(section.saved,72,pos,23,'500 18px system-ui','#a8beb3')+8;
  for(const row of section.rows){
   c.strokeStyle='#294639';c.lineWidth=1;c.beginPath();c.moveTo(72,pos);c.lineTo(1008,pos);c.stroke();
   let ly=drawLines(row.label,72,pos+29,32,'700 25px system-ui','#edf8f1');
   drawLines(row.details,72,ly,23,'500 18px system-ui','#a8beb3');
   const color={win:'#73eaa3',loss:'#ff9e9e',void:'#c1ccca',pending:'#f5b623'}[row.status];
   c.font='800 22px system-ui';c.fillStyle=color;c.textAlign='right';c.fillText(row.status.toUpperCase(),1000,pos+30);c.textAlign='left';
   pos+=row.height;
  }
  y+=section.height+20;
 }
 y+=20;y=drawLines(footerLines,54,y,27,'500 20px system-ui','#b4c9be');
 text('IMAGE CREATED '+dateTime(Date.now()/1000),54,y+16,'500 17px system-ui','#8ca69c');
 return canvas;
}
// Compact, two-column local image: every fixture scheduled for the Lagos day.
function todayFixtures(data,day=lagosDate(Date.now())){
 return (data?.events||[]).filter(e=>{try{return lagosDate(e.commence_time)===day&&!['finished','played'].includes(matchStatus(e))}catch(err){return false}})
  .sort((a,b)=>Date.parse(a.commence_time)-Date.parse(b.commence_time)||String(a.home_team).localeCompare(String(b.home_team)));
}
function todayFixturesCanvas(data,day){
 const events=todayFixtures(data,day);if(!events.length)throw new Error('No saved fixtures for today.');
 const canvas=document.createElement('canvas'),measure=canvas.getContext('2d');if(!measure)throw new Error('Canvas unavailable');
 function wrap(value,font,width){
  measure.font=font;const out=[];let line='';
  for(const word of String(value??'').split(/\s+/).filter(Boolean)){
   if(line&&measure.measureText(line+' '+word).width>width){out.push(line);line=''}
   if(measure.measureText(word).width>width){for(const ch of Array.from(word)){if(line&&measure.measureText(line+ch).width>width){out.push(line);line=''}line+=ch}}
   else line+=(line?' ':'')+word;
  }
  if(line)out.push(line);return out.length?out:[''];
 }
 const width=1080,pad=36,gap=20,cw=494,textWidth=454,labelWidth=338;
 let forecastTotal=0,pickTotal=0,withForecast=0;
 const sections=events.map(e=>{
  const picks=visiblePicks(e),forecasts=visibleForecasts(e);pickTotal+=picks.length;forecastTotal+=forecasts.length;if(picks.length||forecasts.length)withForecast++;
  const teams=wrap((e.home_team||'Home')+' vs '+(e.away_team||'Away'),'800 24px system-ui',textWidth);
  const when=wrap(dateTime(e.commence_time)+' · '+statusText(e),'500 16px system-ui',textWidth);
  const score=scoreLine(e);const scoreLines=score?wrap('Last saved score: '+score+' · '+(e.scoreData?.source||'saved feed'),'600 16px system-ui',textWidth):[];
  const options=[...picks.map(f=>({f,kind:'pick'})),...forecasts.map(f=>({f,kind:'forecast'}))];
  const rows=options.map(({f,kind})=>{
   const label=wrap((f.market_label||'Forecast')+' · '+(f.selection||''),'700 19px system-ui',labelWidth);
   const probability=typeof f.probability==='number'&&Number.isFinite(f.probability)&&f.probability>=0&&f.probability<=1?(f.probability*100).toFixed(1)+'%':'—';
   let detail=kind==='pick'?'MODEL PICK'+(typeof f.odds==='number'?' · ODDS '+price(f.odds):'')+(f.bookmaker?' · '+f.bookmaker:''):'MODEL ESTIMATE';
   if(f.condition)detail+=' · '+f.condition;
   if(f.status_verified===false)detail+=' · STATUS UNCONFIRMED';
   const note=wrap(detail,'600 14px system-ui',textWidth);
   return {label,note,probability,kind,height:10+label.length*24+note.length*18+8};
  });
  if(!rows.length)rows.push({label:['No current forecast available'],note:['Check the latest saved fixture status.'],probability:'',kind:'empty',height:58});
  for(const m of requestedMarketOptions(e)){
   const label=wrap(m.label,'700 19px system-ui',labelWidth),note=wrap('UNAVAILABLE','600 14px system-ui',textWidth);
   rows.push({label,note,probability:'',kind:'empty',height:10+label.length*24+note.length*18+8});
  }
  const league=wrap((e.leagueName||'Football').toUpperCase(),'700 15px system-ui',textWidth);
  const headerHeight=20+league.length*19+teams.length*29+when.length*20+scoreLines.length*20+8;
  return {league,teams,when,scoreLines,rows,height:headerHeight+rows.reduce((sum,r)=>sum+r.height,0)+14,headerHeight};
 });
 const footer=[
  'Selections may overlap.',
  'Draw-no-bet draws are void; verify bookmaker rules.',
  'Saved prices, fixture status and forecasts can expire or change. 18+ · Play responsibly.'
 ].flatMap(x=>wrap(x,'500 17px system-ui',1000));
 const pairs=[];for(let i=0;i<sections.length;i+=2){const a=sections[i],b=sections[i+1];pairs.push({a,b,height:Math.max(a.height,b?.height||0)})}
 const height=230+pairs.reduce((sum,p)=>sum+p.height+gap,0)+footer.length*23+100;
 const scale=Math.min(1,Math.sqrt(12000000/(width*height)),15000/height);
 canvas.width=Math.max(1,Math.floor(width*scale));canvas.height=Math.max(1,Math.ceil(height*scale));
 const c=canvas.getContext('2d');if(!c)throw new Error('Canvas unavailable');c.scale(scale,scale);
 const rect=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}};
 const text=(s,x,y,font,color)=>{c.font=font;c.fillStyle=color;c.fillText(String(s??''),x,y)};
 const lines=(arr,x,y,dy,font,color)=>{for(const s of arr){text(s,x,y,font,color);y+=dy}return y};
 c.fillStyle='#09111b';c.fillRect(0,0,width,height);c.fillStyle='#10382f';c.fillRect(0,0,width,10);
 text('SPORTY',40,65,'800 32px system-ui','#f6fff9');text('ANALYTICS',175,65,'800 32px system-ui','#41ee9b');
 text('TODAY’S FIXTURES & FORECASTS',40,105,'800 23px system-ui','#cce7da');
 text(day+' · LAGOS TIME',40,140,'700 20px system-ui','#f5b623');
 text(events.length+' FIXTURES · '+withForecast+' WITH CURRENT FORECASTS OR PICKS',40,169,'700 16px system-ui','#b2c9bd');
 text(forecastTotal+' FORECASTS · '+pickTotal+' MODEL PICKS',40,195,'600 16px system-ui','#a9c2b4');
 function drawSection(section,x,y){
  if(!section)return;
  rect(x,y,cw,section.height,14,'#101b28','#294639');let q=y+29;
  q=lines(section.league,x+20,q,19,'700 15px system-ui','#8df5b6')+4;
  q=lines(section.teams,x+20,q,29,'800 24px system-ui','#f6fff9')+1;
  q=lines(section.when,x+20,q,20,'500 16px system-ui','#a8beb3');
  q=lines(section.scoreLines,x+20,q,20,'600 16px system-ui','#f5b623')+5;
  for(const row of section.rows){
   c.strokeStyle='#294639';c.lineWidth=1;c.beginPath();c.moveTo(x+20,q);c.lineTo(x+cw-20,q);c.stroke();
   const ly=lines(row.label,x+20,q+22,24,'700 19px system-ui','#edf8f1');
   c.font='800 19px system-ui';c.fillStyle=row.kind==='pick'?'#73eaa3':'#f5b623';c.textAlign='right';c.fillText(row.probability,x+cw-20,q+22);c.textAlign='left';
   lines(row.note,x+20,ly,18,'600 14px system-ui','#a8beb3');q+=row.height;
  }
 }
 let y=225;for(const pair of pairs){drawSection(pair.a,pad,y);drawSection(pair.b,pad+cw+gap,y);y+=pair.height+gap}
 y+=18;y=lines(footer,40,y,23,'500 17px system-ui','#b4c9be');
 text('IMAGE CREATED '+dateTime(Date.now()/1000),40,y+18,'500 15px system-ui','#8ca69c');
 return canvas;
}
async function handleTodayShare(action,platform){
 const day=lagosDate(Date.now());
 if(state.shareId==='__today_fixtures__'&&state.todayShareDate!==day){state.shareId=null;state.shareNote='';state.todayShareNote='The date changed. Refreshing today’s fixtures; please try again.';render();await refreshData();return}
 if(action==='share-today-open'){if(!todayFixtures(state.data,day).length)return;state.todayShareDate=day;state.shareId='__today_fixtures__';state.shareNote='';state.todayShareNote='';render();document.querySelector('.share-close')?.focus();return}
 state.todayShareDate=day;let url;
 try{url=todayFixturesCanvas(state.data,day).toDataURL('image/png');if(!url.startsWith('data:image/png'))throw new Error('Canvas size unsupported')}
 catch(e){if(state.shareId==='__today_fixtures__')state.shareNote='Could not create the full image on this device.';else state.todayShareNote='Could not create the full image on this device.';render();return}
 const filename='sporty-today-fixtures-'+day+'.png',context='today:'+day;
 if(action==='share-today-download'||action==='share-download'){await saveImage(url,filename,context);return}
 if(action==='share-native'){
  try{const file=imageFileNamed(url,filename),payload={files:[file],title:'Sporty Analytics fixtures',text:'Fixtures and forecasts for '+day+' · Sporty Analytics'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
   await saveImage(url,filename,context);
  }catch(e){if(e?.name!=='AbortError')await saveImage(url,filename,context)}
  return;
 }
 if(action==='share-platform'){
  try{const file=imageFileNamed(url,filename),payload={files:[file],title:'Sporty Analytics fixtures',text:'Fixtures and forecasts for '+day+' · Sporty Analytics'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
  }catch(e){if(e?.name==='AbortError')return}
  try{downloadNamed(url,filename,context)}catch(e){state.shareNote='Your browser blocked the download; use the image preview to save it.';render();return}
  const link=new URL(location.href);link.searchParams.delete('match');link.searchParams.delete('resultsDate');link.searchParams.delete('resultsScope');link.searchParams.set('fixturesDate',day);
  const txt='Fixtures and forecasts for '+day+' · Sporty Analytics';
  const targets={whatsapp:'https://wa.me/?text='+encodeURIComponent(txt+' '+link.toString()),x:'https://twitter.com/intent/tweet?text='+encodeURIComponent(txt)+'&url='+encodeURIComponent(link.toString()),facebook:'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link.toString())};
  if(targets[platform])window.open(targets[platform],'_blank','noopener,noreferrer');
  state.shareNote='Download requested. Attach the PNG manually in '+({whatsapp:'WhatsApp',x:'X',facebook:'Facebook'}[platform]||'your post')+'. If it did not save, view and hold the image below.';render();
 }
}

// Full history, including expandable earlier snapshots, in one measured image.
function historyResultsCanvas(data,requestedScale=2){
 const matches=[...(data?.matches||[])].sort((a,b)=>(b.kickoff||0)-(a.kickoff||0));
 if(!matches.length)throw new Error('No saved forecast history.');
 const canvas=document.createElement('canvas'),measure=canvas.getContext('2d');if(!measure)throw new Error('Canvas unavailable.');
 function wrap(value,font,width){
  measure.font=font;const out=[];let line='';
  for(const word of String(value??'').split(/\s+/).filter(Boolean)){
   if(line&&measure.measureText(line+' '+word).width>width){out.push(line);line=''}
   if(measure.measureText(word).width>width){for(const ch of Array.from(word)){if(line&&measure.measureText(line+ch).width>width){out.push(line);line=''}line+=ch}}
   else line+=(line?' ':'')+word;
  }
  if(line)out.push(line);return out.length?out:[''];
 }
 const counts={win:0,loss:0,void:0,pending:0};let earlierCount=0,earlierRows=0;
 const textWidth=454,labelWidth=335;
 const sections=matches.map(m=>{
  const league=wrap(({soccer_epl:'PREMIER LEAGUE',soccer_spain_la_liga:'LA LIGA',soccer_italy_serie_a:'SERIE A',soccer_uefa_champs_league:'CHAMPIONS LEAGUE',soccer_uefa_europa_league:'EUROPA LEAGUE',soccer_uefa_europa_conference_league:'CONFERENCE LEAGUE',soccer_uefa_nations_league:'UEFA NATIONS LEAGUE'}[m.sport]||'FOOTBALL')+' · '+(m.date||'Date unavailable'),'700 15px system-ui',textWidth);
  const teams=wrap((m.home||'Home')+' vs '+(m.away||'Away'),'800 23px system-ui',textWidth);
  const shown=m.score||m.displayScore,score=shown?.fullTime,scoreText=score?'FINAL '+score.home+' – '+score.away+' · '+(shown.source||'saved source')+(m.displayScore?' · regulation time unverified; outcomes pending':''):'SCORE PENDING · '+(m.pendingReason||'Awaiting verified result');
  const meta=wrap(scoreText,'600 16px system-ui',textWidth);
  const groups=[{title:'LATEST SAVED · '+dateTime(m.generatedAt)+(m.recovered?' · recovered':''),forecasts:m.forecasts||[],latest:true},...(m.earlierSnapshots||[]).map(v=>({title:'EARLIER SAVED · '+dateTime(v.generatedAt)+(v.recovered?' · recovered':''),forecasts:v.forecasts||[],latest:false}))];
  const rows=[];
  for(const g of groups){
   if(!g.latest)earlierCount++;
   const headings=wrap(g.title,'700 14px system-ui',textWidth);rows.push({kind:'heading',lines:headings,height:headings.length*18+10});
   for(const f of g.forecasts){
    const status=['win','loss','void','pending'].includes(f.outcome)?f.outcome:'pending';if(g.latest)counts[status]++;else earlierRows++;
    const label=wrap((f.market_label||'Forecast')+' · '+(f.selection||''),'700 18px system-ui',labelWidth);
    const prob=typeof f.probability==='number'&&Number.isFinite(f.probability)&&f.probability>=0&&f.probability<=1?(f.probability*100).toFixed(1)+'% · ':'';
    const method=(f.method||'MODEL ESTIMATE');
    const corner=f.market?.startsWith('corners_')&&m.statistics?.HC!=null&&m.statistics?.AC!=null?' · CORNERS '+m.statistics.HC+' + '+m.statistics.AC:'';
    const timing=f.market==='no_goal_first_5_minutes'&&m.goalTiming?' · API-FOOTBALL GOAL MINUTES 1–5; SECONDS UNAVAILABLE':'';
    const details=wrap(prob+method+corner+timing+(f.condition?' · '+f.condition:''),'500 14px system-ui',textWidth);
    rows.push({kind:'forecast',label,details,status,height:10+label.length*23+details.length*18+8});
   }
  }
  const header=25+league.length*19+teams.length*28+meta.length*20+5;
  return {league,teams,meta,rows,height:header+rows.reduce((n,r)=>n+r.height,0)+16};
 });
 const dates=matches.map(m=>m.date).filter(Boolean).sort();const dateRange=dates.length?dates[0]+' TO '+dates[dates.length-1]:'DATES UNAVAILABLE';
 const footer=[
  'Summary counts the latest saved version per fixture.',
  'Selections can overlap. Pending means the score is not yet reported.',
  '18+ · Play responsibly.'
 ].flatMap(s=>wrap(s,'500 16px system-ui',1000));
 const pairs=[];for(let i=0;i<sections.length;i+=2){const a=sections[i],b=sections[i+1];pairs.push({a,b,height:Math.max(a.height,b?.height||0)})}
 const height=311+pairs.reduce((n,p)=>n+p.height+20,0)+footer.length*22+95;
 // Lossless PNG at up to twice the original width and height. Keep mobile
 // canvases within a conservative area and dimension budget; never crop rows.
 const mobile=isAppleMobile()||/Android|Mobile/i.test(navigator.userAgent||'');
 const memory=Number(navigator.deviceMemory)||0;
 const areaLimit=mobile?(memory&&memory<=2?12000000:15500000):32000000;
 const dimensionLimit=mobile?16000:30000;
 const scale=Math.min(requestedScale,Math.sqrt(areaLimit/(1080*height)),dimensionLimit/height,dimensionLimit/1080);
 if(scale<.55)throw new Error('History is too large for one readable image on this device.');
 canvas.width=Math.max(1,Math.floor(1080*scale));canvas.height=Math.max(1,Math.ceil(height*scale));
 const c=canvas.getContext('2d');if(!c)throw new Error('Canvas unavailable.');c.scale(scale,scale);
 const rect=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}};
 const text=(s,x,y,font,color)=>{c.font=font;c.fillStyle=color;c.fillText(String(s??''),x,y)};
 const lines=(ls,x,y,dy,font,color)=>{for(const line of ls){text(line,x,y,font,color);y+=dy}return y};
 c.fillStyle='#09111b';c.fillRect(0,0,1080,height);c.fillStyle='#10382f';c.fillRect(0,0,1080,10);
 text('SPORTY',40,61,'800 32px system-ui','#f6fff9');text('ANALYTICS',175,61,'800 32px system-ui','#41ee9b');
 text('ALL SAVED FORECAST HISTORY',40,99,'800 23px system-ui','#cce7da');
 text(dateRange+' · LAGOS TIME',40,132,'700 19px system-ui','#f5b623');
 text(earlierCount+' EARLIER VERSIONS · '+earlierRows+' EARLIER FORECASTS ALSO SHOWN',40,162,'600 16px system-ui','#b2c9bd');
 rect(36,180,1008,92,14,'#102923','#245b45');
 const totals=[['TOTAL MATCHES',matches.length,'#f6fff9'],['FORECAST WINS',counts.win,'#73eaa3'],['FORECAST LOSSES',counts.loss,'#ff9e9e'],['VOIDS',counts.void,'#c1ccca'],['PENDING',counts.pending,'#f5b623']];
 totals.forEach(([label,value,color],i)=>{const x=56+i*196;text(label,x,210,'700 14px system-ui','#a8beb3');text(value,x,252,'800 32px system-ui',color)});
 text('OUTCOME TOTALS COUNT THE LATEST VERSION PER MATCH ONLY',40,291,'600 13px system-ui','#a8beb3');
 function draw(section,x,y){
  if(!section)return;rect(x,y,494,section.height,14,'#101b28','#294639');let pos=y+27;
  pos=lines(section.league,x+20,pos,19,'700 15px system-ui','#8df5b6')+3;
  pos=lines(section.teams,x+20,pos,28,'800 23px system-ui','#f6fff9')+1;
  pos=lines(section.meta,x+20,pos,20,'600 16px system-ui','#f5b623')+5;
  for(const row of section.rows){
   if(row.kind==='heading'){pos=lines(row.lines,x+20,pos+13,18,'700 14px system-ui','#8bbdab')+row.height-row.lines.length*18-13;continue}
   c.strokeStyle='#294639';c.lineWidth=1;c.beginPath();c.moveTo(x+20,pos);c.lineTo(x+474,pos);c.stroke();
   const ly=lines(row.label,x+20,pos+21,23,'700 18px system-ui','#edf8f1');
   c.font='800 17px system-ui';c.fillStyle={win:'#73eaa3',loss:'#ff9e9e',void:'#c1ccca',pending:'#f5b623'}[row.status];c.textAlign='right';c.fillText(row.status.toUpperCase(),x+474,pos+21);c.textAlign='left';
   lines(row.details,x+20,ly,18,'500 14px system-ui','#a8beb3');pos+=row.height;
  }
 }
 let y=300;for(const pair of pairs){draw(pair.a,36,y);draw(pair.b,550,y);y+=pair.height+20}
 y+=15;y=lines(footer,40,y,22,'500 16px system-ui','#b4c9be');text('IMAGE CREATED '+dateTime(Date.now()/1000),40,y+18,'500 15px system-ui','#8ca69c');
 return canvas;
}
// Try the high-resolution PNG first, then smaller complete canvases only if a
// browser rejects that allocation. PNG itself is lossless at every resolution.
function historyImageData(data){
 let error;
 for(const scale of [2,1,.75]){
  try{const canvas=historyResultsCanvas(data,scale),url=canvas.toDataURL('image/png');if(url.startsWith('data:image/png'))return url;throw new Error('Canvas size unsupported')}
  catch(e){error=e;if(e?.message?.includes('too large'))throw e}
 }
 throw error||new Error('Canvas unavailable');
}
async function handleHistoryShare(action,platform){
 if(action==='share-history-open'){if(!(state.results?.matches||[]).length)return;state.shareId='__history_results__';state.shareNote='';state.historyShareNote='';render();document.querySelector('.share-close')?.focus();return}
 let url;try{url=historyImageData(state.results)}
 catch(e){const message=e?.message?.includes('too large')?'History is too large for one readable image on this device; try the yesterday image.':'Could not create the full image on this device.';if(state.shareId==='__history_results__')state.shareNote=message;else state.historyShareNote=message;render();return}
 const filename='sporty-all-saved-history-'+lagosDate(Date.now())+'.png',context='history';
 if(action==='share-history-download'||action==='share-download'){await saveImage(url,filename,context);return}
 if(action==='share-native'){
  try{const file=imageFileNamed(url,filename),payload={files:[file],title:'Sporty Analytics saved history',text:'All saved forecast results · Sporty Analytics'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
   await saveImage(url,filename,context);
  }catch(e){if(e?.name!=='AbortError')await saveImage(url,filename,context)}return;
 }
 if(action==='share-platform'){
  try{const file=imageFileNamed(url,filename),payload={files:[file],title:'Sporty Analytics saved history',text:'All saved forecast results · Sporty Analytics'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
  }catch(e){if(e?.name==='AbortError')return}
  try{downloadNamed(url,filename,context)}catch(e){state.shareNote='Your browser blocked the download; use the preview to save it.';render();return}
  const link=new URL(location.href);link.searchParams.delete('match');link.searchParams.delete('fixturesDate');link.searchParams.delete('resultsDate');link.searchParams.set('resultsScope','all');
  const txt='All saved forecast results · Sporty Analytics';
  const targets={whatsapp:'https://wa.me/?text='+encodeURIComponent(txt+' '+link.toString()),x:'https://twitter.com/intent/tweet?text='+encodeURIComponent(txt)+'&url='+encodeURIComponent(link.toString()),facebook:'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link.toString())};
  if(targets[platform])window.open(targets[platform],'_blank','noopener,noreferrer');
  state.shareNote='Download requested. Attach the PNG manually in '+({whatsapp:'WhatsApp',x:'X',facebook:'Facebook'}[platform]||'your post')+'. If it did not save, view and hold the image below.';render();
 }
}

function dailyName(data){return 'sporty-results-'+data.yesterday+'.png'}
function pngBlob(url){const bytes=atob(url.split(',')[1]),arr=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);return new Blob([arr],{type:'image/png'})}
function imageFileNamed(url,name){return new File([pngBlob(url)],name,{type:'image/png'})}
function prepareImage(url,name,context){
 const blob=pngBlob(url),old=state.saveFallback;
 let localUrl=url;try{if(URL.createObjectURL)localUrl=URL.createObjectURL(blob)}catch(e){}
 state.saveFallback={url:localUrl,name,context,objectUrl:localUrl.startsWith('blob:')};
 if(old?.objectUrl&&old.url!==localUrl){try{URL.revokeObjectURL(old.url)}catch(e){}}
 return blob;
}
function saveHelp(context){
 const f=state.saveFallback;if(!f||f.context!==context)return '';
 return `<details class="save-help"><summary>Having trouble saving? View the image</summary><p>Press and hold the image, then choose <b>Save Image</b> or <b>Download image</b>. If your in-app browser blocks this, open the site in Safari or Chrome.</p><img src="${esc(f.url)}" alt="Image to press and hold to save"><p><a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">Open image in a new tab</a></p></details>`;
}
function startBlobDownload(){
 const f=state.saveFallback,a=document.createElement('a');a.href=f.url;a.download=f.name;a.style.display='none';document.body.appendChild(a);a.click();a.remove();
}
function isAppleMobile(){return /iPhone|iPad|iPod/i.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function setSaveMessage(context,message){
 if(context.startsWith('daily:')&&state.shareId!=='__daily_results__')state.resultsShareNote=message;else if(context==='history'&&state.shareId!=='__history_results__')state.historyShareNote=message;else if(context.startsWith('today:')&&state.shareId!=='__today_fixtures__')state.todayShareNote=message;else state.shareNote=message;
 render();
}
async function saveImage(url,name,context){
 let blob;try{blob=prepareImage(url,name,context)}catch(e){setSaveMessage(context,'Could not prepare the image on this device.');return}
 // iOS often ignores automatic downloads in embedded browsers. Its native
 // file-share sheet provides Save Image / Save to Files on supported devices.
 if(isAppleMobile()&&typeof File==='function'&&navigator.share&&navigator.canShare){
  try{
   const file=new File([blob],name,{type:'image/png'});
   if(navigator.canShare({files:[file]})){
    const sharing=navigator.share({files:[file],title:'Sporty Analytics image'});
    setSaveMessage(context,'Choose Save Image or Save to Files in the phone’s share sheet.');
    await sharing;return;
   }
  }catch(e){
   if(e?.name==='AbortError'){setSaveMessage(context,'Save was cancelled. Try again, or view and hold the image below.');return}
  }
 }
 try{startBlobDownload();setSaveMessage(context,'Download requested. Check your Downloads; if nothing happens, view and hold the image below.');}
 catch(e){setSaveMessage(context,'Your browser blocked the download. View and hold the image below to save it.');}
}
function downloadNamed(url,name,context){prepareImage(url,name,context);startBlobDownload()}
async function handleDailyShare(action,platform){
 const today=lagosDate(Date.now()),day=new Date(today+'T00:00:00Z');day.setUTCDate(day.getUTCDate()-1);
 if(state.results?.yesterday!==day.toISOString().slice(0,10)){
  state.shareId=null;state.shareNote='';state.resultsShareNote='The date changed. Refreshing yesterday’s results; please try again.';render();await loadResults();return;
 }
 if(action==='share-results-open'){if(!yesterdayResults(state.results).length)return;state.shareId='__daily_results__';state.shareNote='';state.resultsShareNote='';render();document.querySelector('.share-close')?.focus();return}
 let url;
 try{url=dailyResultsCanvas(state.results).toDataURL('image/png');if(!url.startsWith('data:image/png'))throw new Error('Canvas size unsupported')}
 catch(err){if(state.shareId==='__daily_results__')state.shareNote='Could not create the full image on this device.';else state.resultsShareNote='Could not create the full image on this device.';render();return}
 const filename=dailyName(state.results);
 if(action==='share-results-download'||action==='share-download'){await saveImage(url,filename,'daily:'+state.results.yesterday);return}
 if(action==='share-native'){
  try{const file=imageFileNamed(url,filename),payload={files:[file],title:'Sporty Analytics results',text:'Forecast results for '+state.results.yesterday+' · Sporty Analytics'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
   await saveImage(url,filename,'daily:'+state.results.yesterday);
  }catch(err){if(err?.name!=='AbortError')await saveImage(url,filename,'daily:'+state.results.yesterday)}
  return;
 }
 if(action==='share-platform'){
  try{const file=imageFileNamed(url,filename),payload={files:[file],title:'Sporty Analytics results',text:'Forecast results for '+state.results.yesterday+' · Sporty Analytics'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
  }catch(e){if(e?.name==='AbortError')return}
  try{downloadNamed(url,filename,'daily:'+state.results.yesterday)}catch(e){state.shareNote='Your browser blocked the download; use the image preview to save it.';render();return}
  const link=new URL(location.href);link.searchParams.delete('match');link.searchParams.delete('fixturesDate');link.searchParams.delete('resultsScope');link.searchParams.set('resultsDate',state.results.yesterday);
  const txt='Forecast results for '+state.results.yesterday+' · Sporty Analytics';
  const targets={whatsapp:'https://wa.me/?text='+encodeURIComponent(txt+' '+link.toString()),x:'https://twitter.com/intent/tweet?text='+encodeURIComponent(txt)+'&url='+encodeURIComponent(link.toString()),facebook:'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link.toString())};
  if(targets[platform])window.open(targets[platform],'_blank','noopener,noreferrer');
  state.shareNote='Download requested. Attach the PNG manually in '+({whatsapp:'WhatsApp',x:'X',facebook:'Facebook'}[platform]||'your post')+'. If it did not save, view and hold the image below.';render();
 }
}

function shareName(event){return (event.home_team+'-vs-'+event.away_team).normalize('NFKD').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80).toLowerCase()+'.png'}
function refreshSharePreview(){const event=state.data?.events.find(x=>x.id===state.shareId),img=document.querySelector('#share-preview'),daily=state.shareId==='__daily_results__',today=state.shareId==='__today_fixtures__',history=state.shareId==='__history_results__';if(img&&(event||daily||today||history)){try{img.src=history?historyImageData(state.results):(daily?dailyResultsCanvas(state.results):today?todayFixturesCanvas(state.data,state.todayShareDate):shareCanvas(event)).toDataURL('image/png')}catch(err){img.alt=err?.message||'Image preview unavailable; try downloading.'}}}
async function handleShare(action,eventId,platform){
 if(action==='share-open'){state.shareId=eventId;state.shareNote='';render();document.querySelector('.share-close')?.focus();return}
 if(action==='share-close'){state.shareId=null;state.shareNote='';render();return}
 if(action==='share-history-open'||action==='share-history-download'||state.shareId==='__history_results__'){await handleHistoryShare(action,platform);return}
 if(action==='share-results-open'||action==='share-results-download'||state.shareId==='__daily_results__'){await handleDailyShare(action,platform);return}
 if(action==='share-today-open'||action==='share-today-download'||state.shareId==='__today_fixtures__'){await handleTodayShare(action,platform);return}
 const event=state.data?.events.find(x=>x.id===state.shareId);if(!event)return;
 let url;try{url=shareCanvas(event).toDataURL('image/png')}catch(err){state.shareNote='Could not create the image on this device.';render();return}
 if(action==='share-download'){await saveImage(url,shareName(event),'match:'+event.id);return}
 if(action==='share-native'){
  try{
   const file=imageFileNamed(url,shareName(event)),payload={files:[file],title:'Sporty Analytics',text:event.home_team+' vs '+event.away_team+' · Match forecast'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
   await saveImage(url,shareName(event),'match:'+event.id);
  }catch(err){if(err?.name!=='AbortError')await saveImage(url,shareName(event),'match:'+event.id)}
  return;
 }
 if(action==='share-platform'){
  try{const file=imageFileNamed(url,shareName(event)),payload={files:[file],title:'Sporty Analytics',text:event.home_team+' vs '+event.away_team+' · Match forecast'};
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share(payload);return}
  }catch(e){if(e?.name==='AbortError')return}
  try{downloadNamed(url,shareName(event),'match:'+event.id)}catch(e){state.shareNote='Your browser blocked the download; use the image preview to save it.';render();return}
  const matchLink=new URL(location.href);matchLink.searchParams.delete('resultsDate');matchLink.searchParams.delete('fixturesDate');matchLink.searchParams.delete('resultsScope');matchLink.searchParams.set('match',event.id);
  const link=matchLink.toString(),txt=event.home_team+' vs '+event.away_team+' · Sporty Analytics match forecast';
  const targets={whatsapp:'https://wa.me/?text='+encodeURIComponent(txt+' '+link),x:'https://twitter.com/intent/tweet?text='+encodeURIComponent(txt)+'&url='+encodeURIComponent(link),facebook:'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link)};
  if(targets[platform])window.open(targets[platform],'_blank','noopener,noreferrer');
  state.shareNote='Download requested. Attach the PNG manually in '+({whatsapp:'WhatsApp',x:'X',facebook:'Facebook'}[platform]||'your post')+'. If it did not save, view and hold the image below.';render();
 }
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.shareId){state.shareId=null;state.shareNote='';render()}});


/* ===== STATIC DEMO SNAPSHOT LAYER (GitHub Pages build) =====
   This build serves one saved snapshot; the live backend, results feeds and
   match-detail endpoints are not present on static hosting. */
function staticHeader(){return `<header class="head"><div><div class="brand">Sporty<span class="green">Analytics</span><span class="small mono muted" style="font-size:10px;margin-left:7px;letter-spacing:.08em">${APP_VER}</span></div><div class="status"><span class="dot"></span> FIXTURES, ODDS & SCORES</div></div><div class="topright small mono muted">${esc(dateTime(Date.now()/1000))}<br><span class="gold">Lagos time · UK odds</span><br><span class="muted">Static demo</span></div></header>`}
function staticDataBanner(){
 const n=STATIC_DATA.events.length;
 return `<div class="banner"><strong>Static demo snapshot</strong> · ${n} saved fixtures with model forecasts · model probabilities only, no bookmaker prices yet.<br><span class="small">Saved ${esc(STATIC_DATA.built)} · Lagos time (WAT). Free API feeds power the live version; this page shows one saved snapshot, so prices and statuses do not refresh.</span></div>`;
}
function staticVisiblePicks(e,p=e.prediction){
 if(!p?.published||!Array.isArray(p.picks)||kickedOff(e)||matchStatus(e)!=='upcoming')return [];
 return p.picks;
}
function staticVisibleForecasts(e,p=e.prediction){
 if(!Array.isArray(p?.forecasts)||kickedOff(e)||matchStatus(e)!=='upcoming')return [];
 return p.forecasts;
}
function staticRefreshData(){
 state.data=STATIC_DATA;state.error=null;
 if(!staticRendered){staticRendered=true;render();}
 if(!linkedMatchHandled&&state.data){
  linkedMatchHandled=true;const linked=new URLSearchParams(location.search).get('match');
  if(linked){const card=[...document.querySelectorAll('[data-event-card]')].find(x=>x.dataset.eventCard===linked);if(card){card.scrollIntoView({block:'center'});card.style.outline='2px solid #00ff87';}}
 }
}
function staticLoadResults(){state.results=STATIC_RESULTS;if(state.tab==='results')render()}
function staticLoadResearch(){state.research=STATIC_RESEARCH}
function staticLoadDetails(id,lookup=id){state.details[id]={error:'This demo serves a static snapshot; live match details need the full backend.'};render()}

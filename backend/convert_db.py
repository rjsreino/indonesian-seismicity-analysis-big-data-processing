import pandas as pd
import sqlite3

# 1. Load the CSV
csv_file = 'processed_katalog_gempa.csv'
df = pd.read_csv(csv_file)

# 2. Create/Connect to a SQLite database file
db_name = 'earthquakes.db'
conn = sqlite3.connect(db_name)

# 3. Write the data to a table named 'earthquakes'
# index=False prevents adding a separate index column
df.to_sql('earthquakes', conn, if_exists='replace', index=False)

print(f"Success! {csv_file} has been converted to {db_name}")
conn.close()
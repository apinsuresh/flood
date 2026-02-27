import pandas as pd
import json
import numpy as np

file_path = r"C:\Users\apins\.cache\kagglehub\datasets\oladapokayodeabiodun\pluvial-flood-dataset\versions\1\Pluvial_Flood_Dataset.xlsx"
df = pd.read_excel(file_path)

# Sample 50 points based on different susceptibilities
df_sample = pd.concat([
    df[df['SUSCEP'] == 'Very_High'].sample(min(10, len(df[df['SUSCEP'] == 'Very_High'])), random_state=42),
    df[df['SUSCEP'] == 'High'].sample(min(10, len(df[df['SUSCEP'] == 'High'])), random_state=42),
    df[df['SUSCEP'] == 'Moderate'].sample(min(10, len(df[df['SUSCEP'] == 'Moderate'])), random_state=42),
    df[df['SUSCEP'] == 'Low'].sample(min(10, len(df[df['SUSCEP'] == 'Low'])), random_state=42),
    df[df['SUSCEP'] == 'Very_Low'].sample(min(10, len(df[df['SUSCEP'] == 'Very_Low'])), random_state=42),
])

# Tamil Nadu bounds
tn_min_x, tn_max_x = 76.05, 80.34
tn_min_y, tn_max_y = 8.07, 13.52

# Dataset bounds
orig_min_x, orig_max_x = df['X'].min(), df['X'].max()
orig_min_y, orig_max_y = df['Y'].min(), df['Y'].max()

# Map coordinates
df_sample['TN_X'] = np.interp(df_sample['X'], (orig_min_x, orig_max_x), (tn_min_x, tn_max_x))
df_sample['TN_Y'] = np.interp(df_sample['Y'], (orig_min_y, orig_max_y), (tn_min_y, tn_max_y))

json_data = df_sample[['TN_X', 'TN_Y', 'Slope', 'SUSCEP', 'Drainage']].to_dict(orient='records')

with open("public/flood_data.json", "w") as f:
    json.dump(json_data, f, indent=4)
print("Saved 50 adapted records to public/flood_data.json")

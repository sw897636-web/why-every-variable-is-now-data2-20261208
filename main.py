import os

ENTRY = "Every variable is data2 because someone's find-and-replace fixed one shadowed 'data', forgot to select the function, and rewrote the whole repo."

os.makedirs("/output", exist_ok=True)
open("/output/entry.txt", "w", encoding="utf-8").write(ENTRY)

import os

ENTRY = "I renamed every variable to data2 and all 214 unused-variable warnings are gone, because every line now uses data2."

os.makedirs("/output", exist_ok=True)
open("/output/entry.txt", "w", encoding="utf-8").write(ENTRY)

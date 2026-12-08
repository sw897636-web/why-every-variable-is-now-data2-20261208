import os

ENTRY = "I renamed every variable to data2 to clear 214 unused-variable warnings: there is now only one variable, and it is used everywhere."

os.makedirs("/output", exist_ok=True)
open("/output/entry.txt", "w", encoding="utf-8").write(ENTRY)

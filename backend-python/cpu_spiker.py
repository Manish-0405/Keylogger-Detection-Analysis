# cpu_spiker.py
# This is a harmless script designed to be detected by our security tool.

print("Running a high-intensity calculation to simulate suspicious activity...")
print("This window can be closed to stop the process.")

x = 0
while True:
    # This simple loop will consume 100% of one CPU core.
    x = x + 1
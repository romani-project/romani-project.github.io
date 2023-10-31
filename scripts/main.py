import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from io import StringIO
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from io import StringIO
from mpl_toolkits.mplot3d import Axes3D  #

# Your data as a string
data = """
Language,Arlije,B-Romani,Gurbet,Kalderaš,Lovara,Servika
Indisch,395,427,434,457,456,453
Iranisch,35,31,48,54,43,44
Armenisch,10,9,16,16,15,17
Griechisch,59,46,101,124,81,54
Rumänisch,0,0,340,430,329,0
Süd-Slawisch,"1,067",221,920,810,135,107
Mazedonisch,262,0,80,0,0,0
Albanisch,23,0,22,0,0,0
Türkisch,108,0,0,0,0,0
Ungarisch,0,361,0,0,645,284
Deutsch,41,905,39,109,296,56
Tschechisch / Slowakisch,0,0,0,0,0,985
"""

# Use StringIO to simulate a file object
data_io = StringIO(data)

# Read the data into a pandas dataframe
df = pd.read_csv(data_io)

# Remove commas and convert counts to integers
for col in df.columns[1:]:
    df[col] = df[col].astype(str).str.replace(',', '').astype(int)

# Create a bar chart for each dialect showing the count for each language
# This loop creates a separate bar chart for each dialect
for dialect in df.columns[1:]:
    plt.figure(figsize=(10,6))
    sns.barplot(x=dialect, y='Language', data=df.sort_values(by=dialect, ascending=False), ci=None, palette='viridis')
    plt.title(f'Number of Languages for each {dialect} Dialect')
    plt.xlabel('Count')
    plt.ylabel('Language')
    plt.tight_layout()
    plt.show()

# Create a heatmap showing the count of each language for each dialect
plt.figure(figsize=(10,6))
sns.heatmap(df.set_index('Language'), annot=True, fmt="d", cmap='viridis')
plt.title('Language count across different Dialects')
plt.xlabel('Dialect')
plt.ylabel('Language')
plt.tight_layout()
plt.show()


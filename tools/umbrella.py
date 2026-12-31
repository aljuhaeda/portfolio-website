"""Rebuilds public/site/umbrella.js: the risk score of each test company, from the shipped BankruptWatch model.
Only reads the BankruptWatch repo, cloned at ../../ml-projects/BankruptWatch. Scores are in half percents (200 trees). Healthy companies at 10% or less are left out."""
import joblib, json, os, warnings, pandas as pd
from sklearn.model_selection import train_test_split
warnings.filterwarnings('ignore')
D = os.path.dirname(os.path.abspath(__file__)); R = D + '/../../../ml-projects/BankruptWatch/'
d = pd.read_csv(R + 'dataset/BankruptData.csv'); d.columns = d.columns.str.strip()
_, X, _, y = train_test_split(d.drop(columns='Bankrupt?'), d['Bankrupt?'], test_size=.2, random_state=42, stratify=d['Bankrupt?'])
p = joblib.load(R + 'model/model.pkl').predict_proba(joblib.load(R + 'model/scaler.pkl').transform(X))[:, 1]
u = (p * 200).round().astype(int); y = y.to_numpy()
red, ok = [sorted((int(v) for v in u[y == k] if k or v > 20), reverse=True) for k in (1, 0)]
assert (len(y), len(red)) == (1364, 44) and sum(v > 100 for v in red) == 25 and sum(v > 100 for v in ok) == 37  # results.json
open(D + '/../public/site/umbrella.js', 'w').write('window.RISK=' + json.dumps(dict(red=red, ok=ok), separators=(',', ':')))
print(len(red), len(ok))

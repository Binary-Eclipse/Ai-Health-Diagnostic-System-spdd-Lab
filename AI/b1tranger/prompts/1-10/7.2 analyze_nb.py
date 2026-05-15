import json
import os
import sys

# Ensure stdout handles UTF-8 correctly
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

notebook_path = r"e:\Git_WIP\3. University repositories\b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab\AI\Shakil\which-disease-do-you-have-100-accuracy.ipynb"

if not os.path.exists(notebook_path):
    print(f"File not found: {notebook_path}")
    exit(1)

with open(notebook_path, 'r', encoding='utf-8') as f:
    nb = json.load(f)

cells = nb.get("cells", [])
print(f"Total cells: {len(cells)}")
markdown_count = sum(1 for c in cells if c['cell_type'] == 'markdown')
code_count = sum(1 for c in cells if c['cell_type'] == 'code')
print(f"Markdown cells: {markdown_count}, Code cells: {code_count}\n")

print("--- NOTEBOOK STRUCTURE & FLOW ---")
for idx, cell in enumerate(cells):
    cell_type = cell.get('cell_type')
    if cell_type == 'markdown':
        source = cell.get('source', [])
        text = ''.join(source).strip()
        lines = text.split('\n')
        headings = [l.strip() for l in lines if l.strip().startswith('#')]
        if headings:
            print(f"\n[Cell {idx} - Markdown Header]")
            for h in headings:
                print(f"  {h}")
        elif len(text) > 0:
            snippet = text[:120].replace('\n', ' ')
            if len(text) > 120:
                snippet += "..."
            print(f"  (Info) {snippet}")
    elif cell_type == 'code':
        source = cell.get('source', [])
        code_str = ''.join(source)
        lines = [l.rstrip() for l in code_str.split('\n') if l.strip()]
        
        outputs = cell.get('outputs', [])
        has_output = len(outputs) > 0
        output_types = [o.get('output_type') for o in outputs]
        
        print(f"\n[Cell {idx} - Code] ({len(lines)} lines of code, outputs: {output_types if has_output else 'None'})")
        
        shown_lines = []
        for line in lines:
            line_s = line.strip()
            if line_s.startswith(('import ', 'from ', 'pd.read_csv', 'train_test_split', 'RandomForestClassifier', 'DecisionTreeClassifier', 'SVC', 'GaussianNB', 'plt.', 'sns.', 'accuracy_score', 'confusion_matrix', 'grid_search', 'GridSearchCV', 'fit(', 'predict(')) or 'prognosis' in line_s or 'score' in line_s:
                shown_lines.append(f"  Key: {line_s}")
        
        if not shown_lines:
            for l in lines[:3]:
                shown_lines.append(f"  Code: {l}")
        
        for sl in shown_lines[:8]:
            try:
                print(sl)
            except Exception:
                # Fallback for encoding issues
                print(sl.encode('ascii', errors='replace').decode('ascii'))
            
        for out in outputs:
            if out.get('output_type') == 'stream' and 'text' in out:
                text_lines = ''.join(out['text']).split('\n')
                for tl in text_lines:
                    if any(kw in tl.lower() for kw in ['accuracy', 'score', 'matrix', 'classification_report', 'error', 'failed']):
                        try:
                            print(f"    [Output Text] {tl.strip()}")
                        except Exception:
                            print(f"    [Output Text] {tl.strip().encode('ascii', errors='replace').decode('ascii')}")
            elif out.get('output_type') == 'execute_result' and 'data' in out:
                data = out['data']
                if 'text/plain' in data:
                    plain_text = ''.join(data['text/plain']).strip()
                    if len(plain_text) < 150:
                        try:
                            print(f"    [Result] {plain_text}")
                        except Exception:
                            print(f"    [Result] {plain_text.encode('ascii', errors='replace').decode('ascii')}")

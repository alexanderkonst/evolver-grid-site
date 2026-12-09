import sys,subprocess,weasyprint
src,out,title=sys.argv[1],sys.argv[2],sys.argv[3]
html=subprocess.run(['pandoc',src,'-f','gfm','-t','html'],capture_output=True,text=True).stdout
css='''@page{size:A4;margin:16mm 15mm 16mm 15mm;@bottom-right{content:counter(page);font:9pt 'DejaVu Sans';color:#999}}
body{font:10pt/1.5 'DejaVu Serif',serif;color:#1c1b19}
h1{font:600 26pt/1.1 'DejaVu Serif';margin:0 0 6pt;letter-spacing:-.5pt}
h2{font:700 11.5pt 'DejaVu Sans';letter-spacing:.6pt;color:#8a5a00;border-top:1.5pt solid #c9a227;padding-top:7pt;margin:18pt 0 6pt;page-break-after:avoid}
h3{font:700 10.5pt 'DejaVu Sans';color:#8a5a00;margin:12pt 0 4pt}
p{margin:0 0 6pt} em{color:#6b6458}
strong{color:#000}
table{border-collapse:collapse;width:100%;margin:8pt 0 10pt;font:7.6pt/1.35 'DejaVu Sans'}
th{background:#f4efe2;text-align:left;font-weight:700}
th,td{border:.5pt solid #d8d0bd;padding:3.5pt 5pt;vertical-align:top}
tr{page-break-inside:avoid}
hr{border:0;margin:4pt 0}
ul,ol{margin:0 0 6pt 14pt;padding:0} li{margin:0 0 2pt}'''
weasyprint.HTML(string=f'<html><head><meta charset=utf-8><title>{title}</title><style>{css}</style></head><body>{html}</body></html>').write_pdf(out)

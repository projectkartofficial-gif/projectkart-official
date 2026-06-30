import os
import csv
import datetime
from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__, static_folder='.')

# Ensure upload directory exists
UPLOAD_FOLDER = os.path.join('.', 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

CSV_FILE = 'project_requests.csv'

# Initialize CSV file with headers if it doesn't exist yet
if not os.path.exists(CSV_FILE):
    with open(CSV_FILE, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow([
            'Timestamp', 'Full Name', 'Email', 'Phone', 'College', 
            'Department', 'Project Title', 'Project Type', 'Project Domain', 
            'Requirements', 'Uploaded File Path'
        ])

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

@app.route('/submit-project', methods=['POST'])
def submit_project():
    try:
        # Extract text fields
        name = request.form.get('name', '')
        email = request.form.get('email', '')
        phone = request.form.get('phone', '')
        college = request.form.get('college', '')
        department = request.form.get('department', '')
        project_title = request.form.get('projectTitle', '')
        project_type = request.form.get('projectType', '')
        domain = request.form.get('domain', '')
        requirements = request.form.get('requirements', '')
        
        # Handle file upload safely
        file_path = ''
        file = request.files.get('projectFile')
        if file and file.filename != '':
            # Clean filename characters
            clean_filename = f"{name.replace(' ', '_')}_{file.filename}"
            clean_filename = "".join(c for c in clean_filename if c.isalnum() or c in ('._-')).strip()
            
            dest_path = os.path.join(UPLOAD_FOLDER, clean_filename)
            file.save(dest_path)
            file_path = os.path.abspath(dest_path)
            
        timestamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        # Append details into CSV (Opens natively in Microsoft Excel)
        with open(CSV_FILE, mode='a', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            writer.writerow([
                timestamp, name, email, phone, college, 
                department, project_title, project_type, domain, 
                requirements, file_path
            ])
            
        return jsonify({'success': True, 'message': 'Request successfully saved to Excel sheet!'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    # Serve locally on port 8080
    app.run(host='127.0.0.1', port=8085, debug=False)

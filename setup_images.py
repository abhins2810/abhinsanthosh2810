import os

# Base directory for frontend images
base_dir = r'c:/portfolio_project/frontend/images'

# Folders to create based on your index.html links
folders = ['portfolio', 'saaaecom', 'saaafresh']

# Create directories and placeholder images
for folder in folders:
    path = os.path.join(base_dir, folder)
    os.makedirs(path, exist_ok=True)
    print(f"Checked folder: {path}")
    
    for i in range(1, 6): # Creates img1.jpg to img5.jpg
        file_path = os.path.join(path, f'img{i}.jpg')
        if not os.path.exists(file_path):
            with open(file_path, 'wb') as f:
                f.write(b'Placeholder') # Creates a dummy file
            print(f"Created placeholder: {file_path}")

print("Setup complete. You can now replace the placeholder files in 'frontend/images' with your actual photos.")
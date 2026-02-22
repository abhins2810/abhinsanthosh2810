document.addEventListener('DOMContentLoaded', () => {
    const projectTitle = document.getElementById('project-title');
    const imageGrid = document.getElementById('image-grid');

    const params = new URLSearchParams(window.location.search);
    const project = params.get('project');
    const folder = params.get('folder');
    const imagesParam = params.get('images');

    if (project) {
        projectTitle.textContent = 'Project: ' + project;
    }

    if (folder === 'portfolio') {
        const portfolioImages = ['portfolio.png', 'portfolio1.png', 'portfolio3.png'];
        portfolioImages.forEach((imgSrc, index) => {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';

            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `${project} Image ${index + 1}`;
            
            gridItem.appendChild(img);
            imageGrid.appendChild(gridItem);
        });
    } else if (folder === 'saaaecom') {
        const saaaImages = [
            'saaae-commerce1.png',
            'saaae-commerce2.png',
            'saaae-commerce3.png',
            'saaae-commerce4.png',
            'saaae-commerce5.png',
            'saaae-commerce6.png'
        ];
        saaaImages.forEach((imgSrc, index) => {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';

            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `${project} Image ${index + 1}`;
            
            gridItem.appendChild(img);
            imageGrid.appendChild(gridItem);
        });
    } else if (folder === 'saaafresh') {
        const freshImages = [
            'saaafresh1.jpeg',
            'saaafresh2.jpeg',
            'saaafresh3.jpeg',
            'saaafresh4.jpeg',
            'saaafresh5.jpeg',
            'saaafresh6.jpeg',
            'saaafresh7.jpeg',
            'saaafresh8.jpeg'
        ];
        freshImages.forEach((imgSrc, index) => {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';

            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `${project} Image ${index + 1}`;
            
            gridItem.appendChild(img);
            imageGrid.appendChild(gridItem);
        });
    } else if (folder) {
        // Load images based on folder name (expects img1.jpg to img5.jpg)
        for (let i = 1; i <= 5; i++) {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';

            const img = document.createElement('img');
            img.src = `images/${folder}/img${i}.jpg`;
            img.alt = `${project} Image ${i}`;
            
            gridItem.appendChild(img);
            imageGrid.appendChild(gridItem);
        }
    } else if (imagesParam) {
        const images = imagesParam.split(',');

        images.forEach(imageSrc => {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';

            const img = document.createElement('img');
            img.src = imageSrc.trim(); // Removes any accidental spaces
            img.alt = 'Project Image';
            
            gridItem.appendChild(img);
            imageGrid.appendChild(gridItem);
        });
    }
});

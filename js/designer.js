document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.furniture-item');
    const workspace = document.getElementById('workspace');
    const saveBtn = document.getElementById('saveBtn');
    const clearBtn = document.getElementById('clearBtn');

    let draggedItemSrc = null;
    let draggedItemType = null;
    let offsetX = 0;
    let offsetY = 0;

    // Drag from sidebar
    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            draggedItemSrc = item.getAttribute('data-src');
            draggedItemType = item.getAttribute('data-type');
            e.dataTransfer.setData('text/plain', ''); // Required for Firefox
        });
    });

    // Dropzone logic
    workspace.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    workspace.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedItemSrc) {
            const rect = workspace.getBoundingClientRect();
            const x = e.clientX - rect.left - 50; // Center the 100px item roughly
            const y = e.clientY - rect.top - 50;
            createDroppedItem(draggedItemSrc, x, y, 100, 100);
            draggedItemSrc = null;
        }
    });

    // Create item in workspace
    function createDroppedItem(src, x, y, width, height) {
        const div = document.createElement('div');
        div.className = 'dropped-item';
        div.style.left = `${x}px`;
        div.style.top = `${y}px`;
        div.style.width = `${width}px`;
        div.style.height = `${height}px`;

        const img = document.createElement('img');
        img.src = src;
        
        const del = document.createElement('div');
        del.className = 'item-delete';
        del.innerHTML = '&times;';
        del.onclick = () => div.remove();

        div.appendChild(img);
        div.appendChild(del);
        workspace.appendChild(div);

        makeDraggableInWorkspace(div);
    }

    // Drag within workspace
    function makeDraggableInWorkspace(element) {
        let isDragging = false;

        element.addEventListener('mousedown', (e) => {
            if (e.target.className === 'item-delete') return;
            isDragging = true;
            offsetX = e.clientX - element.getBoundingClientRect().left;
            offsetY = e.clientY - element.getBoundingClientRect().top;
            element.style.zIndex = 100;
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const rect = workspace.getBoundingClientRect();
            let x = e.clientX - rect.left - offsetX;
            let y = e.clientY - rect.top - offsetY;

            // Boundaries
            x = Math.max(0, Math.min(x, rect.width - element.offsetWidth));
            y = Math.max(0, Math.min(y, rect.height - element.offsetHeight));

            element.style.left = `${x}px`;
            element.style.top = `${y}px`;
        });

        document.addEventListener('mouseup', () => {
            if(isDragging) {
                isDragging = false;
                element.style.zIndex = 1;
            }
        });
    }

    // Save/Load logic
    saveBtn.addEventListener('click', () => {
        const items = Array.from(workspace.children).map(el => {
            return {
                src: el.querySelector('img').src,
                x: el.style.left,
                y: el.style.top,
                w: el.style.width,
                h: el.style.height
            };
        });
        localStorage.setItem('roomDesign', JSON.stringify(items));
        alert('تم حفظ التصميم بنجاح!');
    });

    clearBtn.addEventListener('click', () => {
        if(confirm('هل أنت متأكد من مسح مساحة العمل؟')) {
            workspace.innerHTML = '';
            localStorage.removeItem('roomDesign');
        }
    });

    // Load saved design
    const savedDesign = localStorage.getItem('roomDesign');
    if (savedDesign) {
        const items = JSON.parse(savedDesign);
        items.forEach(item => {
            createDroppedItem(item.src, parseFloat(item.x), parseFloat(item.y), parseFloat(item.w), parseFloat(item.h));
        });
    }
});

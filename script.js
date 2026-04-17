document.addEventListener('DOMContentLoaded', () => {
    
    //  1. Total Price Calculator Logic 
    const checkboxes = document.querySelectorAll('.product-checkbox');
    const grandTotalDisplay = document.getElementById('grandTotal');

    // Function to sum up all checked items
    const calculateTotal = () => {
        let total = 0;
        
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const price = parseFloat(checkbox.getAttribute('data-price'));
                total += price;
            }
        });
        grandTotalDisplay.textContent = `$${total.toFixed(2)}`;
    };

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculateTotal);
    });
    calculateTotal();


    // 2. Add To Cart Button Logic
    const addAllBtn = document.getElementById('addAllBtn');
    
    addAllBtn.addEventListener('click', () => {
        const selectedCount = document.querySelectorAll('.product-checkbox:checked').length;
        
        if (selectedCount === 0) {
            alert('Please select at least one item to add to your cart.');
            return;
        }

        const originalText = addAllBtn.textContent;

        addAllBtn.textContent = `Adding ${selectedCount} Items...`;
        addAllBtn.style.backgroundColor = '#2ecc71'; 
        addAllBtn.style.pointerEvents = 'none'; 

        setTimeout(() => {
            addAllBtn.textContent = 'Added to Cart!';
            
            setTimeout(() => {
                addAllBtn.textContent = originalText;
                addAllBtn.style.backgroundColor = '';
                addAllBtn.style.pointerEvents = 'auto';
            }, 1500);
            
        }, 1000);
    });


    // 3. Carousel Navigation Logic 
    const track = document.getElementById('productTrack');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    const getScrollAmount = () => {
        const cardWidth = 240; 
        const gapAndDivider = 60; 
        return cardWidth + gapAndDivider;
    };

    if (prevBtn && nextBtn && track) {
        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }
});
function showMessage() {
    // Show a beautiful custom toast notification first
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // Trigger standard browser alert after a small delay
    setTimeout(() => {
        alert("Dummy project is working!");
    }, 150);
}

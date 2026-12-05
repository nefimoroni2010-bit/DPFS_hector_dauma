window.addEventListener('load', () => {
    const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.gif)$/i;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(input, message) {
        const errorSpan = document.getElementById('err-' + input.id);
        if (errorSpan) {
            errorSpan.textContent = message;
            errorSpan.style.display = message ? 'block' : 'none';
        }
        input.style.borderColor = message ? '#ff4d6d' : '#25d366';
    }

    // 1. Validación Front-End de REGISTRO
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            let hasErrors = false;
            const nombre = document.getElementById('nombre');
            const apellido = document.getElementById('apellido');
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirmPassword');
            const avatar = document.getElementById('avatar');

            if (nombre.value.trim().length < 2) {
                setError(nombre, 'El nombre es obligatorio y debe tener al menos 2 caracteres.');
                hasErrors = true;
            } else { setError(nombre, ''); }

            if (apellido.value.trim().length < 2) {
                setError(apellido, 'El apellido es obligatorio y debe tener al menos 2 caracteres.');
                hasErrors = true;
            } else { setError(apellido, ''); }

            if (!emailRegex.test(email.value.trim())) {
                setError(email, 'Ingresá un correo electrónico válido.');
                hasErrors = true;
            } else { setError(email, ''); }

            if (password.value.length < 8) {
                setError(password, 'La contraseña debe tener al menos 8 caracteres.');
                hasErrors = true;
            } else { setError(password, ''); }

            if (confirmPassword && confirmPassword.value !== password.value) {
                setError(confirmPassword, 'Las contraseñas no coinciden.');
                hasErrors = true;
            } else if (confirmPassword) { setError(confirmPassword, ''); }

            if (avatar.value && !allowedExtensions.exec(avatar.value)) {
                setError(avatar, 'Formato inválido. Solo se permiten JPG, JPEG, PNG o GIF.');
                hasErrors = true;
            } else { setError(avatar, ''); }

            if (hasErrors) e.preventDefault();
        });
    }

    // 2. Validación Front-End de LOGIN
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            let hasErrors = false;
            const email = document.getElementById('email');
            const password = document.getElementById('password');

            if (!emailRegex.test(email.value.trim())) {
                setError(email, 'Ingresá un correo electrónico válido.');
                hasErrors = true;
            } else { setError(email, ''); }

            if (password.value.trim() === '') {
                setError(password, 'La contraseña es obligatoria.');
                hasErrors = true;
            } else { setError(password, ''); }

            if (hasErrors) e.preventDefault();
        });
    }

    // 3. Validación Front-End de CREACIÓN Y EDICIÓN DE PRODUCTOS
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', (e) => {
            let hasErrors = false;
            const name = document.getElementById('name');
            const description = document.getElementById('description');
            const price = document.getElementById('price');
            const image = document.getElementById('image');

            if (name.value.trim().length < 5) {
                setError(name, 'El nombre del producto debe tener al menos 5 caracteres.');
                hasErrors = true;
            } else { setError(name, ''); }

            if (description.value.trim().length < 20) {
                setError(description, 'La descripción debe tener al menos 20 caracteres.');
                hasErrors = true;
            } else { setError(description, ''); }

            if (price.value.trim() === '' || Number(price.value) <= 0) {
                setError(price, 'Ingresá un precio válido mayor a 0.');
                hasErrors = true;
            } else { setError(price, ''); }

            if (image.value && !allowedExtensions.exec(image.value)) {
                setError(image, 'Formato inválido. Solo se permiten JPG, JPEG, PNG o GIF.');
                hasErrors = true;
            } else { setError(image, ''); }

            if (hasErrors) e.preventDefault();
        });
    }
});

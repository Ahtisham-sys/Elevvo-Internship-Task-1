document.addEventListener('DOMContentLoaded', () => {
    
    const moonIcon = '<i class="fas fa-moon"></i>';
    const sunIcon = '<i class="fas fa-sun"></i>';
    
    const signupModal = document.getElementById("signupModal");
    const heroCtaBtn = document.getElementById("heroCtaBtn"); 
    const signupBtn = document.getElementById("signupBtn");
    const signUpForm = document.getElementById("signUpForm");
    const messageContainer = document.getElementById("messageContainer");
    const signupCloseBtns = document.querySelectorAll(".signup-close-btn");

    const planSuggestionModal = document.getElementById("planSuggestionModal");
    const suggestionContent = document.getElementById("planSuggestionContent");
    const paymentSelectionContent = document.getElementById("paymentSelectionContent");
    const suggestionPlanName = document.getElementById("suggestionPlanName");
    const suggestionText = document.getElementById("suggestionText");
    const confirmPlanBtn = document.getElementById("confirmPlanBtn");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const summaryPlan = document.getElementById("summaryPlan");
    const summaryPrice = document.getElementById("summaryPrice");
    const paymentOptions = document.querySelectorAll(".payment-option");
    const paymentMessage = document.getElementById("paymentMessage");
    const planCloseBtns = document.querySelectorAll(".plan-close-btn");
    const choosePlanBtns = document.querySelectorAll(".choose-plan-btn");


    const themeToggleBtn = document.getElementById("themeToggle");
    const body = document.body;

    let selectedPlanName = "";
    let selectedPlanPrice = "";
    let selectedPaymentMethod = null;

    const openSignupModal = () => {
        if (signupModal) {
            signupModal.style.display = "block";
            messageContainer.textContent = ""; 
            messageContainer.className = "message";
            const firstInput = document.getElementById("name");
            if (firstInput) firstInput.focus();
            signUpForm.reset(); 
        }
    };

    const closeSignupModal = () => {
        if (signupModal) {
            signupModal.style.display = "none";
            signUpForm.reset();
            messageContainer.textContent = "";
            messageContainer.className = "message";
        }
    };
    
    const openPlanSuggestionModal = (planName, price, suggestion) => {
        if (planSuggestionModal && suggestionPlanName && suggestionText) {
            selectedPlanName = planName;
            selectedPlanPrice = price;
            selectedPaymentMethod = null;
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            checkoutBtn.disabled = true;
            paymentMessage.style.display = 'none';

            suggestionContent.style.display = 'block';
            paymentSelectionContent.style.display = 'none';

            suggestionPlanName.textContent = planName;
            suggestionText.innerHTML = suggestion;
            planSuggestionModal.style.display = "block";
        }
    };

    const closePlanSuggestionModal = () => {
        if (planSuggestionModal) {
            planSuggestionModal.style.display = "none";
            paymentMessage.style.display = 'none';
        }
    };

    const togglePaymentSelection = () => {
        suggestionContent.style.display = 'none';
        paymentSelectionContent.style.display = 'block';
        summaryPlan.textContent = selectedPlanName;
        summaryPrice.textContent = `$${selectedPlanPrice}/month`;
    };

    const showPaymentMessage = (msg, type) => {
        paymentMessage.textContent = msg;
        paymentMessage.className = `message ${type}`;
        paymentMessage.style.display = 'block';
    };

    const setInitialTheme = () => {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'dark') {
            body.classList.add('dark-mode');
            themeToggleBtn.innerHTML = sunIcon;
        } else {
            body.classList.remove('dark-mode');
            themeToggleBtn.innerHTML = moonIcon;
        }
    };

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = sunIcon; 
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = moonIcon;
            }
        });
    }

    if (heroCtaBtn) {
        heroCtaBtn.addEventListener("click", openSignupModal);
    }

    if (signupBtn) {
        signupBtn.addEventListener("click", openSignupModal);
    }

    signupCloseBtns.forEach(btn => btn.addEventListener("click", closeSignupModal));
    planCloseBtns.forEach(btn => btn.addEventListener("click", closePlanSuggestionModal));

    if (window) {
        window.addEventListener("click", (event) => {
            if (event.target == signupModal) {
                closeSignupModal();
            }
            if (event.target == planSuggestionModal) {
                closePlanSuggestionModal();
            }
        });
    }

    if (signUpForm) {
        signUpForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const details = document.getElementById("details").value;
            
            if (name && email && details) {
                messageContainer.textContent = "Thank you! Your consultation request has been submitted successfully.";
                messageContainer.className = "message success";
                signUpForm.reset();
            } else {
                messageContainer.textContent = "Please fill in all fields.";
                messageContainer.className = "message error";
            }
        });
    }

    choosePlanBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const plan = e.target.getAttribute('data-plan');
            const price = e.target.getAttribute('data-price');
            const suggestion = e.target.getAttribute('data-suggestion');
            
            if (plan !== 'Custom Solutions by Ahtisham') {
                openPlanSuggestionModal(plan, price, suggestion);
            }
        });
    });

    if (confirmPlanBtn) {
        confirmPlanBtn.addEventListener('click', togglePaymentSelection);
    }

    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedPaymentMethod = option.getAttribute('data-method');
            checkoutBtn.disabled = false;
        });
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (selectedPaymentMethod) {
                showPaymentMessage(`Payment via ${selectedPaymentMethod} is being processed... This is a placeholder for a real payment gateway.`, 'success');
            } else {
                showPaymentMessage('Please select a payment method.', 'error');
            }
        });
    }

    setInitialTheme();
});
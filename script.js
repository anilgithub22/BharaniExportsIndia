document.addEventListener('DOMContentLoaded', function() {
    // Product data
    const productData = {
        jaggery: {
            palm: {
                nutrition: [
                    "Rich in Iron and Minerals",
                    "Natural Source of Sucrose",
                    "Contains Potassium and Magnesium",
                    "Good source of Dietary Fiber"
                ],
                benefits: [
                    "Boosts Energy Levels",
                    "Supports Digestive Health",
                    "Helps in Blood Purification",
                    "Natural Immunity Booster"
                ]
            },
            coconut: {
                nutrition: [
                    "High in Essential Minerals",
                    "Contains Natural Electrolytes",
                    "Rich in Antioxidants",
                    "Good source of B Vitamins"
                ],
                benefits: [
                    "Supports Heart Health",
                    "Natural Energy Booster",
                    "Aids in Metabolism",
                    "Promotes Digestive Health"
                ]
            },
            cane: {
                nutrition: [
                    "Rich in Iron",
                    "Contains Natural Sugars",
                    "Source of Antioxidants",
                    "High in Minerals"
                ],
                benefits: [
                    "Boosts Immunity",
                    "Natural Energy Source",
                    "Aids in Digestion",
                    "Supports Respiratory Health"
                ]
            }
        },
        honey: {
            multifloral: {
                nutrition: [
                    "Rich in Natural Enzymes",
                    "Contains Multiple Antioxidants",
                    "Natural Source of Energy",
                    "Rich in Vitamins B and C"
                ],
                benefits: [
                    "Boosts Immune System",
                    "Natural Energy Source",
                    "Supports Digestive Health",
                    "Anti-inflammatory Properties"
                ]
            },
            eucalyptus: {
                nutrition: [
                    "High in Antioxidants",
                    "Contains Essential Oils",
                    "Rich in Natural Enzymes",
                    "Source of Minerals"
                ],
                benefits: [
                    "Respiratory Health Support",
                    "Natural Antimicrobial",
                    "Immune System Booster",
                    "Soothes Throat Irritation"
                ]
            }
        },
        millet: {
            nutrition: [
                "High in Fiber",
                "Rich in B Vitamins",
                "Good Source of Protein",
                "Contains Essential Minerals"
            ],
            benefits: [
                "Gluten-Free Alternative",
                "Supports Heart Health",
                "Aids in Weight Management",
                "Promotes Digestive Health"
            ]
        },
        foxnuts: {
            nutrition: [
                "Low in Calories",
                "High in Protein",
                "Rich in Antioxidants",
                "Good Source of Magnesium"
            ],
            benefits: [
                "Supports Weight Management",
                "Promotes Heart Health",
                "Anti-aging Properties",
                "Aids in Digestion"
            ]
        }
    };

    // Update product information
    function updateProductInfo(type, flavor) {
        const nutritionList = document.getElementById(`${type}-nutrition`);
        const benefitsList = document.getElementById(`${type}-benefits`);
        
        if (!nutritionList || !benefitsList) return;

        let data;
        if (flavor) {
            data = productData[type][flavor];
        } else {
            data = productData[type];
        }

        if (!data) return;

        nutritionList.innerHTML = data.nutrition.map(item => `<li>${item}</li>`).join('');
        benefitsList.innerHTML = data.benefits.map(item => `<li>${item}</li>`).join('');
    }

    // Initialize all product information
    updateProductInfo('jaggery', 'palm');
    updateProductInfo('millet');
    updateProductInfo('foxnuts');
    updateProductInfo('honey', 'multifloral');

    // Add event listeners for flavor buttons
    document.querySelectorAll('.flavor-btn').forEach(button => {
        button.addEventListener('click', function() {
            const flavor = this.dataset.flavor;
            const type = this.closest('.product').querySelector('h3').textContent.toLowerCase().includes('jaggery') ? 'jaggery' : 'honey';
            
            if (flavor) {
                updateProductInfo(type, flavor);
            }

            // Handle foxnut varieties
            if (this.dataset.type === 'plain') {
                document.querySelector('.plain-varieties').style.display = 'block';
                document.querySelector('.flavored-varieties').style.display = 'none';
            } else if (this.dataset.type === 'flavored') {
                document.querySelector('.plain-varieties').style.display = 'none';
                document.querySelector('.flavored-varieties').style.display = 'block';
            }
        });
    });

    // Social media links
    document.querySelector('.whatsapp-icon').href = 'https://wa.me/918962798123';
    document.querySelector('.linkedin-icon').href = '#'; // Add your LinkedIn profile URL
    document.querySelector('.instagram-icon').href = '#'; // Add your Instagram profile URL
    document.querySelector('.facebook-icon').href = '#'; // Add your Facebook profile URL
});
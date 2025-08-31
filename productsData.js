// Complete Product Database - productsData.js
// Enhanced product data structure with all categorized products

window.productData = {
    // DEHYDRATED PRODUCTS SECTION
    dehydrated: {
        title: "Dehydrated Products",
        description: `Our premium dehydrated products are carefully processed to retain maximum nutritional value and flavor. These products undergo a specialized dehydration process that removes moisture while preserving essential nutrients, vitamins, and natural taste.

Our dehydrated range includes various vegetables and spices that are perfect for cooking, food manufacturing, and culinary applications. Each product is processed under strict quality control measures to ensure consistency and purity.

These products have extended shelf life, making them ideal for both domestic and international markets. They are easy to store, transport, and use in various food preparations. Our dehydration technology ensures that the original taste, aroma, and nutritional properties are maintained while significantly extending the product's usability.

All our dehydrated products are carefully tested for moisture content, microbial safety, and quality parameters to meet international export standards. They are packaged in food-grade materials to maintain freshness and prevent contamination during storage and transportation.`,
        
        products: [
            {
                name: 'Dehydrated Garlic Powder',
                image: 'images/dehydrated-garlic-powder.webp',
                id: 'garlic-powder',
                description: 'Fine quality garlic powder with intense flavor and aroma, perfect for seasoning and cooking applications.',
                specifications: {
                    moisture: 'Max 6%',
                    mesh: '80-100',
                    color: 'Light cream to pale yellow',
                    packaging: '25kg bags, customizable'
                }
            },
            {
                name: 'Dehydrated Onion Flakes',
                image: 'images/onion flakes.webp',
                id: 'onion-flakes',
                description: 'Premium onion flakes with natural sweetness and strong onion flavor, ideal for instant food preparations.',
                specifications: {
                    moisture: 'Max 6%',
                    size: '3-5mm flakes',
                    color: 'Natural white to light yellow',
                    packaging: '25kg bags, customizable'
                }
            },
            {
                name: 'Dehydrated Garlic Flakes',
                image: 'images/dehydrated-garlic-flakes-500x500.webp',
                id: 'garlic-flakes',
                description: 'Natural garlic flakes with strong pungent flavor, excellent for seasoning blends and food manufacturing.',
                specifications: {
                    moisture: 'Max 6%',
                    size: '3-6mm flakes',
                    color: 'Light cream',
                    packaging: '25kg bags, customizable'
                }
            },
            {
                name: 'Dehydrated Tomato Powder',
                image: 'images/tomato-powder-500x500.webp',
                id: 'tomato-powder',
                description: 'Rich tomato powder with natural tangy flavor and vibrant color, perfect for sauces and seasoning.',
                specifications: {
                    moisture: 'Max 5%',
                    mesh: '80-120',
                    color: 'Natural red',
                    packaging: '25kg bags, customizable'
                }
            },
            {
                name: 'Dehydrated Potato Flakes',
                image: 'images/potatao.webp',
                id: 'potato-flakes',
                description: 'High-quality potato flakes for instant mashed potatoes and food processing applications.',
                specifications: {
                    moisture: 'Max 8%',
                    size: 'Fine flakes',
                    color: 'Natural white to cream',
                    packaging: '25kg bags, customizable'
                }
            },
            {
                name: 'Dehydrated Ginger Powder',
                image: 'images/pl111280209-dehydrated_dried_organic_ginger_root_powder_10_moisture.webp',
                id: 'ginger-powder',
                description: 'Pure ginger powder with strong pungent taste and medicinal properties, ideal for culinary and pharmaceutical use.',
                specifications: {
                    moisture: 'Max 10%',
                    mesh: '60-80',
                    color: 'Light brown to cream',
                    packaging: '25kg bags, customizable'
                }
            }
        ]
    },

    // MEDICAL EQUIPMENTS SECTION
    medical: {
        title: "Medical Equipments",
        description: `Our comprehensive range of medical equipment meets the highest international quality standards and regulatory requirements. We specialize in providing essential medical devices and equipment that are crucial for healthcare facilities, clinics, hospitals, and home care applications.

All our medical equipment undergoes rigorous quality testing and certification processes to ensure safety, reliability, and performance. We maintain strict quality control measures and work with certified manufacturers to deliver products that meet FDA, CE, and other international medical device standards.

Our medical equipment range includes diagnostic devices, patient monitoring equipment, mobility aids, and essential medical supplies. Each product is carefully selected for its durability, accuracy, and user-friendly design to support healthcare professionals in providing optimal patient care.

We understand the critical nature of medical equipment and ensure that all products are properly documented with certificates, user manuals, and technical specifications. Our commitment to quality and reliability makes us a trusted partner for healthcare institutions worldwide.`,
        
        products: [
            {
                name: 'Glucometer',
                image: 'images/Mid-Control-Solution-3.webp',
                id: 'glucometer',
                description: 'Advanced digital glucometer for accurate blood glucose monitoring with easy-to-read display and memory function.',
                specifications: {
                    accuracy: '±15% at glucose levels ≥100 mg/dL',
                    memory: 'Stores up to 300 readings',
                    display: 'Large LCD with backlight',
                    certification: 'FDA approved, CE marked'
                }
            },
            {
                name: 'Blood Pressure Unit',
                image: 'images/bp.webp',
                id: 'blood-pressure-unit',
                description: 'Professional digital blood pressure monitor with automatic inflation and accurate measurement capabilities.',
                specifications: {
                    measurement: 'Systolic, Diastolic, Pulse',
                    cuff_size: 'Standard adult (22-32cm)',
                    accuracy: '±3 mmHg pressure, ±5% pulse',
                    certification: 'FDA approved, CE marked'
                }
            },
            {
                name: 'Disposable Syringes',
                image: 'images/disposable-syringes-500x500.webp',
                id: 'disposable-syringes',
                description: 'Sterile disposable syringes with Luer lock connection, available in various sizes for medical applications.',
                specifications: {
                    material: 'Medical grade polypropylene',
                    sterilization: 'Ethylene oxide sterilized',
                    sizes: '1ml, 2ml, 3ml, 5ml, 10ml, 20ml',
                    certification: 'ISO 13485, CE marked'
                }
            },
            {
                name: 'Thermometers',
                image: 'images/thermometers.webp',
                id: 'thermometers',
                description: 'Digital infrared thermometers for non-contact temperature measurement with fast and accurate readings.',
                specifications: {
                    measurement_range: '32°C to 42.9°C (89.6°F to 109.2°F)',
                    accuracy: '±0.2°C (±0.4°F)',
                    response_time: '1 second',
                    certification: 'FDA approved, CE marked'
                }
            },
            {
                name: 'WheelChairs',
                image: 'images/electrical-wheelchair-g01-500x500.webp',
                id: 'wheelchairs',
                description: 'Electric wheelchairs with comfortable seating, reliable motor system, and long-lasting battery for enhanced mobility.',
                specifications: {
                    weight_capacity: 'Up to 120kg',
                    battery_life: '15-20km range',
                    speed: 'Max 6km/h',
                    certification: 'ISO 7176 compliant, CE marked'
                }
            },
            {
                name: 'Oximeters',
                image: 'images/ut100-pulse-oximeter.webp',
                id: 'oximeters',
                description: 'Fingertip pulse oximeters for accurate measurement of blood oxygen saturation and pulse rate.',
                specifications: {
                    spo2_range: '70% - 100%',
                    pulse_range: '30bpm - 250bpm',
                    accuracy: '±2% for SpO2, ±2bpm for pulse',
                    certification: 'FDA approved, CE marked'
                }
            }
        ]
    },

    // LEATHER PRODUCTS SECTION
    leather: {
        title: "Leather Products",
        description: `Our premium leather collection features the finest quality leather materials sourced from trusted tanneries and processed using traditional and modern techniques. We specialize in various types of leather that cater to different industrial and commercial applications including fashion, furniture, automotive, and craft industries.

Each leather type in our collection is carefully selected for its unique characteristics, durability, and aesthetic appeal. Our leather products undergo stringent quality checks to ensure consistent grain pattern, color uniformity, thickness, and tensile strength that meet international standards.

We work with certified tanneries that follow environmentally responsible practices and comply with international leather standards. Our leather products are available in various finishes, colors, and treatments to meet specific customer requirements and applications.

From full grain leather that retains the natural beauty and strength of the hide to specialized leather products for specific applications, our comprehensive range serves diverse industries worldwide. We ensure proper packaging and handling to maintain the quality and integrity of leather during transportation and storage.`,
        
        products: [
            {
                name: 'Genuine Leather',
                image: 'images/genuine leather.webp',
                id: 'genuine-leather',
                description: 'High-quality genuine leather with natural grain pattern, perfect for fashion accessories and furniture applications.',
                specifications: {
                    thickness: '1.2mm - 2.0mm',
                    finish: 'Natural grain, semi-aniline',
                    colors: 'Black, Brown, Tan, Custom colors',
                    applications: 'Bags, wallets, furniture, automotive'
                }
            },
            {
                name: 'Full Grain Leather',
                image: 'images/buffalo-full-grain-leather-.webp',
                id: 'full-grain-leather',
                description: 'Premium full grain leather retaining the complete grain layer for maximum durability and natural beauty.',
                specifications: {
                    thickness: '1.5mm - 3.0mm',
                    finish: 'Natural full grain surface',
                    colors: 'Natural, Black, Brown, Custom',
                    applications: 'High-end furniture, luxury goods, footwear'
                }
            },
            {
                name: 'Top Grain Leather',
                image: 'images/shblog-26-top-grain-leather-48-814293.webp',
                id: 'top-grain-leather',
                description: 'Refined top grain leather with smooth finish and excellent durability for premium applications.',
                specifications: {
                    thickness: '1.0mm - 2.5mm',
                    finish: 'Smooth, corrected grain',
                    colors: 'Wide range of colors available',
                    applications: 'Fashion accessories, upholstery, automotive'
                }
            },
            {
                name: 'Split Grain Leather',
                image: 'images/split grain.webp',
                id: 'split-grain-leather',
                description: 'Versatile split grain leather with consistent thickness and texture, ideal for various manufacturing applications.',
                specifications: {
                    thickness: '0.8mm - 2.0mm',
                    finish: 'Embossed or printed patterns',
                    colors: 'Standard and custom colors',
                    applications: 'Belts, straps, casual accessories'
                }
            },
            {
                name: 'Bonded Leather',
                image: 'images/1-bond-leather-top-banner.webp',
                id: 'bonded-leather',
                description: 'Cost-effective bonded leather made from leather fibers, suitable for budget-friendly applications.',
                specifications: {
                    thickness: '0.7mm - 1.5mm',
                    finish: 'Synthetic coating with leather texture',
                    colors: 'Various colors and patterns',
                    applications: 'Book binding, low-cost furniture, crafts'
                }
            },
            {
                name: 'Denver Leather',
                image: 'images/denver.webp',
                id: 'denver-leather',
                description: 'Specialized Denver leather with unique texture and durability characteristics for specific applications.',
                specifications: {
                    thickness: '1.2mm - 2.2mm',
                    finish: 'Distinctive texture pattern',
                    colors: 'Earth tones and classic colors',
                    applications: 'Western wear, boots, specialty goods'
                }
            }
        ]
    }
}
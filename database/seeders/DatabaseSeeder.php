<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\SiteSetting;
use App\Models\Service;
use App\Models\Gallery;
use App\Models\Director;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed Admin User
        User::updateOrCreate(
            ['email' => 'admin@best.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password123'),
            ]
        );

        // 2. Seed Default Site Settings
        $settings = [
            'hero_title' => 'Committed to improve healthcare.',
            'hero_subtitle' => 'Precision diagnostics, certified pathologists and fast reports — a complete medical fitness center for overseas employment and everyday care.',
            'hero_badge' => 'Trusted diagnostic care since 2010',
            'contact_phone' => '+880 1756-441699',
            'contact_email' => 'best.diagnostic.bd@gmail.com',
            'contact_address' => '1/A DIT Extension Road, Fakirapool, Dhaka-1000',
            'stat_patients' => '300K+',
            'stat_countries' => '25+',
            'stat_accuracy' => '98%',
            'stat_years' => '25',
            'stat_departments' => '6',
            'about_text' => 'Founded 25 years ago, our diagnostic team comprises highly skilled and knowledgeable professionals. We all share a common goal — helping you.',
            'about_story_p1' => "We are always with you. Best Health Diagnostic & Medical Limited's professionals — physicians, nurses, pharmacists and health technicians — work across specialized branches: cardiology, pulmonology, neurology, sports medicine, research and public health.",
            'about_story_p2' => "As a prerequisite to employment in Asia, Europe and Gulf countries, Bangladeshi nationals are required to be examined and issued a Medical Fitness Certificate — we serve passengers traveling to Libya, Bahrain, Dubai, Singapore, Malaysia, Qatar, Lebanon, Iraq, Saudi Arabia, Oman, Kuwait, Maldives, Korea, UK, Spain, USA, Canada, Sweden, Italy, Vietnam and Romania.",
            'opening_hours' => 'Sat - Thu: 9:00 AM - 9:00 PM, Friday closed',
            'map_url' => 'https://maps.google.com/maps?q=Fakirapool,%20D.I.T%20Extension%20Road,%20Dhaka,%20Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
            'footer_tagline' => 'Best Health Diagnostic & Medical Center is a state-of-the-art medical fitness center committed to serving you.',
            'site_logo' => '/assets/best-logo.png',
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        // 3. Seed ALL Screenshot Diagnostic Services Grouped by Category
        $services = [
            // Haematology
            ['title' => 'Blood CP', 'category' => 'Haematology'],
            ['title' => 'TC/DC', 'category' => 'Haematology'],
            ['title' => 'Total Eosinophil Count', 'category' => 'Haematology'],
            ['title' => 'Blood ESR', 'category' => 'Haematology'],
            ['title' => 'Haemoglobin (Hb%)', 'category' => 'Haematology'],
            ['title' => 'Blood Grouping', 'category' => 'Haematology'],
            ['title' => 'Platelet Count', 'category' => 'Haematology'],
            ['title' => 'PCV/HCT', 'category' => 'Haematology'],
            ['title' => 'Sickle Cell', 'category' => 'Haematology'],
            ['title' => 'MP', 'category' => 'Haematology'],
            ['title' => 'Reticulocyte Count', 'category' => 'Haematology'],

            // Biochemistry
            ['title' => 'FBS / RBS', 'category' => 'Biochemistry'],
            ['title' => '2 hours ABF', 'category' => 'Biochemistry'],
            ['title' => 'OGTT / GTT', 'category' => 'Biochemistry'],
            ['title' => 'HbA1c', 'category' => 'Biochemistry'],
            ['title' => 'S. Creatinine', 'category' => 'Biochemistry'],
            ['title' => 'S. Urea', 'category' => 'Biochemistry'],
            ['title' => 'Uric Acid', 'category' => 'Biochemistry'],
            ['title' => 'Lipid Profile', 'category' => 'Biochemistry'],
            ['title' => 'S. Bilirubin', 'category' => 'Biochemistry'],
            ['title' => 'SGPT / SGOT', 'category' => 'Biochemistry'],
            ['title' => 'Alkaline Phosphatase', 'category' => 'Biochemistry'],
            ['title' => 'S. Electrolytes', 'category' => 'Biochemistry'],
            ['title' => 'TSH', 'category' => 'Biochemistry'],
            ['title' => 'FT3 / FT4', 'category' => 'Biochemistry'],
            ['title' => 'Calcium', 'category' => 'Biochemistry'],
            ['title' => 'S. Albumin', 'category' => 'Biochemistry'],
            ['title' => 'Total Protein', 'category' => 'Biochemistry'],
            ['title' => 'Amylase', 'category' => 'Biochemistry'],
            ['title' => 'Lactate', 'category' => 'Biochemistry'],
            ['title' => 'Magnesium', 'category' => 'Biochemistry'],

            // Serology
            ['title' => 'Widal Test (Typhoid)', 'category' => 'Serology'],
            ['title' => 'VDRL / RPR', 'category' => 'Serology'],
            ['title' => 'HBsAg (Screening)', 'category' => 'Serology'],
            ['title' => 'TPHA (Confirmatory)', 'category' => 'Serology'],
            ['title' => 'Anti HCV', 'category' => 'Serology'],
            ['title' => 'ICT for Malaria', 'category' => 'Serology'],
            ['title' => 'Dengue NS1 / IgG / IgM', 'category' => 'Serology'],
            ['title' => 'CRP', 'category' => 'Serology'],
            ['title' => 'ASO Titre', 'category' => 'Serology'],
            ['title' => 'RA Test', 'category' => 'Serology'],
            ['title' => 'Allergy Antibodies', 'category' => 'Serology'],

            // Immunochemistry
            ['title' => 'Vitamin D (25-OH)', 'category' => 'Immunochemistry'],
            ['title' => 'Vitamin B12', 'category' => 'Immunochemistry'],
            ['title' => 'Anti-HBs / Anti-HBc', 'category' => 'Immunochemistry'],
            ['title' => 'HBV DNA (Quantitative)', 'category' => 'Immunochemistry'],
            ['title' => 'HCV RNA (Quantitative)', 'category' => 'Immunochemistry'],
            ['title' => 'PSA', 'category' => 'Immunochemistry'],
            ['title' => 'LH', 'category' => 'Immunochemistry'],
            ['title' => 'Prolactin', 'category' => 'Immunochemistry'],
            ['title' => 'Estradiol', 'category' => 'Immunochemistry'],
            ['title' => 'Progesterone', 'category' => 'Immunochemistry'],
            ['title' => 'FSH', 'category' => 'Immunochemistry'],
            ['title' => 'Beta hCG', 'category' => 'Immunochemistry'],

            // Microbiology
            ['title' => 'Urine R/E', 'category' => 'Microbiology'],
            ['title' => 'Stool R/E', 'category' => 'Microbiology'],
            ['title' => 'Pregnancy Test', 'category' => 'Microbiology'],
            ['title' => 'AFB Sputum', 'category' => 'Microbiology'],
            ['title' => 'C/S Urine', 'category' => 'Microbiology'],
            ['title' => 'C/S Sputum', 'category' => 'Microbiology'],
            ['title' => 'C/S Pus', 'category' => 'Microbiology'],
            ['title' => 'C/S Stool', 'category' => 'Microbiology'],
            ['title' => 'C/S Vaginal Swab', 'category' => 'Microbiology'],
            ['title' => 'C/S Semen', 'category' => 'Microbiology'],

            // Hormone & Other
            ['title' => 'Thyroid Profile', 'category' => 'Hormone & Other'],
            ['title' => 'Cortisol', 'category' => 'Hormone & Other'],
            ['title' => 'Insulin Fasting', 'category' => 'Hormone & Other'],
            ['title' => 'C-Peptide', 'category' => 'Hormone & Other'],
            ['title' => 'Iron Profile', 'category' => 'Hormone & Other'],
            ['title' => 'Vitamin Profile', 'category' => 'Hormone & Other'],
            ['title' => 'ECG', 'category' => 'Hormone & Other'],
            ['title' => 'X-Ray', 'category' => 'Hormone & Other'],
            ['title' => 'USG Whole Abdomen', 'category' => 'Hormone & Other'],
            ['title' => 'Echocardiography', 'category' => 'Hormone & Other'],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(
                ['title' => $service['title']],
                [
                    'description' => $service['title'] . ' test panel for health evaluation.',
                    'icon' => 'activity',
                    'category' => $service['category'],
                    'price' => null, // Display checklist item as screenshot
                    'is_active' => true
                ]
            );
        }

        // 4. Seed Gallery items using local paths & Unsplash links
        $galleryItems = [
            ['image_path' => '/assets/hero-lab.jpg', 'title' => 'Clinical Diagnosis Room', 'category' => 'Labs', 'is_active' => true],
            ['image_path' => '/assets/equipment.jpg', 'title' => 'Fully Automated Beckman Scanner', 'category' => 'Equipments', 'is_active' => true],
            ['image_path' => 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', 'title' => 'Immunology Testing Lab', 'category' => 'Labs', 'is_active' => true],
            ['image_path' => 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80', 'title' => 'Main Reception Lobby', 'category' => 'Reception', 'is_active' => true],
            ['image_path' => 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=800&q=80', 'title' => 'Sample Collection Booth', 'category' => 'General', 'is_active' => true],
        ];

        foreach ($galleryItems as $item) {
            Gallery::updateOrCreate(
                ['image_path' => $item['image_path']],
                $item
            );
        }

        // 5. Seed Directors list
        $directors = [
            [
                'name' => 'MD Shahjalal',
                'designation' => 'Managing Director',
                'photo_path' => '/assets/directors/md-shahjalal.jpg',
                'sort_order' => 1,
                'is_active' => true
            ],
            [
                'name' => 'Shakikul Hossain Biswas',
                'designation' => 'Chairman',
                'photo_path' => '/assets/directors/shakikul.jpg',
                'sort_order' => 2,
                'is_active' => true
            ],
            [
                'name' => 'Shabnam Shobhan',
                'designation' => 'Vice Chairman',
                'photo_path' => '/assets/directors/shabnam.jpg',
                'sort_order' => 3,
                'is_active' => true
            ],
            [
                'name' => 'H M MASUD RIZVI',
                'designation' => 'DMD',
                'photo_path' => '/assets/directors/masud-rezvi.jpeg',
                'sort_order' => 4,
                'is_active' => true
            ],
            [
                'name' => 'Md. Abdus Samad (Sakir)',
                'designation' => 'Director',
                'photo_path' => '/assets/directors/abdus-samad.jpg',
                'sort_order' => 5,
                'is_active' => true
            ]
        ];

        foreach ($directors as $d) {
            Director::updateOrCreate(
                ['name' => $d['name']],
                $d
            );
        }
    }
}

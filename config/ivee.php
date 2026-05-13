<?php

return [
    'frontend_url' => env('FRONTEND_URL', env('APP_URL', 'http://localhost')),
    'whatsapp_number' => env('IVEE_WHATSAPP_NUMBER', ''),
    'calendly' => [
        'recruitment' => env('IVEE_CALENDLY_RECRUITMENT_URL'),
        'talent' => env('IVEE_CALENDLY_TALENT_URL'),
        'partnership' => env('IVEE_CALENDLY_PARTNERSHIP_URL'),
        'startup' => env('IVEE_CALENDLY_STARTUP_URL'),
    ],
    'identity_options' => [
        'Founder / Business Owner',
        'Company / HR Manager',
        'Job Seeker / Talent',
        'Freelancer',
        'Recruiter',
        'Recruitment Agency',
        'Startup Founder',
        'Just Exploring',
    ],
    'goal_options' => [
        'Hire talent',
        'Find work',
        'Find freelancers',
        'Join as recruiter',
        'Collaborate as agency',
        'Build startup systems',
        'Outsource HR',
        'Get guidance',
        'Just exploring',
    ],
    'paths' => [
        'path_a' => [
            'label' => 'PATH A - Business / HR',
            'matches' => [
                'Founder / Business Owner',
                'Company / HR Manager',
            ],
            'questions' => [
                [
                    'key' => 'need_right_now',
                    'label' => 'What do you need right now?',
                    'options' => [
                        'Hire talent',
                        'Build a team',
                        'Outsource HR',
                        'Find freelancers',
                        'Build startup systems',
                        'I am confused and need guidance',
                    ],
                ],
                [
                    'key' => 'urgency',
                    'label' => 'How urgent is this?',
                    'options' => [
                        'Today / ASAP',
                        'This week',
                        'This month',
                        'Just planning',
                    ],
                ],
                [
                    'key' => 'role_needed',
                    'label' => 'What role do you need?',
                    'options' => [
                        'Caller',
                        'Customer Support',
                        'Sales / Cold Caller',
                        'Virtual Assistant',
                        'Recruiter',
                        'Developer',
                        'Designer',
                        'Marketing',
                        'Other',
                    ],
                ],
                [
                    'key' => 'team_size',
                    'label' => 'How many people do you need?',
                    'options' => ['1', '2-5', '5-10', '10+'],
                ],
                [
                    'key' => 'budget_range',
                    'label' => 'What is your budget range?',
                    'options' => [
                        'Under 5,000 EGP',
                        '5,000-15,000 EGP',
                        '15,000-50,000 EGP',
                        '50,000+ EGP',
                        'Not sure',
                    ],
                ],
                [
                    'key' => 'service_preference',
                    'label' => 'Do you prefer:',
                    'options' => [
                        'Fast candidates',
                        'Full recruitment service',
                        'HR outsourcing',
                        'Consultation call',
                    ],
                ],
            ],
        ],
        'path_b' => [
            'label' => 'PATH B - Candidate / Freelancer',
            'matches' => [
                'Job Seeker / Talent',
                'Freelancer',
            ],
            'questions' => [
                [
                    'key' => 'role_applied',
                    'label' => 'What role are you applying for?',
                    'options' => [
                        'Caller',
                        'Customer Support',
                        'Sales / Cold Caller',
                        'Virtual Assistant',
                        'Recruiter',
                        'Developer',
                        'Marketing',
                        'Other',
                    ],
                ],
                [
                    'key' => 'experience_level',
                    'label' => 'Experience level?',
                    'options' => [
                        'No experience',
                        'Entry',
                        'Mid',
                        'Senior',
                    ],
                ],
                [
                    'key' => 'languages',
                    'label' => 'Languages?',
                    'options' => [
                        'Arabic',
                        'English',
                        'French',
                        'German',
                        'Other',
                    ],
                    'allows_multiple' => true,
                ],
                [
                    'key' => 'availability',
                    'label' => 'Availability?',
                    'options' => [
                        'Full-time',
                        'Part-time',
                        'Freelance',
                        'Daily gigs',
                        'Remote only',
                    ],
                ],
                [
                    'key' => 'voice_sample_ready',
                    'label' => 'Can you record a 30-second voice sample?',
                    'options' => [
                        'Yes now',
                        'Later',
                        'I need help',
                    ],
                ],
                [
                    'key' => 'expected_salary',
                    'label' => 'Expected salary?',
                    'options' => [
                        'Under 5,000 EGP',
                        '5,000-10,000 EGP',
                        '10,000-20,000 EGP',
                        '20,000+ EGP',
                    ],
                ],
            ],
        ],
        'path_c' => [
            'label' => 'PATH C - Recruiter',
            'matches' => ['Recruiter'],
            'questions' => [
                [
                    'key' => 'sourcing_roles',
                    'label' => 'What type of roles can you source?',
                    'options' => [
                        'Call center',
                        'Sales',
                        'Developers',
                        'Designers',
                        'Marketing',
                        'Blue collar',
                        'Other',
                    ],
                    'allows_multiple' => true,
                ],
                [
                    'key' => 'has_candidates',
                    'label' => 'Do you already have candidates?',
                    'options' => ['Yes', 'No', 'Some'],
                ],
                [
                    'key' => 'weekly_capacity',
                    'label' => 'How many candidates can you deliver weekly?',
                    'options' => ['1-5', '5-20', '20-50', '50+'],
                ],
                [
                    'key' => 'collaboration_model',
                    'label' => 'What collaboration model do you want?',
                    'options' => [
                        'Per-hire commission',
                        'Monthly collaboration',
                        'Agency partnership',
                        'Candidate database access',
                    ],
                ],
                [
                    'key' => 'sla_ready',
                    'label' => 'Are you ready to work under SLA?',
                    'options' => ['Yes', 'No', 'Explain it to me'],
                ],
            ],
        ],
        'path_d' => [
            'label' => 'PATH D - Recruitment Agency',
            'matches' => ['Recruitment Agency'],
            'questions' => [
                [
                    'key' => 'agency_type',
                    'label' => 'What type of agency are you?',
                    'options' => [
                        'Recruitment agency',
                        'BPO agency',
                        'HR outsourcing',
                        'Training provider',
                        'Staffing partner',
                    ],
                ],
                [
                    'key' => 'agency_need',
                    'label' => 'What do you need?',
                    'options' => [
                        'More candidates',
                        'More clients',
                        'Collaboration',
                        'Outsourcing partner',
                        'Technology system',
                        'Revenue sharing',
                    ],
                ],
                [
                    'key' => 'monthly_hiring_volume',
                    'label' => 'Monthly hiring volume?',
                    'options' => ['1-10', '10-50', '50-100', '100+'],
                ],
                [
                    'key' => 'partnership_model',
                    'label' => 'What partnership model do you prefer?',
                    'options' => [
                        'Candidate exchange',
                        'Client exchange',
                        'Commission split',
                        'White-label recruitment support',
                        'Full partnership',
                    ],
                ],
            ],
        ],
        'path_e' => [
            'label' => 'PATH E - Startup Founder',
            'matches' => ['Startup Founder'],
            'questions' => [
                [
                    'key' => 'startup_stage',
                    'label' => 'What stage are you in?',
                    'options' => [
                        'Idea only',
                        'MVP',
                        'First customers',
                        'Growing',
                        'Scaling',
                    ],
                ],
                [
                    'key' => 'startup_need',
                    'label' => 'What do you need most?',
                    'options' => [
                        'Build team',
                        'Build website/app',
                        'Create systems',
                        'Marketing',
                        'Hiring',
                        'AI automation',
                        'Full startup guidance',
                    ],
                ],
                [
                    'key' => 'biggest_problem',
                    'label' => 'What is your biggest problem?',
                    'options' => [
                        'No clarity',
                        'No team',
                        'No execution',
                        'No clients',
                        'No system',
                        'No funding',
                    ],
                ],
                [
                    'key' => 'seriousness',
                    'label' => 'How serious are you?',
                    'options' => [
                        'Exploring',
                        'Starting this month',
                        'Already building',
                        'Need urgent support',
                    ],
                ],
            ],
        ],
    ],
];

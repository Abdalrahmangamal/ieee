<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HiringApplication extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'whatsapp',
        'country',
        'role_applied',
        'experience_level',
        'languages',
        'availability',
        'expected_salary',
        'voice_sample_url',
        'cv_url',
        'notes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'languages' => 'array',
        ];
    }
}

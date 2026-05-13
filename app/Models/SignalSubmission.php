<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SignalSubmission extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'whatsapp',
        'country',
        'user_type',
        'goal',
        'path',
        'answers',
        'score',
        'rank',
        'recommended_action',
        'lead_tag',
        'cta_type',
        'cta_url',
        'whatsapp_url',
        'urgency',
        'budget_range',
        'source_page',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'answers' => 'array',
            'score' => 'integer',
        ];
    }
}

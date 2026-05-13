<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreHiringApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'whatsapp' => ['required', 'string', 'max:50'],
            'country' => ['required', 'string', 'max:100'],
            'role_applied' => ['required', 'string', 'max:255'],
            'experience_level' => ['required', 'string', 'max:100'],
            'languages' => ['required', 'array'],
            'availability' => ['required', 'string', 'max:100'],
            'expected_salary' => ['nullable', 'string', 'max:100'],
            'voice_sample_url' => ['nullable', 'url'],
            'cv_url' => ['nullable', 'url'],
            'notes' => ['nullable', 'string'],
        ];
    }
}

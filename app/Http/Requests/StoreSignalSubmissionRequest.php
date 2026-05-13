<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreSignalSubmissionRequest extends FormRequest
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
            'user_type' => ['required', 'string'],
            'goal' => ['required', 'string'],
            'path' => ['nullable', 'string'],
            'answers' => ['required', 'array'],
            'source_page' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ];
    }
}

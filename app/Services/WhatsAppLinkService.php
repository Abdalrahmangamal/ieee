<?php

namespace App\Services;

class WhatsAppLinkService
{
    public function make(string $name, string $userType, int $score, string $rank, string $recommendedAction): ?string
    {
        $number = preg_replace('/\D+/', '', (string) config('ivee.whatsapp_number'));

        if ($number === '') {
            return null;
        }

        $message = implode("\n", [
            'Hello Ivee Core,',
            "Name: {$name}",
            "User Type: {$userType}",
            "Score: {$score}",
            "Rank: {$rank}",
            "Recommended Action: {$recommendedAction}",
        ]);

        return sprintf(
            'https://wa.me/%s?text=%s',
            $number,
            rawurlencode($message)
        );
    }
}

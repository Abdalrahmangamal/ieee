<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('signal_submissions', function (Blueprint $table): void {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->string('whatsapp', 50);
            $table->string('country', 100);
            $table->string('user_type');
            $table->string('goal');
            $table->string('path')->nullable();
            $table->json('answers');
            $table->unsignedTinyInteger('score');
            $table->string('rank', 100);
            $table->string('recommended_action');
            $table->string('lead_tag', 100);
            $table->string('cta_type', 100);
            $table->text('cta_url')->nullable();
            $table->text('whatsapp_url')->nullable();
            $table->string('urgency')->nullable();
            $table->string('budget_range')->nullable();
            $table->string('source_page')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['user_type', 'lead_tag']);
            $table->index(['score', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('signal_submissions');
    }
};

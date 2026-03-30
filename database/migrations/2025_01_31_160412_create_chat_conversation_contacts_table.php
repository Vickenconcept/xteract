<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('chat_conversation_contacts', function (Blueprint $table) {
            $table->id();
            $table->string('username');
            $table->string('email');
            $table->unSignedBigInteger('with_user_id');
            $table->string('channel_name')->nullable();
            $table->timestamps();
            $table->index('email');
            $table->index('with_user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chat_conversation_contacts');
    }
};

<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class TaskFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title'       => $this->faker->sentence(4, true),
            'description' => $this->faker->optional(0.7)->sentence(10),
            'status'      => $this->faker->randomElement(['pending', 'in-progress', 'completed']),
            'priority'    => $this->faker->randomElement(['low', 'medium', 'high']),
        ];
    }
}
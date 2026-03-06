<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    // GET /api/tasks — list all tasks (with optional filters)
    public function index(Request $request)
    {
        $query = Task::query();
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }
        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                    ->orWhere('description', 'like', '%' . $request->search . '%');
            });
        }
        return response()->json($query->latest()->get());
    }
    
    // POST /api/tasks — create a new task
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:100',
            'description' => 'nullable|string',
            'status' => 'in:pending,in-progress,completed',
            'priority' => 'in:low,medium,high',
        ]);
        $task = Task::create($validated);
        return response()->json($task, 201);
    }

    // GET /api/tasks/{id} — get a single task
    public function show(Task $task)
    {
        return response()->json($task);
    }

    // PUT /api/tasks/{id} — update a task
    public function update(Request $request, Task $task)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:100',
            'description' => 'nullable|string',
            'status' => 'in:pending,in-progress,completed',
            'priority' => 'in:low,medium,high',
        ]);
        $task->update($validated);
        return response()->json($task);
    }
    
    // DELETE /api/tasks/{id} — delete a task
    public function destroy(Task $task)
    {
        $task->delete();
        return response()->json(['message' => 'Task deleted'], 200);
    }
}

'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import TodoList from '@/components/todo-list'
import TodoForm from '@/components/todo-form'
import { todoApi } from '@/lib/api-client'

export default function Dashboard() {
  const { data: session } = useSession()
  const [todos, setTodos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  const fetchTodos = async () => {
    try {
      const response = await todoApi.getAll()
      setTodos(response.data)
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const handleCreateTodo = async (todoData: any) => {
    try {
      await todoApi.create(todoData)
      await fetchTodos()
      setShowForm(false)
    } catch (error) {
      console.error('Failed to create todo:', error)
    }
  }

  const handleUpdateTodo = async (id: string, updates: any) => {
    try {
      await todoApi.update(id, updates)
      await fetchTodos()
    } catch (error) {
      console.error('Failed to update todo:', error)
    }
  }

  const handleDeleteTodo = async (id: string) => {
    try {
      await todoApi.delete(id)
      await fetchTodos()
    } catch (error) {
      console.error('Failed to delete todo:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold">Todo Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, {session?.user?.email}
                </p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setShowForm(!showForm)}>
                  {showForm ? 'Cancel' : 'Add Todo'}
                </Button>
                <Button variant="outline" onClick={() => signOut()}>
                  Sign Out
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Todo Form */}
        {showForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Create New Todo</CardTitle>
            </CardHeader>
            <CardContent>
              <TodoForm onSubmit={handleCreateTodo} onCancel={() => setShowForm(false)} />
            </CardContent>
          </Card>
        )}

        {/* Todo List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Todos</CardTitle>
          </CardHeader>
          <CardContent>
            <TodoList
              todos={todos}
              loading={loading}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
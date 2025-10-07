'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Clock, AlertCircle, Edit, Trash2, MoreVertical } from 'lucide-react'

export default function TodoItem({ 
  todo, 
  onUpdate, 
  onDelete 
}: {
  todo: any
  onUpdate: (id: string, updates: any) => void
  onDelete: (id: string) => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editDescription, setEditDescription] = useState(todo.description || '')

  const handleSave = () => {
    onUpdate(todo.id, {
      title: editTitle,
      description: editDescription,
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(todo.title)
    setEditDescription(todo.description || '')
    setIsEditing(false)
  }

  const handleStatusChange = (newStatus: 'todo' | 'in-progress' | 'done') => {
    onUpdate(todo.id, { status: newStatus })
  }

  const handlePriorityChange = (newPriority: 'low' | 'medium' | 'high') => {
    onUpdate(todo.id, { priority: newPriority })
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'low':
        return <Check className="h-4 w-4 text-green-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 text-gray-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'done':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full p-2 border rounded"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full p-2 border rounded"
                  rows={2}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave}>
                    Save
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {getPriorityIcon(todo.priority)}
                  <h3 className="font-semibold">{todo.title}</h3>
                </div>
                {todo.description && (
                  <p className="text-sm text-muted-foreground">{todo.description}</p>
                )}
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className={`px-2 py-1 rounded-full ${getStatusColor(todo.status)}`}>
                    {todo.status}
                  </span>
                  {todo.dueDate && (
                    <span className="text-muted-foreground">
                      Due: {new Date(todo.dueDate).toLocaleDateString()}
                    </span>
                  )}
                  <span className="text-muted-foreground">
                    Created: {new Date(todo.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )}
          </div>
          
          {!isEditing && (
            <div className="flex items-center gap-2">
              {/* Status Actions */}
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange('todo')}
                  className={todo.status === 'todo' ? 'bg-gray-100' : ''}
                >
                  Todo
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange('in-progress')}
                  className={todo.status === 'in-progress' ? 'bg-blue-100' : ''}
                >
                  In Progress
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange('done')}
                  className={todo.status === 'done' ? 'bg-green-100' : ''}
                >
                  Done
                </Button>
              </div>
              
              {/* Priority Actions */}
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePriorityChange('low')}
                  className={todo.priority === 'low' ? 'bg-green-100' : ''}
                >
                  Low
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePriorityChange('medium')}
                  className={todo.priority === 'medium' ? 'bg-yellow-100' : ''}
                >
                  Medium
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePriorityChange('high')}
                  className={todo.priority === 'high' ? 'bg-red-100' : ''}
                >
                  High
                </Button>
              </div>
              
              {/* Edit/Delete Actions */}
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this todo?')) {
                      onDelete(todo.id)
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
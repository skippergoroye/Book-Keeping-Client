'use client'

import { useState, useEffect, useRef } from 'react'
import { useCreateBookMutation, useUpdateBookMutation, Book } from '@/lib/api/bookApi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'

interface BookFormProps {
  book?: Book
  onSuccess: () => void
}

export function BookForm({ book, onSuccess }: BookFormProps) {
  const { toast } = useToast()
  const [createBook, { isLoading: isCreating }] = useCreateBookMutation()
  const [updateBook, { isLoading: isUpdating }] = useUpdateBookMutation()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string>('')
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
  })

  useEffect(() => {
    if (book) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        description: book.description,
        price: book.price,
        category: book.category,
        stock: book.stock,
      })
    }
  }, [book])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setFileError('')
    
    if (!file) {
      setSelectedFile(null)
      return
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      setFileError('Only PDF files are allowed')
      setSelectedFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      return
    }

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      setFileError('File size must be less than 10MB')
      setSelectedFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      return
    }

    setSelectedFile(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate file if creating new book
    if (!book && selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setFileError('Only PDF files are allowed')
        return
      }
      if (selectedFile.size > 10 * 1024 * 1024) {
        setFileError('File size must be less than 10MB')
        return
      }
    }

    try {
      if (book) {
        await updateBook({ id: book.id, data: formData }).unwrap()
        toast({
          title: 'Success',
          description: 'Book updated successfully',
        })
      } else {
        // Create FormData for file upload
        const submitData = new FormData()
        submitData.append('title', formData.title)
        submitData.append('author', formData.author)
        submitData.append('isbn', formData.isbn)
        submitData.append('description', formData.description)
        submitData.append('price', formData.price.toString())
        submitData.append('category', formData.category)
        submitData.append('stock', formData.stock.toString())
        
        // Add PDF file if selected
        if (selectedFile) {
          submitData.append('pdf', selectedFile)
        }

        await createBook(submitData).unwrap()
        toast({
          title: 'Success',
          description: 'Book created successfully',
        })
        // Reset file input
        setSelectedFile(null)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
      onSuccess()
    } catch (error: string | unknown) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save book',
        variant: 'destructive',
      })
    }
  }

  const isLoading = isCreating || isUpdating

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="author">Author</Label>
        <Input
          id="author"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="isbn">ISBN</Label>
        <Input
          id="isbn"
          value={formData.isbn}
          onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="stock">Stock</Label>
          <Input
            id="stock"
            type="number"
            min="0"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Input
          id="category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
        />
      </div>
      {!book && (
        <div className="space-y-2">
          <Label htmlFor="pdf">PDF File (Optional)</Label>
          <Input
            id="pdf"
            type="file"
            accept="application/pdf"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="cursor-pointer"
          />
          {selectedFile && (
            <p className="text-sm text-gray-600">
              Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
            </p>
          )}
          {fileError && (
            <p className="text-sm text-red-600">{fileError}</p>
          )}
          <p className="text-xs text-gray-500">
            Maximum file size: 10MB. Only PDF files are allowed.
          </p>
        </div>
      )}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Saving...' : book ? 'Update Book' : 'Create Book'}
      </Button>
    </form>
  )
}


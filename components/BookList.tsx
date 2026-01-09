'use client'

import { useState } from 'react'
import { useGetBooksQuery, useDeleteBookMutation, Book } from '@/lib/api/bookApi'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, ShoppingCart } from 'lucide-react'
import { BookForm } from './BookForm'
import { PaymentDialog } from './PaymentDialog'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useToast } from '@/components/ui/use-toast'

export function BookList() {
  const { data: books, isLoading, error } = useGetBooksQuery()
  const [deleteBook] = useDeleteBookMutation()
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [paymentBook, setPaymentBook] = useState<Book | null>(null)
  const { toast } = useToast()

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id).unwrap()
        toast({
          title: 'Success',
          description: 'Book deleted successfully',
        })
      } catch (error: any) {
        toast({
          title: 'Error',
          description: error?.data?.message || 'Failed to delete book',
          variant: 'destructive',
        })
      }
    }
  }

  if (isLoading) return <div className="text-center py-8">Loading books...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error loading books</div>
  if (!books || books.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">No books found. Add your first book to get started!</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <Card key={book.id}>
            <CardHeader>
              <CardTitle>{book.title}</CardTitle>
              <CardDescription>by {book.author}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{book.description}</p>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Category:</span>
                  <span>{book.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">ISBN:</span>
                  <span>{book.isbn}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Price:</span>
                  <span className="font-bold">${book.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Stock:</span>
                  <span>{book.stock}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditingBook(book)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => setPaymentBook(book)}
                  disabled={book.stock === 0}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Buy
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(book.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={!!editingBook} onOpenChange={() => setEditingBook(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Book</DialogTitle>
            <DialogDescription>Update the book details.</DialogDescription>
          </DialogHeader>
          {editingBook && (
            <BookForm
              book={editingBook}
              onSuccess={() => setEditingBook(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {paymentBook && (
        <PaymentDialog
          book={paymentBook}
          open={!!paymentBook}
          onOpenChange={(open) => !open && setPaymentBook(null)}
        />
      )}
    </>
  )
}


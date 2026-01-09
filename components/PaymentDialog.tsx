'use client'

import { useState } from 'react'
import { useInitializePaymentMutation, useVerifyPaymentMutation, Book } from '@/lib/api/paymentApi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useToast } from '@/components/ui/use-toast'

interface PaymentDialogProps {
  book: Book
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PaymentDialog({ book, open, onOpenChange }: PaymentDialogProps) {
  const { toast } = useToast()
  const [initializePayment, { isLoading: isInitializing }] = useInitializePaymentMutation()
  const [verifyPayment, { isLoading: isVerifying }] = useVerifyPaymentMutation()
  const [email, setEmail] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [paymentReference, setPaymentReference] = useState<string | null>(null)

  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : null

  const handleInitializePayment = async () => {
    if (!email) {
      toast({
        title: 'Error',
        description: 'Please enter your email',
        variant: 'destructive',
      })
      return
    }

    try {
      const result = await initializePayment({
        bookId: book.id,
        email,
        quantity,
      }).unwrap()

      setPaymentReference(result.reference)
      
      // Open Paystack checkout
      window.location.href = result.authorization_url
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.data?.message || 'Failed to initialize payment',
        variant: 'destructive',
      })
    }
  }

  const handleVerifyPayment = async () => {
    if (!paymentReference) {
      toast({
        title: 'Error',
        description: 'No payment reference found',
        variant: 'destructive',
      })
      return
    }

    try {
      const result = await verifyPayment({ reference: paymentReference }).unwrap()
      
      if (result.status === 'success') {
        toast({
          title: 'Success',
          description: 'Payment verified successfully!',
        })
        onOpenChange(false)
        // Refresh the page to update book stock
        window.location.reload()
      } else {
        toast({
          title: 'Payment Failed',
          description: result.message,
          variant: 'destructive',
        })
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.data?.message || 'Failed to verify payment',
        variant: 'destructive',
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Purchase {book.title}</DialogTitle>
          <DialogDescription>
            Complete your purchase by providing your email and payment details.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="font-medium">Price per book:</span>
              <span className="font-bold">${book.price.toFixed(2)}</span>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                max={book.stock}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              />
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>${(book.price * quantity).toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder={user?.email || 'your@email.com'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleInitializePayment}
              disabled={isInitializing || book.stock === 0}
              className="flex-1"
            >
              {isInitializing ? 'Processing...' : 'Proceed to Payment'}
            </Button>
            {paymentReference && (
              <Button
                onClick={handleVerifyPayment}
                disabled={isVerifying}
                variant="outline"
              >
                {isVerifying ? 'Verifying...' : 'Verify Payment'}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}


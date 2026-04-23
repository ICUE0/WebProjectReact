import { useState, type FormEvent, type ChangeEvent, type JSX } from 'react'
import axios, { AxiosError } from 'axios'

const API_URL = import.meta.env.VITE_API_URL as string

interface ProductPayload {
  productName: string
}

interface ProductResponse {
  id: number
  productName: string
}

const AddProduct = (): JSX.Element => {
  const [productName, setProductName] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [message, setMessage] = useState<string>('')
  const [error, setError] = useState<string>('')

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setProductName(e.target.value)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (!productName.trim()) {
      setError('Product name is required.')
      return
    }

    const newProduct: ProductPayload = {
      productName: productName.trim(),
    }

    try {
      setLoading(true)

      const response = await axios.post<ProductResponse>(
        `${API_URL}/api/Products`,
        newProduct
      )

      setMessage(`Product added successfully: ${response.data.productName}`)
      setProductName('')
    } catch (err) {
      const error = err as AxiosError

      console.error(error)

      if (error.response) {
        setError(`Error: ${error.response.status}`)
      } else {
        setError('Network error. Check API connection.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Add Product</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="productName">Product Name: </label>
          <input
            type="text"
            id="productName"
            value={productName}
            onChange={handleChange}
            placeholder="Enter product name"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Add Product'}
        </button>
      </form>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}

export default AddProduct

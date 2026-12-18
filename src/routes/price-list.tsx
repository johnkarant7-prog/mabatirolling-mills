import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Download, Info } from 'lucide-react'
import { PageHeading } from '@/components/SiteLayout'
import products, { cataloguePrice } from '@/data/products'

export const Route = createFileRoute('/price-list')({ component: PriceList })

function PriceList() {
  function download() {
    const rows = [
      ['SKU', 'Material', 'Category', 'Catalogue price (KSh)', 'Price type', 'Pricing unit'],
      ...products.map(product => [product.sku, product.name, product.category, String(product.price ?? ''), product.startingFrom ? 'Starting from' : 'Fixed in catalogue', 'Not specified']),
    ]
    const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'mabatirolling-mills-catalogue-prices.csv'
    anchor.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <>
    <PageHeading eyebrow="ROYAL MABATI CATALOGUE" title="Catalogue price guide" description="Compare the supplied reference prices before requesting an order quote." />
    <div className="container price-page">
      <div className="price-intro">
        <div className="notice"><Info size={20} /><p>Prices are in Kenyan shillings. The catalogue does not specify pricing units or our selling prices. Confirm the final price, specification and delivery with sales before ordering.</p></div>
        <button onClick={download} className="button button-outline"><Download size={17} /> Download price guide</button>
      </div>
      <div className="price-table-wrap"><table className="price-table">
        <thead><tr><th>Material</th><th>SKU</th><th>Category</th><th>Catalogue price</th></tr></thead>
        <tbody>{products.map(product => <tr key={product.id}>
          <td><Link to="/products/$productId" params={{ productId: String(product.id) }}>{product.name} <ArrowRight size={16} /></Link></td>
          <td>{product.sku}</td><td>{product.category}</td><td><strong>{cataloguePrice(product)}</strong></td>
        </tr>)}</tbody>
      </table></div>
      <div className="price-bottom"><h2>Ready to request an order?</h2><Link to="/quotation" className="button button-green">Open order form <ArrowRight size={17} /></Link></div>
    </div>
  </>
}

import Crud from '../../components/admin/Crud';

type Review = { id: number; customer: string; product: string; rating: string; body: string; approved: boolean };
const seed = (): Review[] => [
  { id: 1, customer: 'Rahim', product: 'Sundarban Honey', rating: '5', body: 'Well packed and tastes great.', approved: true },
  { id: 2, customer: 'Sadia', product: 'Pure Ghee 500g', rating: '4', body: 'Lovely smell. Delivery took three days.', approved: false },
];

export default function Reviews() {
  return (
    <Crud<Review>
      title="Reviews" sub="Sample reviews. Approve before they appear." noun="review" storeKey="tse-reviews" seed={seed}
      blank={{ rating: '5', approved: false }}
      fields={[
        { name: 'customer', label: 'Customer', required: true },
        { name: 'product', label: 'Product', required: true },
        { name: 'rating', label: 'Rating', type: 'select', options: ['5', '4', '3', '2', '1'] },
        { name: 'body', label: 'Review', type: 'textarea', required: true },
        { name: 'approved', label: 'Approved', type: 'checkbox' },
      ]}
      columns={[
        ['Customer', (r) => r.customer],
        ['Product', (r) => r.product],
        ['Rating', (r) => '★'.repeat(Number(r.rating))],
        ['Review', (r) => r.body],
        ['Status', (r) => <span className={`chip ${r.approved ? 'c-active' : 'c-pending'}`}>{r.approved ? 'Approved' : 'Waiting'}</span>],
      ]}
      actions={(r, save) => <button type="button" className="link" onClick={() => save({ ...r, approved: !r.approved })}>{r.approved ? 'Hide' : 'Approve'}</button>}
    />
  );
}

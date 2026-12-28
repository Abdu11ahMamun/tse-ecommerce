import Crud from '../../components/admin/Crud';

type Question = { id: number; customer: string; product: string; question: string; answer: string };
const seed = (): Question[] => [
  { id: 1, customer: 'Karim', product: 'Ajwa Dates 1kg', question: 'Are these from this season?', answer: '' },
  { id: 2, customer: 'Mitu', product: 'Mustard Oil 5L', question: 'Is it cold pressed?', answer: 'Yes, it is.' },
];

export default function Questions() {
  return (
    <Crud<Question>
      title="Product questions" sub="Answer what shoppers ask." noun="question" storeKey="tse-questions" seed={seed}
      fields={[
        { name: 'customer', label: 'Customer', required: true },
        { name: 'product', label: 'Product', required: true },
        { name: 'question', label: 'Question', type: 'textarea', required: true },
        { name: 'answer', label: 'Answer', type: 'textarea' },
      ]}
      columns={[
        ['Customer', (q) => q.customer],
        ['Product', (q) => q.product],
        ['Question', (q) => q.question],
        ['Answer', (q) => q.answer || <span className="chip c-pending">Not answered</span>],
      ]}
    />
  );
}

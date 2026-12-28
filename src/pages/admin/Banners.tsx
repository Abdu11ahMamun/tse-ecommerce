import Crud from '../../components/admin/Crud';
import Photo from '../../components/Photo';
import { bannerSeed, type Banner } from '../../lib/content';
import { bannerImages } from '../../lib/images';

export default function Banners() {
  return (
    <Crud<Banner>
      title="Banners" sub="The slider on the home page." noun="banner" storeKey="tse-banners" seed={bannerSeed}
      blank={{ button: 'Shop now', link: '/shop', color: '#0d5652', image: bannerImages[0], active: true }}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'subtitle', label: 'Subtitle' },
        { name: 'button', label: 'Button text', required: true },
        { name: 'link', label: 'Link', required: true },
        { name: 'image', label: 'Photo address (https)' },
        { name: 'color', label: 'Background colour', type: 'color' },
        { name: 'active', label: 'Show on the home page', type: 'checkbox' },
      ]}
      columns={[
        ['Photo', (b) => <span className="thumb"><Photo src={b.image} name={b.title} /></span>],
        ['Title', (b) => <b>{b.title}</b>],
        ['Link', (b) => b.link],
        ['Status', (b) => <span className={`chip ${b.active ? 'c-active' : 'c-draft'}`}>{b.active ? 'Shown' : 'Hidden'}</span>],
      ]}
    />
  );
}

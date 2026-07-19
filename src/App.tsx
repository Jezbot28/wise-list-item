import { ListItem } from './components/ListItem';
import { Avatar, Banner, Button, Checkbox, CurrencyFlag, Icon, Radio } from './components/primitives';
import './App.css';

function App() {
  return (
    <main className="gallery">
      <h1>List item</h1>
      <p>Base component adapted to each Figma variant via slots.</p>

      <Row label="Button">
        <ListItem
          leading={<Avatar icon={<Icon name="edit" />} />}
          title="Bank transfer"
          description="Payment method"
          descriptionPosition="above"
          trailing={<Button>Change</Button>}
        />
      </Row>

      <Row label="Checkbox">
        <ListItem
          leading={<Avatar icon="VL" />}
          title="Vanessa Luke"
          description="Sent 12GBP"
          trailing={<Checkbox />}
        />
      </Row>

      <Row label="Radio">
        <ListItem
          leading={<CurrencyFlag code="EUR" />}
          title="EUR"
          description="Euro"
          trailing={<Radio name="currency" />}
        />
      </Row>

      <Row label="Icon button">
        <ListItem
          leading={<Avatar icon="🏠" />}
          title="Address"
          description="134 Hon Road, Sydney, Australia"
          trailing={<Icon name="edit" />}
        />
      </Row>

      <Row label="Navigation">
        <ListItem
          leading={<CurrencyFlag code="EUR" />}
          title="EUR"
          description="Euro"
          trailing={<Icon name="chevron-right" />}
          onClick={() => alert('navigate to EUR')}
        />
      </Row>

      <Row label="No action">
        <ListItem leading={<Avatar icon="📷" />} title="20.45 GBP" description="Spent this month" descriptionPosition="above" />
      </Row>

      <Row label="Switch">
        <ListItem leading={<Avatar icon="🔔" />} title="Allow notifications" trailing={<Checkbox />} />
      </Row>

      <Row label="Prompt">
        <ListItem
          leading={<CurrencyFlag code="EUR" />}
          title="Wide EUR balance"
          description="Payment method"
          descriptionPosition="above"
          trailing={<Button>Change</Button>}
          footer={<Banner>Only 260.33 EUR available</Banner>}
        />
      </Row>

      <Row label="Inactive">
        <ListItem
          leading={<Avatar icon="🏦" badge="+" />}
          title="Connect an account"
          description="Link one of your other banks"
          trailing={<Icon name="chevron-right" />}
          inactive
          onClick={() => alert('connect account')}
        />
      </Row>

      <Row label="Disabled / cancelled">
        <ListItem leading={<Avatar icon="+" />} title="To your SGD balance" description="Cancelled" trailing={<span>1 SGD</span>} disabled />
      </Row>
    </main>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="gallery__row">
      <span className="gallery__label">{label}</span>
      <div className="gallery__item">{children}</div>
    </div>
  );
}

export default App;
